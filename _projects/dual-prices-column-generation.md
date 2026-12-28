---
layout: page
title: choosing dual prices in column generation
description: When many dual prices give the same bound, which one a column generator uses changes how long the solve takes.
img: assets/img/projects/dual-prices.svg
importance: 2
category: Research
---

_Operations research + machine learning._ A column-generation question, tested against a learned rule.

Column generation solves large linear programs by adding variables only when they are needed.
Each round, the restricted problem's dual prices tell the pricing step which variables to look for.
In assignment problems these prices are often not unique: many prices for the same item give
exactly the same bound. Standard practice picks one of them, by the solver's default or by a
stabilization rule, without asking whether the choice matters.

This project asks how that choice affects the remaining work, and proposes a price-selection rule
with provable guarantees.

### Results

- On 160 published assignment instances, the rule reduced mean root LP processor time by 13.7% to
  15.9% compared with three established price-choice rules. Against directional stabilization it
  was faster on 147 of the 160 instances.
- A learned price rule improved the starting bound more often but took 8.1% longer than the
  proposed rule. A better starting bound does not mean a faster solve.
- On 80 multiple-knapsack instances, every item has a single optimal price at the start, and the
  rule gives no speed advantage. The gains come from problems where optimal prices are not
  unique.

### Status

This is an early manuscript. The method is not public until the paper is under review; I am
glad to discuss the results directly.
