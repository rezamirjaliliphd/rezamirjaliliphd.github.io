---
layout: page
title: data-driven distribution network design
description: Forecasting, stochastic demand scenarios and facility optimization for where a company should run distribution, done for an industry partner under NDA.
img: assets/img/projects/network-design.svg
importance: 2
category: Research
---

_Machine learning + operations research._ An industry engagement under a non-disclosure
agreement. The partner, its sites and its costs are not named here; results are given as
percentages and counts only.

The question was where a company should run its distribution: keep its current distribution
center, move it, or add sites, among 44 candidate locations in the United States. The answer
depends on freight prices that change over time, on demand that is uncertain and arrives in
bursts, and on delivery commitments that must not get worse. Nearly all shipments left from one
origin, so every model had to work for locations it had never seen.

### What I built

**Machine learning.** Models that price freight from any candidate location, choose the likely
carrier, and forecast demand at daily, two-day and weekly resolution, with automatic model
selection and reconciliation across horizons. A late-delivery risk model estimates service.

**Stochastic modeling.** A scenario generator that produces thousands of 26-week demand paths
that keep the relationships seen within real days: where loads go, how heavy they are, and which
heavy loads happen together.

**Operations research.** A facility-location optimization that compares every network of one to
four distribution centers on freight, facility cost and late deliveries, with a guarantee that
no group of customers gets worse service.

### Results

- With weekly updates, freight-cost error (WAPE) fell from 36.4% to 15.9% on 36,198 dispatches.
- Weekly demand forecasts met their accuracy targets: 14.9% WAPE for distribution-center volume
  and 9.7% for total network volume. Daily forecasts did not, and are reported as such.
- The new scenario generator improved weekly probabilistic accuracy (CRPS) by 28% for
  distribution-center volume and 17% for network volume over the previous generator.
- The optimization covered 149,985 candidate networks over 2,000 demand paths. Its
  recommendation held in all four disjoint scenario samples. The best cost-only alternative was
  about 1.4% cheaper but worsened service in 22% of postal areas, so it was rejected.
- Late-delivery risk reached an out-of-fold AUC of 0.87, and the gap between predicted and actual
  service at a new origin is reported as the main risk of the decision.

Code and data stay with the partner.
