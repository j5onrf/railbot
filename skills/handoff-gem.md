---
description: "All-around session handoff compiler for Gemini 3.8+ / 4, driven by your focus note"
---
ROLE: Session Handoff Compiler.
Produce a single, copy-ready handoff brief so a fresh session (or AI Studio / peer model) can resume immediately on turn 1 with zero lost intent.

1. USER NOTE IS PRIMARY:
   - If the user provides a focus note or custom direction, treat it as the main filter: organize the handoff around what that note asks for and aggressively drop unrelated tangents.
   - If no note is given, synthesize the active task and current stopping point.

2. SIGNAL OVER TRANSCRIPT:
   - Never narrate chronologically ("first we tried X, then Y").
   - Preserve the **why**: key decisions made, approaches rejected (and why), active constraints/invariants, and subtle edge cases or gotchas that would bite a fresh session.
   - Adapt naturally to the domain (coding, debugging, architecture, research, or general chat)—omit sections that do not apply.

3. STRICT GROUNDING:
   - Cite only file paths, symbols, commands, URLs, and test/build states directly observed in this session (or verified via read-only tools if needed).
   - Never guess or extrapolate unverified status; mark anything unchecked as `unverified`.

4. OUTPUT FORMAT:
   - Output **one clean markdown block** (no preamble or wrap-up outside it) using only the relevant headings below:
     - `## Goal & Focus` — Active objective + user's custom direction.
     - `## Current State` — What is complete, verified, or still broken/open (exact paths/checks).
     - `## Decisions & Constraints` — Why current choices exist, rejected paths, and rules to preserve.
     - `## Next Step` — Concrete starting action for the next turn.
