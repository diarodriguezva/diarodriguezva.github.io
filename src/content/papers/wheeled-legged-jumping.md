---
title: Dynamic Hybrid Locomotion and Jumping for Wheeled-Legged Quadrupeds
authors:
  - M. Hosseini
  - D. Rodriguez
  - S. Behnke
venue: IEEE/RSJ International Conference on Intelligent Robots and Systems (IROS)
venueShort: IROS 2023
year: 2023
type: conference
pdf: https://www.ais.uni-bonn.de/papers/IROS_2023_Hosseini.pdf
doi: 10.1109/iros55552.2023.10341824
links:
  - label: Project page
    url: https://www.ais.uni-bonn.de/~hosseini/iros2023
image: /papers/wheeled-legged-jumping/figure.jpg
teaser: /papers/wheeled-legged-jumping/teaser.jpg
video:
  youtube: c28JY6ia6b4
bibtex: |-
  @inproceedings{Hosseini2023,
    Author     = {Hosseini, Mojtaba and Rodriguez, Diego and Behnke, Sven},
    Title      = {Dynamic Hybrid Locomotion and Jumping for Wheeled-Legged Quadrupeds},
    booktitle  = {IEEE/RSJ International Conference on Intelligent Robots and Systems (IROS)},
    Year       = {2023},
    doi = {10.1109/iros55552.2023.10341824}
  }
---

Hybrid wheeled-legged quadrupeds have the potential to navigate challenging terrain with agility and speed and over long distances. However, obstacles can impede their progress by requiring the robots to either slow down to step over obstacles or modify their path to circumvent the obstacles. We propose a motion optimization framework for quadruped robots that incorporates non-steerable wheels and dynamic jumps, enabling them to perform hybrid wheeled-legged locomotion while overcoming obstacles without slowing down. Our approach involves a model predictive controller that uses a time-varying rigid body dynamics model of the robot, including legs and wheels, to track dynamic motions such as jumping. We also introduce a method for driving with minimal leg swings to reduce energy consumption by sparing the effort involved in lifting the wheels. Our method was tested successfully on the wheeled Mini Cheetah and the Unitree AlienGo robots.
