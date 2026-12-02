---
layout: page
title: learning to price
description: Deep reinforcement learning that chooses which pricing subproblems from the pool to solve in each column-generation round.
img: assets/img/projects/drl-pricing.svg
importance: 2
category: Research
---

Column generation spends most of its time in the pricing subproblem. When there are many
subproblems to solve per iteration — one per vehicle type, per depot, or per time window —
solving all of them to optimality every round is wasteful, because only a handful will
produce a column that actually enters the basis.

### The idea

Treat subproblem selection as a sequential decision problem. At each column-generation
iteration the agent observes the current dual vector, the recent history of reduced costs and
structural features of each candidate subproblem, and chooses which subproblems to solve and how
much effort to spend on each. The reward is shaped by how much the master objective improves per
unit of pricing time. A graph neural network encodes the instance so that the policy can transfer
across instance sizes instead of being retrained for each one.

### Status

This is ongoing work, and I am not reporting a speedup yet. A related, smaller piece, a learned
policy that builds the pricing paths themselves, is public: see
[learned path construction for ESPPRC pricing]({{ "/projects/espprc-gnn-rl/" | relative_url }}).

### Why the code is not public

This is part of my dissertation research and the underlying manuscripts are still in
preparation, so the implementation is not released. I am glad to discuss the method and the
reward design directly.
