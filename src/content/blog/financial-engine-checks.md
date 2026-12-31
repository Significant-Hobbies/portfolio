---
title: "How a retirement projection counted the same savings twice"
description: "A seven-figure double count slipped past unit tests. At Vault, replaying plans and checking accounting invariants gave us a second way to catch it."
date: 2026-12-27
tags: ["go","testing","fintech"]
draft: false
---

*Engineering credit · Sarthak Agrawal, software engineer on the Vault team. The simplified example uses invented amounts and no client records.*

At Vault Wealth, our planning engine once counted the same retirement savings twice. The projection was off by seven figures. The unit tests passed.

The question I use to explain the bug is simple. **Where did the extra money come from?**

## A transfer that passes the obvious tests

Take a retirement balance of 80 and a cash balance of 20. Move 10 from cash into retirement. For this example, assume no fees, returns or contributions.

| State | Cash | Retirement | Total |
| --- | ---: | ---: | ---: |
| Before | 20 | 80 | 100 |
| After a correct transfer | 10 | 90 | 100 |
| After a duplicate credit | 10 | 100 | 110 |

In the last row, cash went down, retirement savings went up and both balances stayed positive. Three reasonable checks pass. The fourth, adding the balances together, exposes the extra 10.

This is a simplified illustration of the accounting error. The actual plan and implementation details are private.

## What happens if a goal falls on retirement day?

I generated plans by combining conditions the product allowed. Retirement could start early. An education expense could move. A goal could fall before retirement, after it or on the same date.

The last case is the one I would start with in a review. Imagine two sections of code, one for saving before retirement and another for spending during retirement. If each includes the boundary date, a payment on that date can be processed twice. Moving the payment one day in either direction can make the failure disappear.

That example explains the test design. It does not identify the cause of the original double count.

I had an agent review individual projections for plausibility. For the arithmetic, I wanted a check with an explicit answer.

## Checking the result from two directions

Before merging a change, I replayed existing planning scenarios against the proposed engine and compared the outputs with production. If a retirement date moved or a balance changed, the reviewer had a concrete difference to explain.

Both versions could also agree on the same error. So I checked whether the change in total assets could be explained by the cash flows in the plan. In a simple model with no other flows, the following amount should be zero.

```text
closing assets − opening assets
− contributions − investment gains
+ spending + fees
```

Investment gains are signed, so losses enter as negative gains. Transfers between accounts disappear from this calculation. The duplicate credit in the table leaves a residual of 10.

## Another way to be consistently wrong

I built the recommendation engine to show clients a preview of each choice. Across 1,416 options we tested, every preview matched the result after selection.

That is a useful product guarantee. Yet a preview of 110 followed by a final balance of 110 would pass it. The accounting check is what tells us the balance should have been 100.

[See the engineering résumé](/resume/backend) · [Explore durable financial workflows](/work/durable-workflows) · [Read how I isolated a failed ingestion run](/blog/high-signal-generation-failures)
