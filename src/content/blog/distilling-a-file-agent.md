---
title: "I trained a better file agent and a worse generalist"
description: "Distilling 99 tool-use traces into a 4B model improved file operations. A separate evaluation across three other domains exposed what it lost."
date: 2026-12-27
tags: ["post-training","agents","evaluation"]
draft: false
---

*Engineering credit · Sarthak Agrawal, PostTrainLLM. AI-assisted implementation and model-generated training traces.*

My 4B model finished 38 of 40 file tasks after fine-tuning. The prompted baseline had finished 24. Then I gave it tasks outside the file system and watched it lose nine completions against the stock model.

I would use the specialist for file operations. I would keep the general model available for everything else. The interesting part was working out what the smaller model had actually learned.

## The last message in the training example

A file agent can call the right tool, get the right result and still fail the task by calling the tool again. I wanted it to learn when it was finished.

For the first run, I generated trajectories with a teacher model on 100 tasks and kept the 99 that passed the checker. I rendered the interactions in Qwen3-4B’s chat format and fine-tuned it with LoRA on Apple silicon.

Later, after the original traces were lost, we rebuilt training examples by executing the reference actions. The reconstructed examples looked complete if you only checked the tool calls. They were missing one thing the teacher supplied naturally.

Consider this illustrative trace.

| Turn | What the agent sees or does |
| --- | --- |
| User | Create a folder called reports. |
| Assistant | Calls the folder creation tool. |
| Tool | Confirms that reports exists. |
| Assistant | Confirms completion with no further tool call. |

Dropping the last row leaves the model without an example of how to respond to success. In the reconstruction, the model kept calling tools. Including a final assistant message with no tool calls restored the 95% file-task result.

## Two comparisons, two baselines

For file operations, I first tried a planning prompt that told the model to proceed one step at a time, avoid repeating successful calls and stop when done. For the other domains, both models got the same generic prompt.

| Held-out tasks | Baseline | File specialist |
| --- | --- | --- |
| File operations | 24/40 with planning prompt (60%) | 38/40 (95%) |
| Trading, vehicle controls and travel | 31/52 stock (59.6%) | 22/52 (42.3%) |

Adding the two rows would make the specialist look five tasks better overall. That number would depend on the test mix and the two different baselines. It would tell me very little about the assistant people would actually use.

## The experiment I would run before routing requests

I would compare the stock model with a routed system on the same mixed set of requests, then run a third version where the correct domain is supplied in advance. That last run would show how much the router itself costs.

For each request I would record the chosen model, the calls it made, the final state and whether it stopped after success. I would inspect a failure where the right specialist was chosen separately from one where a general request was sent to the wrong model.

The benchmark gave me a reason to try specialization. The routed system still has to earn its place.

[Inspect the training recipe and score tables](https://github.com/PostTrainLLM/posttrainllm/blob/main/docs/learn/tool-calling-frontier-parity.md) · [Explore the transformer implementation](/work/posttrainllm) · [Read the router evaluation](/blog/router-holdout-shift)
