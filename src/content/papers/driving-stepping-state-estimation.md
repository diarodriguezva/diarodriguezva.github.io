---
title: State Estimation for Hybrid Locomotion of Driving-Stepping Quadrupeds
authors:
  - M. Hosseini
  - D. Rodriguez
  - S. Behnke
venue: IEEE International Conference on Robotic Computing (IRC)
venueShort: IRC 2022
year: 2022
type: conference
award: Best Paper Award
pdf: https://www.ais.uni-bonn.de/papers/IRC_2022_Hosseini.pdf
doi: 10.1109/irc55401.2022.00027
links:
  - label: arXiv
    url: https://arxiv.org/abs/2211.11390
image: /papers/driving-stepping-state-estimation/figure.jpg
teaser: /papers/driving-stepping-state-estimation/teaser.jpg
video:
  file: /papers/driving-stepping-state-estimation/video.mp4
bibtex: |-
  @inproceedings{Hosseini2022,
    Author     = {Hosseini, Mojtaba and Rodriguez, Diego and Behnke, Sven},
    Title      = {State Estimation for Hybrid Locomotion of Driving-Stepping Quadrupeds},
    booktitle  = {IEEE International Conference on Robotic Computing (IRC)},
    Year       = {2022},
    doi = {10.1109/irc55401.2022.00027}
  }
---

Fast and versatile locomotion can be achieved with wheeled quadruped robots that drive quickly on flat terrain, but are also able to overcome challenging terrain by adapting their body pose and by making steps. In this paper, we present a state estimation approach for four-legged robots with non-steerable wheels that enables hybrid driving-stepping locomotion capabilities. We formulate a Kalman Filter (KF) for state estimation that integrates driven wheels into the filter equations and estimates the robot state (position and velocity) as well as the contribution of driving with wheels to the above state. Our estimation approach allows us to use the control framework of the Mini Cheetah quadruped robot with minor modifications. We tested our approach on this robot that we augmented with actively driven wheels in simulation and in the real world.
