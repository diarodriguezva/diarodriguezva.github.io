---
title: >-
  Combining Simulations and Real-robot Experiments for Bayesian Optimization of Bipedal Gait
  Stabilization
authors:
  - D. Rodriguez
  - A. Brandenburger
  - S. Behnke
venue: RoboCup International Symposium, Montreal, Canada
venueShort: RoboCup Symposium 2018
year: 2018
type: conference
award: Finalist, Best Scientific Contribution Paper Award
pdf: https://www.ais.uni-bonn.de/papers/RoboCup_Sympopsium_2018_Rodriguez_Brandenburger.pdf
image: /papers/bayesian-gait-optimization/robocup_2018_optim.jpg
teaser: /papers/bayesian-gait-optimization/teaser.jpg
video:
  file: /papers/bayesian-gait-optimization/video.mp4
bibtex: |-
  @inproceedings{Rodriguez2018Combining,
    author    = {Rodriguez, Diego and Brandenburger, Andre and Behnke, Sven},
    booktitle = {RoboCup International Symposium, Montreal, Canada},
    title     = {{Combining Simulations and Real-robot Experiments for Bayesian Optimization of Bipedal Gait Stabilization}},
    year      = 2018
  }
---

Walking controllers often require parametrization which must be tuned according to some cost function. To estimate these parameters, simulations can be performed which are cheap but do not fully represent reality. Real-robot experiments, on the other hand, are more expensive and lead to hardware wear-off. In this paper, we propose an approach for combining simulations and real experiments to learn gait stabilization parameters. We use a Bayesian optimization method which selects the most informative points in parameter space to evaluate based on the entropy of the cost function to optimize. Experiments with the igus Humanoid Open Platform demonstrate the effectiveness of our approach.
