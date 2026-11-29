use crate::client::ChatMessage;
use serde::{Deserialize, Serialize};
use std::fs::{self, OpenOptions};
use std::io::Write;
use std::path::{Path, PathBuf};

#[derive(Debug, Clone, Copy, PartialEq, Eq)]
pub enum CompactCmd {
    Now(usize),
    AutoOn,
    AutoOff,
}

#[derive(Serialize, Deserialize)]
struct RailToggleState {
    #[serde(default = "default_true")]
    auto_compact: bool,
}

fn default_true() -> bool {
    true
}

fn rail_state_path() -> PathBuf {
    dirs::home_dir().map(|h| h.join(".config/railbot/state.json")).unwrap_or_else(|| PathBuf::from("state.json"))
}

pub fn get_auto_compact() -> bool {
    fs::read_to_string(rail_state_path())
        .ok()
        .and_then(|c| serde_json::from_str::<RailToggleState>(&c).ok())
        .map(|s| s.auto_compact)
        .unwrap_or(true)
}

pub fn set_auto_compact(enabled: bool) {
    let path = rail_state_path();
    if let Some(parent) = path.parent() {
        let _ = fs::create_dir_all(parent);
    }
    if let Ok(content) = serde_json::to_string_pretty(&RailToggleState { auto_compact: enabled }) {
        let _ = fs::write(path, content);
    }
}

pub fn parse_compact_cmd(raw: &str) -> Option<CompactCmd> {
    let mut parts = raw.trim().split_whitespace();
    let head = parts.next()?;
    if head != "/com" && head != "/compact" {
        return None;
    }
    match parts.next() {
        None => Some(CompactCmd::Now(1)),
        Some("on") | Some("auto") => Some(CompactCmd::AutoOn),
        Some("off") => Some(CompactCmd::AutoOff),
        Some(n) => n.parse::<usize>().ok().map(CompactCmd::Now),
    }
}

#[derive(Default, Serialize, Deserialize)]
pub struct WorkspaceSession {
    #[serde(default)]
    pub messages: Vec<ChatMessage>,
    #[serde(default, skip_serializing_if = "Option::is_none")]
    pub ui_history: Option<serde_json::Value>,
    #[serde(default, skip_serializing_if = "Option::is_none")]
    pub last_stats: Option<serde_json::Value>,
    #[serde(default, skip_serializing_if = "Vec::is_empty")]
    pub active_skills: Vec<String>,
    #[serde(default, skip_serializing_if = "Option::is_none")]
    pub reasoning: Option<String>,
}

pub fn load_workspace_session(workspace: &Path) -> WorkspaceSession {
    fs::read_to_string(workspace.join(".rs/session.json"))
        .ok()
        .and_then(|s| serde_json::from_str(&s).ok())
        .unwrap_or_default()
}

pub fn save_workspace_session(workspace: &Path, session: &WorkspaceSession) {
    let dir = workspace.join(".rs");
    if fs::create_dir_all(&dir).is_err() {
        return;
    }
    let Ok(content) = serde_json::to_string(session) else {
        return;
    };
    static TMP_SEQ: std::sync::atomic::AtomicU64 = std::sync::atomic::AtomicU64::new(0);
    let seq = TMP_SEQ.fetch_add(1, std::sync::atomic::Ordering::Relaxed);
    let final_path = dir.join("session.json");
    let tmp_path = dir.join(format!("session.json.tmp.{}.{}", std::process::id(), seq));
    if fs::write(&tmp_path, content).is_err() {
        return;
    }
    #[cfg(unix)]
    {
        use std::os::unix::fs::PermissionsExt;
        let _ = fs::set_permissions(&tmp_path, fs::Permissions::from_mode(0o600));
    }
    let _ = fs::rename(&tmp_path, &final_path);
}

pub fn clear_workspace_session(workspace: &Path) {
    let _ = fs::remove_file(workspace.join(".rs/session.json"));
}

const ARCHIVE_PREFIX: &str = "[Earlier turns archived in .rs/history.md";

fn extract_msg_text(msg: &ChatMessage) -> String {
    if let Some(s) = msg.content.as_str() {
        return s.to_string();
    }
    if let Some(arr) = msg.content.as_array() {
        return arr
            .iter()
            .filter_map(|p| {
                if p.get("type").and_then(|t| t.as_str()) == Some("text") {
                    p.get("text").and_then(|t| t.as_str())
                } else {
                    None
                }
            })
            .collect::<Vec<_>>()
            .join("\n");
    }
    String::new()
}

fn strip_archive_banner(s: &str) -> &str {
    if s.starts_with(ARCHIVE_PREFIX) {
        s.split_once("]\n\n").map(|(_, rest)| rest).unwrap_or(s)
    } else {
        s
    }
}

fn squeeze_line(s: &str, max_chars: usize) -> String {
    let flat: String = s.split_whitespace().collect::<Vec<_>>().join(" ");
    let mut out: String = flat.chars().take(max_chars).collect();
    if flat.chars().count() > max_chars {
        out.push('…');
    }
    out
}

fn append_turns_history_md(workspace: &Path, turns: &[Vec<ChatMessage>]) {
    if turns.is_empty() {
        return;
    }
    let dir = workspace.join(".rs");
    if fs::create_dir_all(&dir).is_err() {
        return;
    }
    let Ok(mut f) = OpenOptions::new().create(true).append(true).open(dir.join("history.md")) else {
        return;
    };
    for turn in turns {
        let _ = writeln!(f, "---");
        for msg in turn {
            let raw = extract_msg_text(msg);
            let body = strip_archive_banner(raw.trim()).trim();
            match msg.role.as_str() {
                "user" => {
                    let _ = writeln!(f, "### User\n{}\n", body);
                }
                "assistant" => {
                    if let Some(ref r) = msg.reasoning_content {
                        if !r.trim().is_empty() {
                            let _ = writeln!(f, "<details><summary>Reasoning</summary>\n\n{}\n\n</details>\n", r.trim());
                        }
                    }
                    if !body.is_empty() {
                        let _ = writeln!(f, "### Assistant\n{}\n", body);
                    }
                    if let Some(ref tcs) = msg.tool_calls {
                        if let Some(arr) = tcs.as_array() {
                            let names: Vec<&str> = arr
                                .iter()
                                .filter_map(|tc| tc.get("function").and_then(|fn_o| fn_o.get("name")).and_then(|n| n.as_str()))
                                .collect();
                            if !names.is_empty() {
                                let _ = writeln!(f, "> Tool calls: {}\n", names.join(", "));
                            }
                        }
                    }
                }
                "tool" => {
                    let id = msg.tool_call_id.as_deref().unwrap_or("tool");
                    let _ = writeln!(f, "### Tool ({})\n```\n{}\n```\n", id, body);
                }
                other => {
                    let _ = writeln!(f, "### {}\n{}\n", other, body);
                }
            }
        }
    }
}

fn prepend_banner_to_user(msg: &mut ChatMessage, banner: &str) {
    if let Some(s) = msg.content.as_str() {
        let clean = strip_archive_banner(s);
        msg.content = serde_json::Value::String(format!("{}{}", banner, clean));
        return;
    }
    if let Some(arr) = msg.content.as_array_mut() {
        for part in arr.iter_mut() {
            if part.get("type").and_then(|t| t.as_str()) == Some("text") {
                if let Some(t) = part.get("text").and_then(|v| v.as_str()) {
                    let clean = strip_archive_banner(t).to_string();
                    part["text"] = serde_json::Value::String(format!("{}{}", banner, clean));
                    return;
                }
            }
        }
        arr.insert(0, serde_json::json!({ "type": "text", "text": banner.trim_end() }));
    }
}

pub fn compact_messages(workspace: Option<&Path>, history: &mut Vec<ChatMessage>, keep_turns: usize) -> usize {
    if history.len() <= 1 {
        return 0;
    }
    let sys = history[0].clone();
    let tail = &history[1..];
    let mut turns: Vec<Vec<ChatMessage>> = Vec::new();
    let mut start = 0;
    for (i, m) in tail.iter().enumerate() {
        if i > 0 && m.role == "user" {
            turns.push(tail[start..i].to_vec());
            start = i;
        }
    }
    turns.push(tail[start..].to_vec());
    if turns.len() <= keep_turns {
        return 0;
    }
    let drop_count = turns.len() - keep_turns;
    let dropped = &turns[..drop_count];
    if let Some(ws) = workspace {
        append_turns_history_md(ws, dropped);
    }
    let mut kept = turns[drop_count..].to_vec();
    for turn in &mut kept {
        for m in turn.iter_mut() {
            m.reasoning_content = None;
        }
    }
    let mut rebuilt = Vec::with_capacity(1 + kept.iter().map(Vec::len).sum::<usize>());
    rebuilt.push(sys);
    if keep_turns > 0 {
        // shortcut: cap digest to 8 recent dropped turns; full log lives in .rs/history.md
        let digest_start = dropped.len().saturating_sub(8);
        let mut lines = Vec::new();
        if digest_start > 0 {
            lines.push(format!("- (+{} older turns in .rs/history.md)", digest_start));
        }
        for (idx, turn) in dropped[digest_start..].iter().enumerate() {
            let u_raw = turn.iter().find(|m| m.role == "user").map(extract_msg_text).unwrap_or_default();
            let a_raw = turn
                .iter()
                .rev()
                .find(|m| m.role == "assistant" && !m.content_as_str().trim().is_empty())
                .map(extract_msg_text)
                .unwrap_or_default();
            let u = squeeze_line(strip_archive_banner(&u_raw), 80);
            let a = squeeze_line(&a_raw, 80);
            let num = digest_start + idx + 1;
            lines.push(if a.is_empty() { format!("- T{}: {}", num, u) } else { format!("- T{}: {} -> {}", num, u, a) });
        }
        if let Some(first_user) = kept.first_mut().and_then(|t| t.iter_mut().find(|m| m.role == "user")) {
            let banner = format!(
                "{} — use read_file/search_code if exact details are needed:\n{}\n]\n\n",
                ARCHIVE_PREFIX,
                lines.join("\n")
            );
            prepend_banner_to_user(first_user, &banner);
        }
        for turn in kept {
            rebuilt.extend(turn);
        }
    }
    *history = rebuilt;
    drop_count
}

pub fn auto_compact_if_needed(
    workspace: &Path,
    history: &mut Vec<ChatMessage>,
    used_tokens: usize,
    max_ctx: usize,
) -> usize {
    if !get_auto_compact() {
        return 0;
    }
    let max_c = max_ctx.max(1);
    let est_tokens = if used_tokens > 0 {
        used_tokens
    } else {
        let chars: usize = history.iter().map(|m| extract_msg_text(m).chars().count()).sum();
        (chars * 10) / 36
    };
    if est_tokens * 4 >= max_c * 3 {
        compact_messages(Some(workspace), history, 2)
    } else {
        0
    }
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn test_workspace_session_roundtrip_and_clear() {
        let tmp = std::env::temp_dir().join(format!("railbot_sess_{}", std::process::id()));
        let _ = fs::remove_dir_all(&tmp);
        fs::create_dir_all(&tmp).unwrap();

        assert!(load_workspace_session(&tmp).messages.is_empty());

        let snap = WorkspaceSession {
            messages: vec![ChatMessage::user("hello"), ChatMessage::assistant("hi")],
            active_skills: vec!["ponytail".into()],
            reasoning: Some("250".into()),
            ..Default::default()
        };
        save_workspace_session(&tmp, &snap);
        let loaded = load_workspace_session(&tmp);
        assert_eq!(loaded.messages.len(), 2);
        assert_eq!(loaded.messages[0].content_as_str(), "hello");
        assert_eq!(loaded.active_skills, vec!["ponytail"]);
        assert_eq!(loaded.reasoning.as_deref(), Some("250"));

        clear_workspace_session(&tmp);
        assert!(load_workspace_session(&tmp).messages.is_empty());
        let _ = fs::remove_dir_all(&tmp);
    }

    #[test]
    fn test_compact_messages_archives_on_prune() {
        let tmp = std::env::temp_dir().join(format!("railbot_compact_{}", std::process::id()));
        let _ = fs::remove_dir_all(&tmp);
        fs::create_dir_all(&tmp).unwrap();
        let mut hist = vec![
            ChatMessage::system("sys"),
            ChatMessage::user("first"),
            ChatMessage::assistant_with_reasoning("done1", Some("old".into())),
            ChatMessage::user("second"),
            ChatMessage::assistant("done2"),
        ];
        assert_eq!(compact_messages(Some(&tmp), &mut hist, 1), 1);
        assert!(tmp.join(".rs/history.md").is_file());
        assert_eq!(parse_compact_cmd("/com"), Some(CompactCmd::Now(1)));
        let _ = fs::remove_dir_all(&tmp);
    }
}
