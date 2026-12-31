# Work

Use [records](records.md) throughout recorded work. Private work uses authorized context only. Never access the notebook or leave workflow files in private mode. Keep required checks, gates, review and chat risk disclosure. Stop conflicting obligations before effects.

## Decide before edits

Trace the latest request, corrections, non-goals and approvals to observable acceptance. Resolve factual gaps from authorized sources. Ask the owner only for unresolved product choices, permission or required approvals. Show the concrete difference each choice makes. Inspect callers and failure paths. Use [invariants](invariants.md) and [verification](verification.md) now. Model state before choosing architecture. Decide which independent oracle, ordering, input-family, mutant or formal check would expose a plausible fault. Reuse matching proof.

Apply the [scope check](project-rules.md) before edits or plan delivery, before expanding, and at close even without a tracker. Try removing or reusing the costliest part, counting verification and coordination. Keep complexity only for a concrete required result, safeguard or recovery path. If a fix requires coupled changes and only some are authorized, pause the whole fix. Explain what would still go wrong and request only the missing permission. Continue independent work.

Trace the final diff, actions and effects back to the request and vice versa. Check callers, defaults, writes, external calls and dependencies even inside allowed files. Undo only your unsupported additions. Distinguish task checks, integration and release. Claim release only with authority and observed deployment. Stop once outcomes and required proof are complete.

- `plan-mode` optional by default. One understood reversible outcome may use devlog alone. Multiple outcomes, delegation or interruption need tracker.md first. A single bounded delegated append batch alone is exempt. Multi-part behavior changes need design.md. Login, permissions, private data, deletion, payments and external sends need both plus independent adversarial review of the changed boundary.

- `must` requires both before edits. `off` prohibits new designs including substitutes, permits needed trackers. Keep existing contracts. Explicit owner directions override settings only within scope. A plan-only request stops before implementation. Requesting both plan and work authorizes both subject to gates.

- `gate-design` and `gate-tracker` default off. Design gate on requires owner approval of the exact saved design before implementation. With `plan-mode: off` name both keys and values, stop dependent edits and ask whether to enable optional planning and retain approval or disable the design gate and proceed without a new design. No silent change.

- Tracker gate on with a task tracker pauses after passing checks and review, before completion Reply, delivery commit or push. Pending-batch storage alone never triggers it. Save the checked revision, question and recovery, close the waiting round and release settled claim. On explicit approval resume in receiving Ask. Renew affected checks, review and approvals after material change. Preserve separate [protected destination](git.md) and [merge](features.md) timing.

## Plan and track

Apply [routes](review.md) before planning. Explicit or configured [3ways](threeways.md) takes precedence. Save under `<ag-dir>/artifacts/A-NNN/` of producing Ask (feature uses `<ag-dir>/features/<name>/artifacts/A-NNN/`). Preserve existing paths and link carried work. Verify claim, physical containment, ignores, collisions and unchanged sources. Create exclusively.

- design.md retains Ask, authority, requirements, exclusions, paths, behavior, interfaces, fields, types, defaults, errors, decisions, recovery and intended FSM/statechart when stateful. Require `## Invariants` with stable INV-n (precondition, guarantee, violation), `## Acceptance criteria` with AC-n (observable examples, discriminating checks, environment), `## Validation` (requirement → AC/INV → oracle, proof assumptions, bounds, correspondence and limits) and `## Minimality check` (simpler adequate alternative, concrete gap or adopt it). Start each invariant with `- INV-n:` and each acceptance criterion with `- AC-n:`, using numeric IDs (e.g. `- INV-1:`, `- AC-1:`). Use a separate `- ` bullet for each independent item in Validation and all other design sections. Distinguish decisions from proposals. Keep blockers visible at handoff.

- tracker.md carries accepted goal, state, reason, done/total, `## Tasks` then `## Recovery`. Use `- [TODO] T-n — outcome` in stable order. States TODO, DOING including pending checks/review/delivery, BLOCKED with cause, DONE only after proof. Include each source/correction, path boundary, dependencies, choices, AC/INV IDs, failure handling and next action. Link design and enabled proof. Recovery has actual time, current item, last proved result, blockers, live handles or none, expected paths and next safe action. Update at scope changes, milestones, checkpoints and completion. Recompute counts and compare actual changes to scope.

- `save-evidence` defaults off. Omit optional evidence reads and writes only. Preserve required drafts including displaced bytes verbatim once, decisions, recovery, authority and operation identities either way. Save originals/revisions exclusively under producing Ask, host-only until blind exchange. No synthetic copies. With on, separate useful technical checks, risk, review, INV results and debugging from devlog in `<ag-dir>/.tmp/A-NNN.md` (non-root notebooks add basename subdirectory). If ignored use unused tracked artifact path. Link essential records from Current/tracker. Re-prove missing evidence.

## Execute and checkpoint

Use product toolchain and CI. Delegate for distinct expertise, independent judgment or required routes per [review](review.md). Respect explicit executor/model/effort. Read [specialists](commands.md) before visual or browser work. Update affected maintained product guidance. Run [verification](verification.md) and repair in scope.

Number RUN and WIP independently from 001 per Ask, continuing on resume. Before Reply only. Use actual local times and localized labels. Each omission defaults on independently.

- `omit-run: off` → `## [RUN-NNN] Event — YYYY-MM-DD HH:mm:ss ±HHMM (A-NNN)` at substantial completed milestones. Immediately record material blockers, decisions or recovery changes before dependent actions. Batch routine steps. Save remaining facts once before Reply. No technical proof or transcript.

- `omit-wip: off` → `## [WIP-NNN] Checkpoint — YYYY-MM-DD HH:mm:ss ±HHMM (A-NNN)` every ten active minutes and before reset or unfinished handoff unless Reply ready. Use `**Finished:**`, `**Running now:**` with observed handles, `**Still to do:**` including blockers, `**Next work action:**`. Inspect handles, records and scope first. Link tracker and enabled proof with failed/unverified `[ ]` or N/A reasons. On, refresh Current or tracker at those same boundaries.

Promptly close each independently deliverable accepted phase with refreshed STATUS, Reply and next Ask, even with omissions on. Preserve every remaining outcome, original authority, gates, last verified activity/time, live status and next checkpoint via Current/tracker. Settle writers, reconcile delivery, rebind own claim, reread receiving Ask and continue authorized foreground work. Phase delivery alone triggers no final commit. Before yield close the exchange or refresh Current if already covered. Never manufacture an empty round.

## Accept

Host reviews every task. After checks apply [configured review](review.md) to code, operational prompts, documentation, product artifacts and implementation-ready contracts, even small changes. Reconcile every outcome, scope, minimality, callers, ACs, system invariants, proof, review revision, gates and permissions before delivery. Leave missing proof pending.

For every implementation result including private edits, end the answer before Questions with a separate flush-left localized statement `For human code review, I rate the risk of these changes as **low/mid/high**.` Select one. Explain what could break for whom, material uncertainty and advanced methods actually used with limits. Private results require the same in chat. For ordinary recorded results save this in Reply only. Verify the actual destination before delivery. When inline-reply is off send only the [receipt](../SKILL.md) plus any required notices or pending IDs, with no task summary.
