---
title: "One market feed, two jobs: live prices and replay"
description: "At FrontPage, a trader needed the latest price while a replay needed every tick. Here’s how those requirements shaped the Go and Kafka pipeline."
date: 2026-12-27
tags: ["go","kafka","distributed-systems"]
draft: false
---

*Engineering credit · Sarthak Agrawal, software engineer on the FrontPage team. User growth is a company metric. The tick sequence below is illustrative.*

Suppose a trader is watching a price move from 100 to 101 and back to 100. If the screen refreshes only after the last tick, it can display the right current price and still hide the entire move.

That was the distinction I had to keep straight while building FrontPage’s market data pipeline. A client asks “what is the price now?” A replay asks “what happened between these two points?” A cache with one value per instrument answers only the first question.

## Where the two paths split

I worked on the Go services that consumed the exchange feed and passed tick data through Kafka using Protocol Buffers. The data path kept the records needed for replay. On the live path, Socket.IO delivered price updates to clients subscribed to each instrument.

Consider three records for the same instrument.

| Sequence | Price | Latest value after processing |
| --- | ---: | ---: |
| 410 | 100 | 100 |
| 411 | 101 | 101 |
| 412 | 100 | 100 |

If a consumer sees 410 and then 412 on a feed that promises consecutive sequence numbers, it has a reason to investigate. Comparing the two prices tells it nothing.

The sequence number and Kafka offset answer different questions. The sequence belongs to the upstream feed. The offset tells a consumer where it is in a Kafka partition. Rewinding the consumer can recover a record already in Kafka. It cannot recreate a tick the ingest process never received.

## The cost that follows a subscription

Once a tick arrived, the next question was which connections needed it. I worked on three delivery options. Socket.IO rooms grouped subscribers by instrument. An in-memory map made local lookups cheap. Redis-backed subscription state let multiple processes coordinate.

For a heavily watched instrument, one inbound tick can turn into many outbound writes. In an illustrative workload, 20 updates per second and 5,000 subscribed connections imply 100,000 deliveries per second before batching. That arithmetic explains why I would ask about subscriber concentration before choosing the next optimization.

## What the growth number tells you

FrontPage grew from **15,000 to 200,000 daily active users in 14 weeks** while I worked on this infrastructure. Daily users describe the product’s growth. To size the pipeline I would want peak concurrent connections, subscriptions per instrument, consumer lag and the age of the price on the screen.

The first test I would run today is to pause a consumer, send a short burst and resume it. I would check the final displayed price and the replay sequence separately. The example above shows exactly how one check can pass while the other fails.

[Explore the pipeline architecture](/work/realtime-pipeline) · [Read how I checked financial calculations](/blog/financial-engine-checks) · [See the backend résumé](/resume/backend)
