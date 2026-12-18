use std::fs;
use std::path::{Path, PathBuf};

#[derive(Debug, Clone)]
pub struct Skill {
    pub name: String,
    pub content: String,
}

fn collect_skill_files(root: &Path, dir: &Path, out: &mut Vec<(String, PathBuf)>) {
    let Ok(entries) = fs::read_dir(dir) else {
        return;
    };
    for entry in entries.flatten() {
        let path = entry.path();
        let name = entry.file_name();
        if name.to_string_lossy().starts_with('.') {
            continue;
        }
        if path.is_dir() {
            collect_skill_files(root, &path, out);
        } else if path.is_file() && path.extension().and_then(|e| e.to_str()) == Some("md") {
            let Some(stem) = path.file_stem().and_then(|s| s.to_str()) else {
                continue;
            };
            let lower = stem.to_lowercase();
            if matches!(
                lower.as_str(),
                "readme" | "system_instructions" | "instructions"
            ) {
                continue;
            }
            if let Ok(rel) = path.strip_prefix(root) {
                let id = rel.with_extension("").to_string_lossy().replace('\\', "/");
                out.push((id, path));
            }
        }
    }
}

impl Skill {
    pub fn parse(name: &str, raw_content: &str) -> Self {
        let mut body = raw_content.to_string();
        let trimmed = raw_content.trim_start();
        if trimmed.starts_with("---") {
            let parts: Vec<&str> = trimmed.splitn(3, "---").collect();
            if parts.len() >= 3 {
                body = parts[2].trim().to_string();
            }
        }
        Self {
            name: name.to_string(),
            content: body,
        }
    }

    pub fn skill_dirs() -> Vec<PathBuf> {
        dirs::home_dir()
            .map(|h| vec![h.join(".config/railbot/skills")])
            .unwrap_or_default()
            .into_iter()
            .filter(|p| p.is_dir())
            .collect()
    }

    fn list_in(dirs: &[PathBuf]) -> Vec<String> {
        let mut seen = std::collections::HashSet::new();
        let mut list = Vec::new();
        for dir in dirs {
            let mut found = Vec::new();
            collect_skill_files(dir, dir, &mut found);
            for (id, _) in found {
                if seen.insert(id.clone()) {
                    list.push(id);
                }
            }
        }
        list.sort_by(|a, b| a.contains('/').cmp(&b.contains('/')).then_with(|| a.cmp(b)));
        list
    }

    pub fn list_available() -> Vec<String> {
        Self::list_in(&Self::skill_dirs())
    }

    fn load_in(dirs: &[PathBuf], skill_name: &str) -> Option<Self> {
        if skill_name.is_empty()
            || skill_name.starts_with('/')
            || skill_name.contains('\\')
            || skill_name
                .split('/')
                .any(|c| c.is_empty() || c == "." || c == "..")
        {
            return None;
        }
        for dir in dirs {
            let Ok(root_c) = dir.canonicalize() else {
                continue;
            };
            let direct = dir.join(format!("{}.md", skill_name));
            if direct.is_file() {
                if let Ok(file_c) = direct.canonicalize() {
                    if file_c.starts_with(&root_c) {
                        if let Ok(content) = fs::read_to_string(&file_c) {
                            return Some(Self::parse(skill_name, &content));
                        }
                    }
                }
            }
            let mut found = Vec::new();
            collect_skill_files(dir, dir, &mut found);
            for (id, path) in &found {
                let stem = path.file_stem().and_then(|s| s.to_str()).unwrap_or("");
                let matched = id.eq_ignore_ascii_case(skill_name)
                    || (!skill_name.contains('/') && stem.eq_ignore_ascii_case(skill_name));
                if matched {
                    if let Ok(file_c) = path.canonicalize() {
                        if file_c.starts_with(&root_c) {
                            if let Ok(content) = fs::read_to_string(&file_c) {
                                return Some(Self::parse(id, &content));
                            }
                        }
                    }
                }
            }
        }
        None
    }

    pub fn load(skill_name: &str) -> Option<Self> {
        Self::load_in(&Self::skill_dirs(), skill_name)
    }
}
#[cfg(test)]
mod nested_skill_tests {
    use super::*;

    #[test]
    fn lists_and_loads_nested_skills_and_blocks_traversal() {
        let tmp = std::env::temp_dir().join(format!("rs_nested_skills_{}", std::process::id()));
        let _ = fs::remove_dir_all(&tmp);
        fs::create_dir_all(tmp.join("rust/sub")).unwrap();
        fs::create_dir_all(tmp.join(".hidden")).unwrap();
        fs::write(
            tmp.join("flat.md"),
            "---\ndescription: flat\n---\nflat body",
        )
        .unwrap();
        fs::write(tmp.join("README.md"), "skip").unwrap();
        fs::write(tmp.join(".hidden/secret.md"), "skip").unwrap();
        fs::write(tmp.join("rust/async.md"), "async body").unwrap();
        fs::write(tmp.join("rust/sub/pin.md"), "pin body").unwrap();

        let dirs = vec![tmp.clone()];
        assert_eq!(
            Skill::list_in(&dirs),
            vec!["flat", "rust/async", "rust/sub/pin"]
        );
        assert_eq!(
            Skill::load_in(&dirs, "rust/async").unwrap().content,
            "async body"
        );
        assert_eq!(
            Skill::load_in(&dirs, "Rust/Sub/Pin").unwrap().content,
            "pin body"
        );
        assert_eq!(Skill::load_in(&dirs, "async").unwrap().name, "rust/async");
        assert!(Skill::load_in(&dirs, "../flat").is_none());
        assert!(Skill::load_in(&dirs, "rust/../flat").is_none());
        assert!(Skill::load_in(&dirs, "/etc/passwd").is_none());
        assert!(Skill::load_in(&dirs, "rust\\async").is_none());
        assert!(Skill::load_in(&dirs, "").is_none());

        #[cfg(unix)]
        {
            let outside =
                std::env::temp_dir().join(format!("rs_skill_outside_{}.md", std::process::id()));
            fs::write(&outside, "secret").unwrap();
            std::os::unix::fs::symlink(&outside, tmp.join("rust/escape.md")).unwrap();
            assert!(Skill::load_in(&dirs, "rust/escape").is_none());
            let _ = fs::remove_file(&outside);
        }

        let _ = fs::remove_dir_all(&tmp);
    }
}
