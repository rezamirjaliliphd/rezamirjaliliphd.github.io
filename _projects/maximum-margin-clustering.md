---
layout: page
title: exact maximum-margin clustering
description: Proving that a maximum-margin clustering is optimal, not just good, on instances where a commercial solver's compact model cannot.
img: assets/img/projects/margin-clustering.svg
importance: 2
category: Research
---

_Operations research + machine learning._ An optimization method for a learning model.

Maximum-margin clustering is the unsupervised counterpart of the support vector machine. Instead
of learning a separator for labels that are given, it chooses the labels: the points are split
into a given number of clusters of bounded size so that each cluster is separated from the other
points by a wide soft margin. The cost of a clustering is the sum of the soft-margin SVM costs of
those separations.

Choosing the labels makes the problem combinatorial. Most methods in practice are heuristics or
convex relaxations. They return a good partition but cannot say how far it is from the best one.
This project develops an exact method that returns a partition together with a proof that no
better partition exists.

### Results

All comparisons are against a compact mixed-integer formulation solved by Gurobi, with symmetry
breaking and a starting partition.

- On 84 instances from seven data sets, with 45 or 60 points and the same limit on solver work for
  every method, the exact method certifies 63 optimal partitions. The compact formulation
  certifies at most 45.
- On 96 held-out instances with a one-hour limit, it certifies 47, against 40 and 41 for two
  compact variants.
- On 96 instances with three or four clusters and up to 100 points, it certifies 28, against at
  most 17 for each of three compact variants.
- With two clusters, the compact model is faster on instances both methods solve. With three or
  more clusters, the exact method is faster on most of them.

### Status

The manuscript is in preparation. The method and the code are not public until the paper is
under review; I am glad to discuss the results directly.
