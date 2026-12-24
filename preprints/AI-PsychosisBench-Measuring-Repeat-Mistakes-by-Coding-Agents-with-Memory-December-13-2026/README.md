# [AI-PsychosisBench: Measuring Repeat Mistakes by Coding Agents with Memory](article.pdf)

Kit Fun So  
December 13, 2026. Version 3 (adds round 5): December 20, 2026. Version 4 (adds round 6): December 24, 2026.

## Abstract

Most memory benchmarks test whether a system recalls facts, not whether one correction changes what a coding agent does later. We introduce AI-PsychosisBench, a pre-registered benchmark that counts repeat mistakes. Each lesson is a rule that the agent cannot infer from the checkout, most often a maintainer rule that we delete from it, and a script checks it. A teach task delivers the rule once, and later tasks in fresh sessions test whether the agent follows it. Five arms run the same task sequences: no memory, the agent's built-in memory, built-in memory plus the system under test, a perfect-memory control, and a sham that installs the same system with saving turned off. We ran Claude Code with hippo, the author's open-source memory system, on 29 repositories in four pre-registered rounds, numbered 3 to 6: rounds 3 and 4 differ mainly in the model, round 5 tests a plain memory on Sonnet, and round 6 returns to Opus with a sham whose store is not empty. On Opus 5.5 in round 3, built-in memory cut first-apply repeat mistakes from 0.84 to 0.26, and hippo cut them to 0.12, but the sham, whose store was empty, matched hippo, so round 3 could not credit the gain to stored lessons. In round 6, both arms started with four unrelated lessons, and saving the user's corrections cut Opus's repeats by 14.1 points against the sham (−0.141 [−0.206, −0.076]). On Sonnet 5.5 at medium effort, built-in memory gave no measurable cut (0.86 to 0.81). Hippo cut repeats to 0.42 (95% interval for the difference −0.48 to −0.29), and the sham showed no measurable change (+0.01), so hippo's lessons did the work. The same empty-store sham acted as a treatment for Opus in round 3 and was inert for Sonnet in round 4, so a sham control for an agent tool must be checked for each model. When hippo showed Sonnet a lesson, Sonnet followed it 62% of the time, against 89% when the rule sat in CLAUDE.md. In round 5, a plain memory that saved each correction to CLAUDE.md cut Sonnet's repeats by 67 points against built-in memory, and hippo matched it within the registered 15-point margin (−0.04 [−0.10, 0.02]). A “No:” label on an exact rule raised repeats by 33 points with the rule text fixed. We release the tasks, checkers, runner, the analysers of rounds 3 and 4, round 3's verdict table and a leaderboard.

## Citation

```bibtex
@misc{So2026AIPsychosisBench,
  author = {So, Kit Fun},
  title = {{AI-PsychosisBench}: Measuring Repeat Mistakes by Coding Agents with Memory},
  howpublished = {\url{https://github.com/kitfunso/AI-PsychosisBench/blob/main/preprints/AI-PsychosisBench-Measuring-Repeat-Mistakes-by-Coding-Agents-with-Memory-December-13-2026/article.pdf}},
  year = {2026}
}
```

## Build

The LaTeX source is in [`build/source/`](build/source/). Build it with `tectonic paper.tex` in that folder.
