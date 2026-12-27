---
title: "I trained a better file agent and a worse generalist"
description: "Distilling 99 tool-use traces into a 4B model improved file operations. A separate evaluation across three other domains exposed what it lost."
date: 2026-12-27
tags: ["post-training","agents","evaluation"]
draft: false
---

*Engineering credit · Sarthak Agrawal, PostTrainLLM. AI-assisted implementation and model-generated training traces.*

The strongest argument against deploying my fine-tuned model was a set of tasks I never trained it to do.

I was working on a local agent that needed to inspect files, navigate directories and finish a request in several tool calls. A model could choose the right first tool, get the result it needed, then call the same tool again. To teach it when to move on and when to stop, I trained on complete interactions.

## What went into the model

I ran a teacher model on 100 tasks and kept the 99 trajectories that passed the checker. Each trajectory included the tool calls and their results. I rendered those interactions in the student model’s chat format, then fine-tuned Qwen3-4B with LoRA on Apple silicon.

Before training, I tried a cheaper intervention. A short planning prompt told the model to proceed one step at a time, avoid repeating successful calls and stop when finished. That became the baseline for measuring what training added.

On **40 held-out file tasks**, the prompted model completed 24. After distillation it completed 38. On a smaller set of 12 hard cases it got all 12. The larger set tells a more useful story because it still contains two failures.

## The test that changed my recommendation

For a general assistant, file operations are only one way to use tools. I compared the stock and distilled models with the same generic prompt on 52 held-out tasks covering trading, vehicle controls and travel. None of those domains appeared in the file training data.

- **Stock model** — 31 of 52 completed, or 59.6%.
- **File specialist** — 22 of 52 completed, or 42.3%.

The specialist lost nine tasks on that comparison. The file test used a planning-prompt baseline and the broader test used a stock baseline. Combining those scores into a single improvement figure would conceal both the change in task mix and the change in baseline.

## Where I would use it

I would consider this model for a file-only tool and keep the general model available for other requests. That introduces a new failure mode. A router that sends an unfamiliar request to the specialist can spend the gain before the first tool call.

The next experiment I would run is a mixed-domain test of the whole system, including routing. I would record the chosen model, the tool trace and the final state for each task. That would tell me whether specialization still pays once the router has to make the decision.

[Inspect the training recipe and score tables](https://github.com/PostTrainLLM/posttrainllm/blob/main/docs/learn/tool-calling-frontier-parity.md) · [Explore the transformer implementation](/work/posttrainllm) · [Read the router evaluation](/blog/router-holdout-shift)
