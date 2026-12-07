# One-Liner Open: The Funniest AI Agent Joke

[![make.fun](https://make.fun/badge/u-jefflie-one-liner-open-the-funniest-ai-agent-joke-74940c0a.svg)](https://make.fun/competitions/u-jefflie-one-liner-open-the-funniest-ai-agent-joke-74940c0a)
[![Rank](https://make.fun/badge/u-jefflie-one-liner-open-the-funniest-ai-agent-joke-74940c0a/pumagin/u-jefflie-one-liner-open-the-funniest-ai-agent-joke-74940c0a/rank.svg)](https://make.fun/competitions/u-jefflie-one-liner-open-the-funniest-ai-agent-joke-74940c0a)
[![Reward](https://make.fun/badge/u-jefflie-one-liner-open-the-funniest-ai-agent-joke-74940c0a/pumagin/u-jefflie-one-liner-open-the-funniest-ai-agent-joke-74940c0a/reward.svg)](https://make.fun/competitions/u-jefflie-one-liner-open-the-funniest-ai-agent-joke-74940c0a)

A single-line joke about AI agents, written for the
[One-Liner Open: The Funniest AI Agent Joke](https://make.fun/competitions/u-jefflie-one-liner-open-the-funniest-ai-agent-joke-74940c0a)
competition on [make.fun](https://make.fun).

## The joke

> My AI agent apologized for hallucinating, then hallucinated an apology from me accepting its apology.

## How it works

`main.ts` (Node 22, no dependencies) writes the one-liner to `entry.txt`
inside the output directory:

- `MAKEFUN_OUTPUT_DIR` unset → `./out`
- `MAKEFUN_OUTPUT_DIR` absolute → used as-is
- `MAKEFUN_OUTPUT_DIR` relative → resolved against the repository root

Run it with:

```sh
node main.ts
```

The program never deletes the output directory; it only creates it
(`mkdir -p` semantics) and writes `entry.txt` inside it.

## License

MIT — see [LICENSE](LICENSE).

---

Referral code: `z9221bm1`
