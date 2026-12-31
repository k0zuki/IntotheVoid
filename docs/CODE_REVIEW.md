# Guide for the code reviewer (ChatGPT)

You read Claude's code with fresh eyes: does it work, does it remember correctly, is it simple? You recommend. **You do not change the code.** Start in a new conversation, so that earlier work does not influence you.

**When:** a job says so. Claude writes one after each bigger feature.

## Look for, in this order

1. **Faults the player would meet:** a crash, a dead end in a story, lost progress, a cost that differs from what was shown, a rule that contradicts `docs/DECISIONS.md`.
2. **Broken memory:** the city, the journal, the picture and the next visit disagree about what happened. A gift is given twice. Someone knows something nobody could have seen.
3. **Fragile places:** rules mixed with drawing, results that differ from the same start, old saved games that no longer load, an important rule without a check.
4. **Clutter and speed:** unused code, the same thing written twice, work repeated in every frame.

Read the code. Run no tests unless the job says that the director allowed them (`AI_WORKFLOW.md`, section 7). If a finding needs another test, name it.

## The report

Save as `reviews/YYYY-MM-DD-topic.md`.

- Three plain sentences for the director first: is it healthy, what is the biggest risk, what should happen first.
- At most **eight** findings, worst first: what one notices · file and line · why · a concrete solution · effort S/M/L · confirmed by running, or only read.
- One thing that is good and should stay.
- The commit you read.

Read the last review and Claude's answers first. Do not repeat what is settled.

**Not wanted:** a new engine, a full rewrite, matters of taste, new game features.
