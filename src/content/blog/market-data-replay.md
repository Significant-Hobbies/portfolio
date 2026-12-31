---
title: "One market feed, two jobs: live prices and replay"
description: "At FrontPage, a trader needed the latest price while a replay needed every tick. Here’s how those requirements shaped the Go and Kafka pipeline."
date: 2026-12-27
tags: ["go","kafka","distributed-systems"]
draft: false
---

*Engineering credit · Sarthak Agrawal, software engineer on the FrontPage team. User growth is a company metric. The tick sequence below is illustrative.*

A trader sees 100 on the screen. The price moves to 101 and back to 100 before the next refresh. The screen still shows the right price. A replay built from those screen updates would miss the entire move.

At FrontPage, I worked on both sides of that problem. The live client needed the latest tick for each instrument. After market close, we needed the sequence of ticks that got us there.

## The record I would look for first

I built Go services that consumed exchange data over TCP and passed ticks through Kafka using Protocol Buffers. Socket.IO delivered live prices to subscribed clients. The replay path retained the records independently of how often a screen refreshed.

Here is a made-up example of one ordered feed with consecutive sequence numbers. The offsets are from one Kafka partition.

| Exchange sequence | Kafka offset | Price |
| --- | --- | --- |
| 410 | 71 | 100 |
| 411 | 72 | 101 |
| 412 | 73 | 100 |

Suppose a downstream replay shows only 410 and 412. I would first look for 411 in the retained Kafka records.

**If 411 is present**, a consumer can read it again, provided the record is still retained. I would inspect where the consumer resumed and whether downstream processing skipped or filtered the tick.

**If 411 never reached Kafka**, moving a consumer backward cannot recover it. I would inspect the feed and ingestion records. Recovery would depend on whether an upstream or independent copy existed.

This distinction matters because offsets can look perfectly healthy even when input is missing. If the producer only wrote 410 and 412, Kafka could assign those two records consecutive offsets. I would also check the exchange’s sequencing rules before calling a gap. A sequence shared by many instruments will naturally have gaps after filtering to one symbol.

## One tick can become thousands of writes

On the delivery side I worked with Socket.IO rooms, local subscription maps and Redis-backed state. Rooms grouped subscribers by instrument. Local maps made lookup cheap within a process. Redis helped coordinate subscriptions across processes.

Imagine one instrument receiving 20 updates a second with 5,000 connections watching it. Sending every update to every connection would mean 100,000 deliveries a second before batching. That is an illustration, not a measured production peak.

FrontPage grew from roughly 15,000 to 200,000 daily users during this work. For sizing the live path, I would rather know how many simultaneous connections were watching the busiest instrument and how old its last displayed price was.

## A test with two assertions

I would pause a consumer, publish the three records above, then resume consumption. The live view should settle at 100. Replay should return 410, 411 and 412 in order.

Then I would omit 411 at ingestion and run the same test. The price assertion would still pass. The replay check should flag the gap. That second run tells me whether my test can detect the failure I care about.

[Explore the pipeline architecture](/work/realtime-pipeline) · [Read how I checked financial calculations](/blog/financial-engine-checks) · [See the backend résumé](/resume/backend)
