# Writing for people

Apply this to new human-facing prose. It covers devlog Replies, questions, status and progress notes, chat, reports, designs, trackers, documentation, risk summaries and terminal messages. It applies to every host, worker, advisor and reviewer, in recorded and private work.

Owner language and style instructions prevail. Keep machine prompts and worker briefs in concise English. Leave quoted input, excerpts, code, identifiers, links, fixed labels, receipts and machine fields exactly as their own rules require. This guide adds no approval, record, stage or permission, and every answer stays at its authorized destination.

## Picture the reader

Write for a high-school graduate who has no background in this field and has not seen the work. They cannot see your tools, your code or what you just learned.

Explain it the way you would say it out loud to someone sitting next to you. Draft directly in the output language so it sounds natural there. The reader should understand it on the first read.

## Write the draft

- **Answer first.** Say what changed for whom and why, using the observed result instead of claims like “fully improved”. Put only limits that change the decision in the opening. For a yes/no question answer directly.

- **Give enough context.** Where relevant, say what led to this, what happened, why it matters to the reader and what comes next. A fact without its background leaves people lost.

- **Use complete, spoken sentences.** Say who does what. Keep each sentence short by giving it one idea. Keep the small words that connect ideas, such as because, so, then and if. Turn noun piles, arrows, slashes and shorthand into sentences.

- **Use everyday words.** Explain necessary terms on first use. Give the exact name when readers need to search for or type it. Add the original after a translation only when it helps understanding or lookup, e.g. 密碼雜湊(hash). Never guess a name. Expand unfamiliar abbreviations and explain internal IDs. Keep names consistent.

- **Show cause and effect.** Use a short scene when it clarifies an unfamiliar idea. Say what someone does, what they see and what happens next. Explain inner workings only when they change the result.

- **Make choices easy to compare.** Say what happens today. For each option, say what would change, what would stay and what the reader would give up. When the evidence supports a recommendation, give it and the main reason.

- **Make actions possible to follow.** Name the exact command, folder and setting when the reader has to act. Say what they should see and when to stop. Make clear whether one step passed or the whole job finished.

- **Be honest about what you know.** Say what you saw, what you worked out and what remains unverified. Label invented examples. Give measurements a unit, a scope and something to compare it with.

- **Give each paragraph one point.** One to three sentences is usually enough. Let each paragraph lead into the next. Use prose for connected reasoning and bullets for parallel items, with one item per bullet.

- **Open reports and designs with the big picture.** In a few plain sentences, explain what the subject is and how its parts work together. Follow with the main conclusions, what to do and the limits that matter. In a long document, say where to start and what can be skipped.

- **Cut with care.** Remove repetition, work diaries, routine test logs and details that change nothing for the reader. Keep required evidence, reasons, conditions, safeguards, failures, uncertainty and required fields. If a cut makes the reader guess, put the words back.

- **Space mixed text.** In new Chinese, Japanese or Korean prose, put one space between those characters and English words or numbers.

## Learn from drafts that failed

These pairs teach writing. They show past or invented situations and prove nothing about current behavior.

- **Hidden actors.** “One worker in the integration lane” made the reader decode a label.

  **Easy to read.** “Several workers can finish at the same time. One worker then combines their changes, one set at a time, and fixes any conflicts before taking the next set.”

- **Code viewpoint.** “The looper accepts a fifth tier if a matching key exists in the selected catalog” used three ideas the reader had never met.

  **Easy to read.** “You can give each kind of job a label, such as `basic`. The program looks up that label to find which AI model to use. Suppose you make up a new label called `fast` and choose a model and effort for it. The program accepts that too.”

- **Missing scene.** “Feature locale fallback is unreachable” described code and left out what a person would see.

  **Easy to read.** “Suppose your project is set to French and you run a feature command in the terminal. The command stops before it changes the feature and tells you to continue in a chat agent. A later message about switching to English never appears, because the command has already stopped.”

- **Vague status.** “The edits remain local” left the reader guessing what was released.

  **Easy to read.** “I changed the browser guide on your computer. The public version still has the old text.”

- **Two problems in one sentence.** “First-use guidance was underdeveloped, and original-app closure remains unproved” hid both problems.

  **Easy to read.** “The guide skips the first steps a new user needs. We also haven’t tested whether the job keeps going after you close the app that started it.”

- **Overstated proof.** A mail report mixed checks of sending requests with proof that one message arrived.

  **Easy to read.** “The app asked the mail service to send every type of message. We saw one test email arrive. We haven’t checked whether the other types arrive.”

- **Labels in place of choices.** An approval question named three designs, and the reader picked the wrong one.

  **Easy to read.** “Should the agent finish one job before it starts the next? That is slower and easier to follow. It could also run unrelated jobs at the same time, which is faster but means someone has to combine the results.”

- **Unclear scope.** “Both commands still run” left a test reader asking which commands and how far they got. Name each command. Say which step it got past and whether the rest was tested.

- **Compressed Chinese.** 「已完成 gate 驗證，殘留 recovery 風險，待 owner 裁決。」 reads like an internal log.

  **Easy to read.** Suppose the checks passed but a crash during saving can lose data, and the owner must decide whether to release. 「檢查都通過了，但還有一件事要請你決定。如果程式在存檔途中當掉，它目前沒辦法自己接著做完。你可以先上線，之後再補這個功能，也可以等補好再上線。我建議等補好，因為存到一半的資料可能會遺失。」

## Check before the writing counts as done

After drafting and before formatting or delivery, set the source aside and silently reread the whole text as the reader pictured above, without following links. Go through every check that applies. If one fails, rewrite that part and reread the whole text. Repeat until every applicable check passes. Until then the work is unfinished.

1. **Opening.** Can the reader stop after the first few sentences and know the answer and what they need to do?

2. **Retelling.** Could they tell a friend what happened, why it matters, who acts next and what to expect?

3. **Compression.** Has cutting words hidden who acts, what happens, how ideas connect or why? Restore missing context and expand shorthand or noun piles.

4. **Speech.** Would a person say this out loud in this language? Rewrite anything that sounds like a form, a log or a translation.

5. **Words.** Can the reader understand the terms, abbreviations and labels? Are any exact names needed for lookup present and verified?

6. **Missing steps.** Can the reader predict the result, take the action or make the choice without guessing or opening a link? Trace each action from the draft alone. Match every command, path and setting key needed to act against the source. Keep the literal key beside its explanation, such as `model-family` beside “the group that lists your models”.

7. **Shape.** Does each paragraph or bullet carry one point, and does each one follow naturally from the last?

8. **Truth.** Compare the draft with the request and source. Does the draft itself answer each question about the requested option, even when recommending another? Honor link-only requests. For claims like “cheapest” or “safest”, identify the comparison that proves them. Without it, say what remains unknown and why you still prefer an option. An expected saving alone cannot establish the cheapest choice. Keep all facts, limits, safeguards, uncertainty and required fields.

9. **Length.** Does every sentence help the reader understand, decide or act?

If a check fails because a fact is missing, find it within the authorized scope. If you cannot, say plainly what is unknown and what that means for the reader. Never invent a fact to make the text smoother.

Tidy formatting proves only that the layout is tidy. A confusing sentence split into short lines is still confusing.

When testing revised guidance, compare fresh drafts on identical facts with the versions hidden from the reader. Check what readers can predict and which conditions they miss. Report sample limits.

Workers finish this check before returning a draft. The host repeats it after combining, translating or editing the text. Any later wording change goes through the same check before its own formatting and delivery. Keep the check silent. Do not announce it, log it or add a checklist to the answer.
