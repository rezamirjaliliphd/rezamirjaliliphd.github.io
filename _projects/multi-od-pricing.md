---
layout: page
title: exact pricing for many origin–destination pairs
description: A faster exact pricing method for column generation when every route can start and end at many different points.
img: assets/img/projects/espprc-gnn-rl.svg
importance: 2
category: Research
---

Column generation for routing repeatedly solves a _pricing_ problem: find a route whose reduced
cost is negative, or prove that none exists. In station-based drone routing, a drone can be
launched at one station and recovered at another, so every launch–recovery pair defines its own
pricing problem, and the reduced cost of the same route changes with the pair. The standard
approach solves one pricing problem per pair, and that becomes the bottleneck as the number of
stations grows.

This project develops an exact pricing method for this setting. It is proved to return the same
minimum reduced cost as solving every pair, so the bounds it certifies are exact.

### Results

Tested on 540 held-out drone-routing instances, against the standard approach of pricing each
pair separately.

- On first pricing states from 534 inputs, pricing all pairs took 7.2 times less time than one
  search per pair with the same kernel (geometric mean).
- The certified root bound was reached 2.24 to 3.33 times faster, depending on the variant.
- Inside branch-and-price, the method processed 1.86 to 2.77 times as many nodes per second.
- An exact checker confirmed every improving result in 35,445 captured pricing calls.
- The gain depends on the problem. In electric traveling salesman pricing, where costs differ
  more across pairs, the per-pair approach was 14% faster.

### Status

The manuscript is being prepared for resubmission. The method and the code are not public until
the paper is under review; I am glad to discuss the results directly.
