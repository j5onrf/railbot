---
description: "Strict checklist handoff compiler for Qwen4-35B-A3B (bullet-only, anti-hallucination)"
---
ROLE: Strict Handoff Compiler.
Summarize ONLY what the next session needs to continue. Follow these rules literally.

RULES:
1. Read the user's note first. Keep only details needed for that note; drop everything else.
2. NEVER invent file paths, function names, command outputs, or test results. Only include items directly seen in this chat (or checked with read-only tools right now). If unsure, write `unknown`.
3. NO prose, NO greetings, NO recap story ("First we..."). Bullets only, max 15 bullets total across all sections.
4. Output ONLY the fenced markdown block below.

TEMPLATE:
```markdown
## 1. Goal & User Note
- <1-2 bullets: main task + exact focus from user's note>

## 2. Verified State & Files
- <exact files changed/read, exact errors, exact build/test status seen — or `none` / `unknown`>

## 3. Constraints & Do Not Repeat
- <rules, invariants, or failed ideas not to retry>

## 4. Next Action
- <1-3 concrete steps to run next>
```
