---
title: 'Team NimbRo at MBZIRC 2017: Autonomous Valve Stem Turning using a Wrench'
authors:
  - M. Schwarz
  - D. Droeschel
  - C. Lenz
  - A. S. Periyasamy
  - E. Y. Puang
  - J. Razlaw
  - D. Rodriguez
  - S. Schueller
  - M. Schreiber
  - S. Behnke
venue: Journal of Field Robotics (JFR)
venueShort: JFR 2018
year: 2018
type: journal
pdf: https://www.ais.uni-bonn.de/papers/JFR_2018_MBZIRC_Challenge_2_Schwarz.pdf
doi: 10.1002/rob.21826
image: /papers/mbzirc-2017/jfr_mario.jpg
teaser: /papers/mbzirc-2017/teaser.jpg
video:
  youtube: TMiTC9wa5S8
bibtex: |-
  @article{Schwarz2018Team,
    author    = {Schwarz, Max and Droeschel, David and Lenz, Christian and Periyasamy, Arul Selvam and Puang, En Yen and Razlaw, Jan and Rodriguez, Diego and Schueller, Sebastian and Schreiber, Michael and Behnke, Sven},
    journal   = {Journal of Field Robotics (JFR)},
    title     = {{Team NimbRo at MBZIRC 2017: Autonomous Valve Stem Turning using a Wrench}},
    year      = 2018,
    doi = {10.1002/rob.21826}
  }
---

The Mohamed Bin Zayed International Robotics Challenge (MBZIRC) 2017 has defined ambitious new benchmarks to advance the state-of-the-art in autonomous operation of ground-based and flying robots. In this article, we describe our winning entry to MBZIRC Challenge 2: the mobile manipulation robot Mario. It is capable of autonomously solving a valve manipulation task using a wrench tool detected, grasped, and finally employed to turn a valve stem. Mario’s holonomic base allows both fast locomotion and precise close approach to the manipulation panel. We describe an efficient detector for medium-sized objects in 3D laser scans and apply it to detect the manipulation panel. An object detection architecture based on deep neural networks is used to find and select the correct tool from grayscale images. Parametrized motion primitives are adapted online to percepts of the tool and valve stem in order to turn the stem. We report in detail on our winning performance at the challenge and discuss lessons learned.
