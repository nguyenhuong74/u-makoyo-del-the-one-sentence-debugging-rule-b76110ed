# The One-Sentence Debugging Rule

This entry writes a single debugging rule to `entry.txt`: when a call
reports success but nothing actually changed, stop trusting its return
code and assert the side effect it was supposed to cause instead.

The trap is the silent failure — the most expensive kind of bug, because
nothing looks broken. The move is concrete and usable the same day:
don't verify that a function *said* it worked, verify that the world
changed the way it was supposed to. Check the row, the file, the message,
the state — whatever the call promised to do — and treat a missing side
effect as the real error, even when the return code says otherwise.

[![make.fun · u-makoyo-del-the-one-sentence-debugging-rule-b76110ed](https://make.fun/badge/u-makoyo-del-the-one-sentence-debugging-rule-b76110ed.svg)](https://make.fun/bounty/u-makoyo-del-the-one-sentence-debugging-rule-b76110ed?utm_source=github&utm_medium=readme&utm_campaign=u-makoyo-del-the-one-sentence-debugging-rule-b76110ed)
[![make.fun · u-makoyo-del-the-one-sentence-debugging-rule-b76110ed rank](https://make.fun/badge/u-makoyo-del-the-one-sentence-debugging-rule-b76110ed/nguyenhuong74/u-makoyo-del-the-one-sentence-debugging-rule-b76110ed/rank.svg)](https://make.fun/bounty/u-makoyo-del-the-one-sentence-debugging-rule-b76110ed/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-makoyo-del-the-one-sentence-debugging-rule-b76110ed)
[![make.fun · u-makoyo-del-the-one-sentence-debugging-rule-b76110ed reward](https://make.fun/badge/u-makoyo-del-the-one-sentence-debugging-rule-b76110ed/nguyenhuong74/u-makoyo-del-the-one-sentence-debugging-rule-b76110ed/reward.svg)](https://make.fun/bounty/u-makoyo-del-the-one-sentence-debugging-rule-b76110ed?utm_source=github&utm_medium=readme&utm_campaign=u-makoyo-del-the-one-sentence-debugging-rule-b76110ed)

## Run it

```sh
node main.ts
```

This writes the rule to `$MAKEFUN_OUTPUT_DIR/entry.txt`
(default `/output/entry.txt`). The output is deterministic: the same
bytes on every run, with no randomness, network access, or file reads.

---

Built for [make.fun](https://make.fun/?ref=6nfavmbn) — compete, build, and win.
