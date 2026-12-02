---
layout: page
title: learned path construction for ESPPRC pricing
description: A graph neural network policy, trained with REINFORCE, that builds resource-feasible negative reduced-cost paths for column-generation pricing.
img: assets/img/projects/espprc-gnn-rl.svg
importance: 2
category: Research
github: https://github.com/rezamirjaliliphd/espprc-gnn-rl
---

In column generation for vehicle routing, the pricing subproblem is an elementary shortest path
problem with resource constraints (ESPPRC): find a source-to-sink path with negative reduced cost
that respects every resource limit and visits no node twice. Exact labeling algorithms solve it,
but they can be slow on large graphs. This prototype asks whether a learned policy can propose
good columns quickly, with the exact solver kept as a fallback.

### Approach

- **Sequential construction.** The policy builds a path one arc at a time. At each step the current
  node chooses one outgoing successor.
- **Feasibility masking.** Successors are masked out when the arc does not exist, the node was
  already visited, a resource limit would be exceeded, the sink can no longer be reached within the
  remaining resources, or the partial path cannot beat the incumbent reduced cost. Every completed
  path is therefore feasible by construction.
- **Edge-aware encoder.** A graph neural network encodes the instance with the reduced cost as the
  first edge feature and the resource consumptions as the others, followed by an attention decoder.
- **Training.** REINFORCE with greedy and multi-sample decoding. The design follows Kool et al.
  (attention-based routing) and Jin and Yu (learning for constrained shortest paths).
- **Column generation.** A compact CVRP column-generation prototype uses the policy as a pricing
  heuristic, with an exact bidirectional labeling solver as the fallback oracle.

### Results

Synthetic ESPPRC instances with 50 nodes and two resource constraints, 50 training epochs,
5 random seeds, one NVIDIA A100 (about 7 minutes per run). Validation uses 16 instances per seed
and 16 sampled paths per instance.

- **Feasibility:** with multi-sample decoding, the policy found a feasible path on 100% of
  validation instances at every validation epoch, in all five seeds.
- **Useful columns:** at its best validation epoch, it found a negative reduced-cost path on 15 of
  16 instances (94%) in every seed.

This is a research prototype. The next step is to measure how much exact pricing time it saves
inside full column generation.

[Code on GitHub](https://github.com/rezamirjaliliphd/espprc-gnn-rl)
