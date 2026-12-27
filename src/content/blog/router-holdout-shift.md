---
title: "Why I rejected a router that scored 95.5%"
description: "A seven-intent router scored well on 14,995 familiar examples. Just 63 fresh cases changed the release decision."
date: 2026-12-27
tags: ["agents","evaluation","inference"]
draft: false
---

*Engineering credit · Sarthak Agrawal, PostTrainLLM and Pace. The evaluation used synthetic requests.*

If I had been choosing a router by its first score and its speed, Pace v8 would have been an easy choice. It classified requests in 3.8 milliseconds on average once warm, with 95.5% accuracy on a holdout of 14,995 examples.

Then it missed 27 requests out of 63. Twice.

## What the first test measured

The router had to choose among seven intents. The same generator produced the training examples and the original holdout. A split can keep individual examples separate while preserving the generator’s habits.

Imagine a generator that usually expresses a reminder as “remind me to call Sam at six.” A withheld example might change Sam to Lee and six to seven. A person might say “I owe Sam a call after dinner. Give me a nudge.” All three ask for a reminder. Only the third makes the model work around a different sentence structure. These are illustrative examples, not benchmark entries.

I wanted to see what happened when the wording changed. The second test used 63 fresh synthetic requests with no normalized exact matches in training or the original holdout. I kept the cases fixed and ran each local model twice.

## What changed the decision

Pace v8 classified 36 of 63 correctly on each pass. A quantized Qwen3 4B model got 59 of 63 right on each pass. Its mean warm latency was 211 ms.

For the exercise, I set a 90% accuracy target. The latency budget determined which options were viable.

- **100 ms** — Neither model qualified. Pace missed the accuracy target and Qwen took too long.
- **250 ms** — Qwen qualified on the overall score. It still recognized only 77.8% of requests outside the known intents.

That last result matters when the next step can trigger an action. If a request falls outside the available tools, guessing the nearest intent can be worse than asking the user to clarify.

## What I could conclude

I ruled out Pace v8 for production routing. The second test exposed a repeatable weakness under new wording. It was too small and too artificial to estimate how often real users would encounter it. Running the same 63 cases twice checks consistency and adds no new phrasings.

Before a release I would add a separate test for ambiguous and unsupported requests, then measure how often the router chooses to act when it should abstain.

[Change the latency budget and inspect the results](https://posttrainllm.com/evaluate-local-llm#pace-v8) · [Read the evaluation record](https://github.com/PostTrainLLM/posttrainllm/blob/main/evals/everyday-benchmark/pace-intent-sealed-v1.md) · [Compare specialist and general models](/blog/distilling-a-file-agent) · [See how duplicate reports affect code review precision](/blog/measuring-code-review)
