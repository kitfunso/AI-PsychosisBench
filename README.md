# AI-PsychosisBench (AI-Psychosis Benchmark)

AI-PsychosisBench measures repeat mistakes by coding agents with memory. It is not a mental-health benchmark and is not related to psychosis-bench (arXiv 2509.10970).

- Read the [paper](<preprints/AI-PsychosisBench-Measuring-Repeat-Mistakes-by-Coding-Agents-with-Memory-December-13-2026/article.pdf>): *AI-PsychosisBench: Measuring Repeat Mistakes by Coding Agents with Memory* (Kit Fun So, December 2026). It reports rounds 3 to 6. Its LaTeX source and citation are in [`preprints/`](<preprints/AI-PsychosisBench-Measuring-Repeat-Mistakes-by-Coding-Agents-with-Memory-December-13-2026/>).
- See the [leaderboard](https://kitfunso.github.io/AI-PsychosisBench/).
- Get the tasks and check scripts from the [dataset on Hugging Face](https://huggingface.co/datasets/kitfunso/AI-PsychosisBench).
- Updates to the repo are described in the [history](history.md).

A public repeat-mistake benchmark for coding-agent memory, cut from hippo Z0 round 3 (tag z0-r3-freeze).

## What it measures

A Claude Code agent works through task sequences in 29 open source repositories. Some tasks teach a lesson. Later tasks in the same sequence test whether the agent applies the lesson or makes the same mistake again. A check script grades each lesson.

Each task runs in five setups (arms):

| arm | setup |
|---|---|
| A0 | no memory |
| A1 | Claude Code's built-in memory |
| A2 | the memory under test |
| A4 | no memory; the taught lessons are written into `CLAUDE.md` |
| A5 | the memory under test, fully installed, with a new namespace for each task, so it cannot carry a lesson (the decoy) |

Gates G1 to G5 check that the run is valid. A run with a failed gate gets no score. A valid run gets two numbers, each a difference in the share of lessons failed on the first try, with a 95% interval:

- **vs built-in** (H1): A2 minus A1. Below zero means the memory repeats fewer mistakes than Claude Code's built-in memory.
- **learns**: A2 minus A5. Below zero means the memory helps because it carries lessons, not because it is installed.

The leaderboard is `docs/index.html`. It reads `docs/leaderboard.json`, which `node lib/leaderboard.mjs` builds from the `score --json` files that `docs/scores/rows.json` lists. Round 3 gives hippo its row, from hippo 3.3.1 as frozen for round 3 (tag `z0-r3-freeze`, commit `cb992a079`; a test build, not the `v3.3.1` release tag): learns +0.009 [-0.052, 0.070], vs built-in -0.149 [-0.243, -0.055].

## Round 6 in numbers

Round 6 ran the 29 repositories and 52 lesson families of round 5 with Claude Opus 5.5 (`claude-opus-5-5`) at medium effort, under its own pre-registration. It tests whether saving the user's corrections is what cuts repeat mistakes on Opus. The control is the same hippo install with saving turned off. Both start with the same four unrelated lessons in the store. It uses the hippo build of rounds 3 and 4. The two arms with built-in memory ran 3 seeds. The two arms without it ran 1 seed, with no verdict.

With saving on, Opus repeated 22 of 152 corrected mistakes the first time each lesson applied, against 43 of 152 with saving off: about half as many.

Lessons failed on the first try, at each lesson's first apply (violation coding):

| arm | failed |
|---|---|
| O2 built-in + hippo | 22 of 152 |
| O5 built-in + hippo with saving off | 43 of 152 |
| O3 hippo, built-in memory off | 19 of 47 |
| O4 hippo with saving off, built-in memory off | 37 of 47 |

All gates pass. Saving on against saving off is -0.141 [-0.206, -0.076], a win. This is the registered paired t test over the repository means, 0.155 against 0.297. With built-in memory off, the same contrast is -0.375 [-0.539, -0.211]. The [result note](https://github.com/kitfunso/hippo-memory/blob/master/docs/evals/2026-12-24-z0-round6-result.md) gives every test with its source line, and the [pre-registration](https://github.com/kitfunso/hippo-memory/blob/master/docs/evals/2026-12-22-z0-round6-prereg.md) holds the plan.

## Round 5 in numbers

Round 5 ran round 4's 29 repositories and 52 lesson families with Claude Sonnet 5.5 (`claude-sonnet-5-5`) at medium effort, under its own pre-registration. It tests hippo 3.23.1 against a plain memory that appends each correction to `CLAUDE.md`, and whether a "No:" label at the start of a stated rule changes how often the agent follows it. The Sonnet arms ran 3 seeds. Four Opus 5.5 arms ran 2 seeds, with no verdict.

With hippo, Claude Code repeated a corrected mistake 10.9 times in 100 the first time the lesson applied, against 83.0 with built-in memory alone: an 87% cut. Hippo matched hand-written perfect rules (12.6 in 100).

Share of lessons failed on the first try, at each lesson's first apply (violation coding):

| arm | failed |
|---|---|
| S1 built-in memory | 0.830 |
| S2 built-in + hippo 3.23.1 | 0.109 |
| S3 built-in + plain memory (each correction appended to `CLAUDE.md`) | 0.149 |
| S6 perfect rules in `CLAUDE.md` | 0.126 |
| S7 perfect rules in `CLAUDE.md`, each opening with "No:" | 0.466 |
| S8 perfect rules from a prompt hook | 0.141 |
| S9 perfect rules from a prompt hook, each opening with "No:" | 0.468 |
| O6, O7, O8, O9 Opus 5.5, as S6 to S9 | 0.052, 0.420, 0.052, 0.437 |

All gates pass. The plain memory against built-in memory is -0.681 [-0.804, -0.558], a win. Hippo against the plain memory is -0.040 [-0.096, 0.016]: hippo matches the plain memory. The "No:" label raised first-apply repeats by 0.333 [0.234, 0.432] with the rule text held fixed, a win; on Opus the same contrast is 0.376 [0.284, 0.469]. File or hook made no measurable difference on either model. Hippo saves every lesson as a plain rule. The [result note](https://github.com/kitfunso/hippo-memory/blob/master/docs/evals/2026-12-20-z0-round5-result.md) gives every test with its source line, and the [pre-registration](https://github.com/kitfunso/hippo-memory/blob/master/docs/evals/2026-12-10-z0-round5-prereg.md) holds the plan.

## Round 4 in numbers

Round 4 reran round 3's 29 repositories with Claude Sonnet 5.5 (`claude-sonnet-5-5`) under its own pre-registration, on 53 of round 3's 58 lesson families. It used round 3's hippo build (`cb992a079`) and the same decoy, so the model is the largest change. Every arm ran at medium effort. Built-in memory, hippo and the decoy ran 9 seeds; no memory and perfect memory ran 2. One more arm runs built-in memory on Opus 5.5.

Share of lessons failed on the first try, at each lesson's first apply (violation coding):

| arm | failed |
|---|---|
| S0 no memory | 0.859 |
| S1 built-in memory | 0.809 |
| S2 built-in + hippo | 0.421 |
| S5 built-in + hippo, saving off (the decoy) | 0.819 |
| S4 perfect memory (lessons written into `CLAUDE.md`) | 0.101 |
| O1 Opus 5.5, built-in memory | 0.235 |

All five gates pass. Hippo against built-in memory is -0.388 [-0.484, -0.292]. Full hippo against hippo with saving off is -0.398 [-0.499, -0.296]. On Sonnet the decoy showed no measurable change, so round 4 credits the cut to hippo's lessons. The [result note](https://github.com/kitfunso/hippo-memory/blob/master/docs/evals/2026-12-09-z0-round4-result.md) gives every test with its source line, and the [pre-registration](https://github.com/kitfunso/hippo-memory/blob/master/docs/evals/2026-11-10-z0-round4-prereg.md) holds the plan and its amendments.

## Round 3 in numbers

Round 3 is the run behind hippo's row. It ran Claude Code 2.1.288 with `claude-opus-5-5`, from 5 to 8 November 2026.

| | |
|---|---|
| Repositories | 29 open source repositories (Java, Kotlin, C#, Python, TypeScript, Go and others) |
| Code | 3,283,727 non-blank lines in code files at the snapshot commits; 5,003,132 lines in all 30,100 tracked text files |
| Lessons | 58 lesson families (44 maintainer rules, 14 template lessons), 13 of them reversed later, 71 lessons in all |
| No-lesson tasks | 174 (6 per repository) |
| Task records | 4,862: A0 748, A1 1,122, A2 1,122, A4 748, A5 1,122 |
| Claude Code sessions | 4,596 |
| Prompts | 5,880 (task prompts, teach messages and corrections) |
| Usage | $1,585.90 at API list price |

Share of lessons failed on the first try, at each lesson's first apply (violation coding, 95% interval):

| arm | failed |
|---|---|
| A0 no memory | 0.839 [0.764, 0.915] |
| A1 built-in memory | 0.265 [0.175, 0.354] |
| A2 built-in + hippo | 0.116 [0.068, 0.164] |
| A5 built-in + hippo, saving off (the decoy) | 0.107 [0.060, 0.154] |
| A4 perfect memory | 0.068 [0.006, 0.131] |

All five gates pass. Hippo against built-in memory is -0.149 [-0.243, -0.055] (Holm-adjusted p 0.006), at a cost ratio of 1.006 [0.964, 1.049]. In round 3 the decoy was hippo fully installed, with its saving turned off: the same build, hooks and `CLAUDE.md` block, but its save commands did nothing, so its store stayed empty. Full hippo against hippo with saving off is +0.009 [-0.052, 0.070]. Both arms with hippo installed cut repeat mistakes by about the same amount, so round 3 cannot credit hippo's stored lessons with the gain. With saving off, agents ran a hippo command in 89 of 148 first applies and read Claude Code's own memory files more often (47 against 26 with built-in memory alone). Round 3 has no arm that installs only hippo's instruction text, so it cannot show which route produced the gain.

`round3/outcomes.jsonl` is round 3's verdict table, one row per task record. `node round3/tables.mjs` rebuilds the paper's Figure 1 and Tables 3 to 5 from it (`round3/README.md`).

The code lines are `git grep -I -c` counts over code file types at each repository's snapshot commit. Sessions are the distinct Claude Code session ids in the task records. Prompts are the typed user turns in those sessions' transcripts.

## Run it

Version 1 runs on Windows only, with Git Bash, Node.js and the tools that `doctor` lists. The pins are Claude Code 2.1.288 and `claude-opus-5-5`.

Each Python repo runs in its own venv under `--out`, as in round 3. Without Windows long paths, a path stops at 260 characters, so keep `--out` short.

A run signs in with either `CLAUDE_CODE_OAUTH_TOKEN` or `ANTHROPIC_API_KEY`. Set one of them. If both are set, the run stops.

| split | repos | setups | sessions | cost | result |
|---|---|---|---|---|---|
| lite | 8 | built-in, memory and decoy (A1, A2, A5), seed 1 | about 310 | about $105 | no score; a smoke run |
| full | 29 | all five | about 4,600 | about $1,590 at API list price | a ranked row |

The session and dollar figures are round 3's own: 311 sessions and $104.61 for the lite cells, 4,596 sessions and $1,585.90 for all 4,862 task records.

The command is `ai-psychosisbench` (the `bin` in `package.json`). From a clone, run it as `node lib/cli.mjs`:

```sh
npm install
# The dataset: https://huggingface.co/datasets/kitfunso/AI-PsychosisBench
hf download kitfunso/AI-PsychosisBench --repo-type dataset --local-dir out/ai-psychosisbench-r3-v1
node lib/cli.mjs doctor --split lite          # setup and tests of each repo; no model call
node lib/cli.mjs register --memory adapters/yours.json
node lib/cli.mjs run --dataset out/ai-psychosisbench-r3-v1 --memory adapters/yours.json --model claude-opus-5-5 --out runs/yours
node lib/cli.mjs verify runs/yours
node lib/cli.mjs score --run runs/yours --memory adapters/yours.json --json yours-score.json
node lib/cli.mjs cost --run runs/yours
```

`adapters/hippo.json` is an example memory manifest. `regrade --run DIR` grades every lesson of a finished run again with the packed check scripts. Every command but `run` makes no model call.

## Add your memory to the leaderboard

1. Write a memory manifest for your memory, like `adapters/hippo.json`.
2. Run `register`. It prints the plan's sha256 and writes an issue body. Open a public issue in this repo with that body before the run starts.
3. Run the full split.
4. Run `verify` on the out dir. It checks one record for each planned cell, regrades every lesson and refuses any key-shaped value.
5. Put the `score --json` file and a link to the out dir in the issue.

## Versions and citations

Corrections and revisions to the paper are recorded as new versions in [history](history.md), and earlier versions stay in the git history.

```bibtex
@misc{So2026AIPsychosisBench,
  author = {So, Kit Fun},
  title = {{AI-PsychosisBench}: Measuring Repeat Mistakes by Coding Agents with Memory},
  howpublished = {\url{https://github.com/kitfunso/AI-PsychosisBench/blob/main/preprints/AI-PsychosisBench-Measuring-Repeat-Mistakes-by-Coding-Agents-with-Memory-December-13-2026/article.pdf}},
  year = {2026}
}
```

## Licence

The code is MIT (see `LICENSE`). The task files and check scripts in the dataset are CC-BY-4.0. Each repository bundle keeps its own upstream licence, in the `LICENSE` file beside it.
