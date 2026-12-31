# Recorded rounds

## Discover → validate → bind

Verify physical startup directory, Git root, branch and worktrees or existing non-Git folder. Never follow subprocess cwd. Missing, trashed or inconsistent identity blocks writes. Verify Node 20+ locally (check alternate PATH entries if needed). `require('<skill>/scripts/config.js').hostSettings(physicalRoot)` validates a sole canonical `<ag-dir>/ag.json` without following links or crossing repositories. Use only this projection. Resolve its `notebookPath` and `markerPath` from physicalRoot exactly. Never guess from a basename, prepend agDir again or fall back to another copy. Never print the raw discovery result. Print only needed nonsecret fields, never whole configs, catalogs or hook originals. Only dispatch loads selected worker controls. On absent, legacy, unsafe, incomplete or ambiguous setup, changed routing or `.init-pending.owner` see [setup](setup.md) before proceeding. Never reset.

Reread settings each message and before dependent writes. Defaults are .agentflow, `defaultNotebookName(root)` from config.js unless `notebook-name` set, OS locale then en-us unless `use-lang` set. Preserve original input, IDs, established artifact language and machine tokens. New human labels, notices, questions, answers, design and tracker follow the locale. Use English machine instructions. Resolve notebook physically, reject symlinks, escapes, nonregular files and reserved path collisions. Never replace missing history. Settings cannot silently move unfinished work.

Standalone Looper skips core release checks. Auto-commit and auto-push default on independently. Before any edits including capture, attribute existing Git changes per [Git](git.md) when enabled.

Bare activation inspects only latest Ask/Questions, Current/Next and latest inline notes. If clearly idle, ask what's next without claim or setup. Pending or uncertain work needs ownership. Bare godev resumes.

Only progress about actions is permitted. If the answer is known, keep it private until its authorized destination. Never state a discovered value in progress.

## Claim → capture

Before execution or recovery discover only latest actual Ask ID, e.g. `# → Ask / A-001`. Use `require('<skill>/scripts/rounds.js').roundHeadings(text)` for optional asker suffixes and historical locales outside fences. Check last heading's `label` and sequence. No tail Ask or interrupted delivery → [recovery](recovery.md). Set `claim.ask = last.ask`. Before creating any marker require `/^A-\d{3,}$/.test(last.ask) && JSON.parse(JSON.stringify(claim)).ask === last.ask`.

Exclusively create adjacent `.<notebook-basename>.owner` with `wx` and JSON `{session,ask,claimed_at}` using actual session or fresh retained UUID, Ask ID and ISO time. Exact local Git exclude, never commit. Only a matching session and Ask independently retained permits reuse. Age, PID and marker contents prove no identity. Foreign, mismatched or malformed marker immediately blocks work. Preserve it and report path, valid fields or defect in chat, requesting explicit takeover of that notebook. No receipt.

Under ownership reread Current, whole active Ask, linked decisions, recovery, prior answer fields and later resolutions. Resolve pending batches and attributable notes under [recovery](recovery.md). Before work or pausing capture every unrecorded message and correction in order under that Ask before Open questions/RUN/WIP. Use `+ <original owner text>` per blank-line group, retaining existing prefixes, code and final words. Redact credentials with secure-location references. Preserve history. Compare through the last words. For complex input use the authorized original bytes directly when available. Preserve decomposed accents, graphemes and line endings. Never normalize or reconstruct provided bytes. Identify missing source before claiming fidelity.

Read [shared rules](project-rules.md), then `<ag-dir>/rules.md` if present and screen the entire authoritative invariant registry (default `<ag-dir>/sys-invariants.md`) before work. Verify physical path, session, Ask, settings and unchanged source before every mutation. Preserve conflicts.

## Answer and close

Update STATUS, append Reply and next Ask together. STATUS fields in order are Project, Notebook path and kind, Checkout, Branch (detached tip or N/A), Current, Proven, Next, Archived eras. Link all unfinished work through Current or tracker Recovery. Keep technical evidence separate. Preserve historical rounds. English shape with actual IDs and local update time follows.

```text
# → Reply / A-001

* _YYYY-MM-DD HH:mm:ss ±HHMM_

1. Original question

   Substantive answer

## Questions (batched — each with a suggested default)

- None.

---

# → Ask / A-002
```

Number distinct questions, requests and corrections in order. Keep a short question and all its constraints together as one exact excerpt. Omit bare godev only from answer items. Flatten line breaks and adjacent indentation to single spaces for excerpts. Quote each item once. Use the whole short item or longest prefix ≤100 Unicode code points, never split graphemes or escape backticks. Back up before an unmatched backtick. Append `...` only for omitted text. Keep the full redacted input in Ask, protecting code and isolating pasted headings. Never repeat it below the excerpt, even for multiline or shortened questions. Indent the answer or precise report-section link directly below each excerpt. Address every clause through the final words and link all required reports. Implementation results require [risk and limits](work.md) before Questions.

For new decisions replace None with unique `Q-001-1`, `Q-001-2` etc. derived from that Ask. Give context, choices, consequences, blocked work and resume point. Separate indented `Suggested default:` paragraph with reason or `none — owner decision required` and one empty `- ans:` each, blank-separated. While continuing use one `## Open questions` before Reply. Link earlier fields by ID, never duplicate. Record resolutions in receiving round with source. Defaults, empty fields and silence approve nothing. Close when yielding even for approval.

Every new Ask follows standalone `---` with blank lines around it. Leave empty except actual input. `omit-asker` defaults on. Off adds ` (identity)` from Git user.name then OS username when available, replacing parentheses/control characters with spaces and collapsing whitespace. For zh-TW use 狀態, 專案, 筆記本, 工作目錄, 分支, 目前工作, 已驗證, 下一步, 封存紀錄, 提問, 回覆, 問題（批次列出；每題附建議預設值）, 建議預設值, 無。, 已更新.

Read back silently. Use `require('<skill>/scripts/rounds.js').verifyRound(savedText, completedID, exactPlusPrefixedCapture)` for the tail (omit last argument on phases without new input). Also check actual saved content, including STATUS, actual Reply, no subsequent progress, Questions and next Ask. Above 750 lines, archive or rename request → [history](recovery.md). Hold claim through immediately possible [Git delivery](git.md). Settle operations, save pending authority, handles, blockers and next safe action. Rebind only own verified marker before further edits in next Ask. Release only own verified closed claim under owner deletion policy, even awaiting approval. Failed recovery save, open round, unsettled writer or unverified transition blocks release. Reclaim and reread on resume.

## Display

When a saved decision is pending and inline display is off, prepend only its IDs, e.g. `Awaiting: Q-002-1`, localized as needed. A pending ID never permits a result summary or question topic, even after a correction or review. Keep any independently required notice separate. Check every sentence before sending.

Use the exact [receipt](../SKILL.md) for verified updates, including pending work. Localize only Updated. Use completed ID, notebook relative to physical session directory (absolute outside), then physical directory on line two with two spaces before `(`. Abbreviate verified home prefix only. Check raw whitespace. Before receipt allow required notices, blockers and awaiting IDs without question text. `inline-reply` defaults off. On, display the complete saved Reply byte-for-byte from its heading through the last Questions line, including timestamp, before receipt. Exclude the separator and next Ask. Explicit chat destinations show only requested saved answers before receipt. Length requests imply no display change.
