---
title: "391 events in, zero drafts out"
description: "Two High Signal incidents changed how my Python pipeline distinguishes an editorial decline from an outage and decides when a retry is worth it."
date: 2026-12-27
tags: ["python","reliability","agents"]
draft: false
---

*Engineering credit · Sarthak Agrawal, High Signal. AI-assisted implementation, including a retry change co-authored with Devin. The incident records and tests are linked below.*

An empty edition of High Signal can be a good outcome. The pipeline is supposed to discard weak stories. It can also mean the model never returned a usable response. Looking at the published page alone, I couldn’t tell which had happened.

On September 7, 2026, the scheduled run persisted **391 source events**. One generation request covered four clusters. That request failed and the outage guard returned exit code 3.

The ingestion stage had done its job. The historical log stopped short of explaining why generation failed. A timeout, a provider error and an unreadable response were all plausible. I still can’t assign a root cause to that run.

## Preserve the difference between failure and refusal

I changed the Python pipeline to carry a small set of failure categories through the run summary, audit notes and outage annotation. A rate limit, a timeout and an invalid response now leave different evidence. The categories also keep arbitrary exception messages and provider URLs out of the report.

An intentional decline stays separate. Otherwise a classifier that correctly rejects every story could page an operator, and a broken provider could look like an unusually quiet news day.

## A later run gave us a specific failure to fix

On September 19, the pipeline sent 30 clusters through five generation requests. Three requests ended with malformed JSON or a response of the wrong shape. The run drafted zero signals. This time the evidence supported a narrow change.

I gave malformed completions access to the existing retry budget. A new generation can produce a valid response even when the first one fails to parse. The same reasoning does little for a request the provider explicitly rejects as invalid.

| Result | Action |
| --- | --- |
| Valid response declining the story | Accept the editorial decision |
| Invalid JSON or an unexpected response shape | Retry within the existing budget |
| Timeout, network error, HTTP 429 or server error | Use bounded backoff with jitter |
| Other HTTP 4xx | Stop and report the failure |

## What the tests protect

One test feeds the generator a malformed response followed by a valid one. Another keeps returning malformed output until the budget runs out. The first checks that recovery works. The second checks that the pipeline knows when to stop. A separate test keeps a provider failure from being recorded as a model decline.

I can point to the behavior those tests enforce. I don’t have a measured reduction in missed editions. To estimate that, I would track how often another attempt rescued a request, how often it produced a usable draft and what the extra calls cost.

[September 7 incident](https://github.com/High-Signal-App/high-signal/actions/runs/34101952108) · [Failure classification change](https://github.com/High-Signal-App/high-signal/commit/57543dc4d5fce8c81aeb27d711c0982928bd7b8d) · [September 19 retry change](https://github.com/High-Signal-App/high-signal/commit/5ffaad628bcd5a28df8f71c31174c3faa8b24307) · [Python tests](https://github.com/High-Signal-App/high-signal/blob/main/python/ingest/tests/test_generator_resilience.py)

[Related case study on replaying market data](/blog/market-data-replay)
