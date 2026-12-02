---
layout: page
title: support-vehicle drone routing
description: An exact branch-price-and-cut algorithm that aggregates sortie columns across identical drones, and what it shows about sortie flexibility, hovering and support-only operation.
img: assets/img/projects/mothership-routing.svg
importance: 1
category: Research
related_publications: true
---

A ground vehicle drives through a set of designated stations and carries several identical
drones. The vehicle serves no customers. Every delivery is a drone _sortie_ that serves one or more
customers and lands at its launch station or at a later station on the vehicle's route. Payload and
endurance limit each sortie, and a drone that reaches a station before the vehicle has to hover,
which uses up endurance. The objective is total operating time: vehicle travel and dwell, drone
flight, and hovering.

The vehicle route, the sorties and the timing depend on one another. Hovering depends on when the
vehicle arrives, and the vehicle's arrival depends on the dwell that other drones' launches and
retrievals cause. A sortie that satisfies its own flight-time limit can become infeasible once it
is synchronized with the rest of the plan. Even for a fixed vehicle route, deciding feasibility is
strongly NP-complete. The exact algorithm below is the subject of
{% cite mirjalili2026mothership %}; an earlier decomposition for diagnostic testing kit delivery
is in {% cite park2022scheduling %}.

<div class="row justify-content-sm-center">
  <div class="col-sm-12 mt-3 mt-md-0">
    {% include video.liquid path="assets/video/mothership-drone-routing.mp4" class="img-fluid rounded z-depth-1" controls=true autoplay=true muted=true loop=true %}
  </div>
</div>
<div class="caption">
  A 50-customer instance with 25 stations and three drones. The vehicle drives the station
  network while each drone is launched at a station, serves its customers, and lands back on the
  vehicle.
</div>

### Approach

Sortie-based column generation avoids enumerating drone paths, but a sortie cannot carry its own
schedule, because its hovering and endurance depend on the vehicle and on the other drones. The
master therefore keeps drone-specific timing decisions, and each sortie is a column. Indexing
columns by drone would need one pricing problem per drone and launch--retrieval pair.

- **Exact aggregation of identical drones.** Flight-time threshold constraints equate, at every
  integer duration, the number of selected sorties and the number of assigned drones. They preserve
  the multiset of flight times for each launch--retrieval pair, so integer drone assignments can be
  recovered exactly. Under the stated conditions the aggregated master has the same
  linear-relaxation value as the drone-indexed one. Drone indices leave the columns, and pricing
  needs one subproblem per pair.
- **Exact pricing.** The threshold duals enter the pricing objective as step contributions. A
  transformation turns them into additive arc costs plus a nondecreasing duration penalty, which
  keeps label dominance valid in the bidirectional labeling algorithm (C++17 pricing, Python master,
  Gurobi for the linear programs).
- **Cuts and branching.** Station-set visit inequalities extend covering-tour connectivity
  conditions to sortie-based coverage. Branching rules keep pair-indexed pricing intact, and a
  final column generation after the last cut certifies each node bound.

### Results

The benchmark has 600 instances derived from the Solomon classes: 10 to 50 customers, two or three
drones, 7200 seconds, one thread per run. Every reported solution passes an independent
feasibility check that re-times the plan.

- Branch-price-and-cut proves 420 of the 600 instances optimal. A compact formulation solved with
  Gurobi 12.0.3 proves 218. Every instance the compact formulation solves, branch-price-and-cut
  solves too, and on those 218 the mean runtime is 36 seconds against 782.
- Branch-price-and-cut solves every instance with up to 20 customers, 97 of 120 with 30, and 77
  of 120 with 40. Instances with 50 customers remain hard: 6 of 120 are proved optimal.
- On a 100-instance subset, aggregation solves 65 instances against 59 for the drone-indexed
  master. On the 59 that both solve, the geometric-mean speedup is 1.66, with 77% fewer pricing
  calls and 62% fewer nodes.
- Station-set visit cuts give the largest root-bound improvement of the cut families tested. The
  pricing filter and symmetry reduction lower some measures of effort but do not consistently
  raise the solved count or cut runtime.

### What the model shows

- Hovering has to be charged to endurance. Of 97 plans computed without it, 82 are infeasible when
  re-timed under the full model.
- Flexible sorties pay off. Restricting sorties to be closed, or to serve a single customer,
  raises the mean paired incumbent objective by 15.7% and 44.8%.
- Endurance matters more than payload over the ranges tested: cutting endurance from 26 to 20
  makes 20 of 40 instances infeasible.
- On ten-customer instances, letting the vehicle serve customers directly saves 10.3--11.2% when
  two customers are road-accessible and 37.4--40.8% when all ten are, at a vehicle service time of
  two minutes. The saving shrinks as direct service takes longer.

The manuscript is in preparation for _Transportation Science_.
