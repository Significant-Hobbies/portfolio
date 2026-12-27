---
title: "CodeVetter found all 29 bugs. How much review work was left?"
description: "The same model found two more labeled issues with a review harness. Counting duplicate and false reports changed how I read the result."
date: 2026-12-27
tags: ["agents","developer-tools","evaluation"]
draft: false
---

*Engineering credit · Sarthak Agrawal, CodeVetter. AI-assisted development. The benchmark uses hand-labeled synthetic cases and model-generated reviews.*

A reviewer can catch every known bug and still make a pull request painful to read. In CodeVetter’s first public benchmark, the review harness found all 29 labeled issues. It also produced 29 false positives. And those two numbers still leave out something a developer has to read.

## What changed between runs

I wanted to measure what the code around the model contributed. The baseline gave Claude one review prompt. CodeVetter used the same underlying model with a review rubric, context about the change and a step that normalized the findings.

The benchmark held the 27 synthetic code samples and 29 expected findings fixed. That makes the comparison useful for the harness as a whole. It cannot tell me whether the rubric, the framing or normalization deserves credit individually.

The baseline found 27 issues. CodeVetter found 29. The two additional matches came from a Python resource-exhaustion case and a Rust example with two separate integer overflow sites. Counting a file as “caught” when either site was found would have hidden one of those gains.

## Why 29 right and 29 wrong yielded 43.3% precision

Suppose a review flags a bug and then repeats it in different words. The first comment gets credit. The second gives the developer one more thing to triage without identifying another bug.

The scorer keeps those redundant reports separate from false positives. Both enter the denominator for precision.

- **Single prompt** — 27 matched findings, 31 false positives and 39.7% precision.
- **CodeVetter** — 29 matched findings, 29 false positives and 43.3% precision.

At the reported precision, the CodeVetter run amounts to 67 findings in total. Of those, 29 matched a new issue, 29 were false positives and the remaining nine repeated a match. That is why dividing 29 by 58 gives the wrong answer.

## What I would measure on a team

The next question is whether the extra comments lead to useful changes. I would replay real pull requests, keep the model and review budget fixed, then ask reviewers to classify each unique finding before seeing which system produced it. I would track time spent dismissing noise alongside fixes accepted.

This first benchmark has one labeler, small snippets and no review-time measurement. It tells me exactly which two examples to inspect. It gives me no basis for claiming a percentage of developer time saved.

[Inspect the cases, outputs and scorer](https://codevetter.com/benchmark/) · [Browse CodeVetter](https://github.com/Codevetter/codevetter) · [See how a second test changed a routing decision](/blog/router-holdout-shift)
