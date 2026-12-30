---
title: "How a retirement projection counted the same savings twice"
description: "A seven-figure double count slipped past unit tests. At Vault, replaying plans and checking accounting invariants gave us a second way to catch it."
date: 2026-12-27
tags: ["go","testing","fintech"]
draft: false
---

*Engineering credit · Sarthak Agrawal, software engineer on the Vault team. The simplified example uses invented amounts and no client records.*

A retirement projection can be wrong by seven figures while every individual calculation looks reasonable. At Vault, the checks I built around our planning engine caught a case where retirement savings were counted twice. The existing unit tests had passed.

The most useful question turned out to be a very plain one. Where did the extra money come from?

## A small version of the problem

Imagine a plan with 80 units in a retirement account and 20 in cash. The user moves 10 from cash into retirement. For this example there are no fees, returns or outside contributions.

| State | Cash | Retirement | Total |
| --- | ---: | ---: | ---: |
| Before | 20 | 80 | 100 |
| Correct transfer | 10 | 90 | 100 |
| Credit applied twice | 10 | 100 | 110 |

The final row contains two positive balances. A test that checks only that cash decreased, retirement savings grew and neither account went negative would accept it. The extra 10 becomes obvious once the test adds the accounts together.

This is an illustration of a conservation check. The actual client scenario and implementation details stay private.

## Two ways to catch a bad change

I added a pre-merge comparison that ran the proposed engine against copies of existing planning scenarios and compared its outputs with production. That catches combinations of inputs a developer may never think to put in a fixture. When the result moves, the reviewer needs to explain why.

Replay has an obvious blind spot. If both versions count the same balance twice, their outputs agree. I generated combinations of early retirement, different goal dates and delayed education expenses. An agent reviewed individual plans for plausibility. Separately, I added accounting checks to detect money created or lost in the calculation. Once a case includes returns, contributions, spending or fees, the check has to account for those flows explicitly.

For the example above, the expected change in total assets is zero. In a more complicated plan, the useful quantity is the difference left over after accounting for every legitimate change.

## A different check for the user interface

A recommendation preview makes a promise to the user. If the app shows what will happen after a choice, applying that choice should produce the same result. I built the recommendation engine to precompute each option’s effect. Across 1,416 options tested, we found zero differences between preview and selection.

Consistency is useful, but two views can agree on the same bad number. That is why I keep the checks separate. Replay asks what changed. Accounting checks ask whether the result is possible. The preview check asks whether the product kept its promise.

[See the engineering résumé](/resume/backend) · [Explore durable financial workflows](/work/durable-workflows) · [Read how I isolated a failed ingestion run](/blog/high-signal-generation-failures)
