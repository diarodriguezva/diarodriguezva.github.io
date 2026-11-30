---
title: Autonomous Dual-Arm Manipulation of Familiar Objects
authors:
  - D. Pavlichenko
  - D. Rodriguez
  - M. Schwarz
  - C. Lenz
  - A. S. Periyasamy
  - S. Behnke
venue: IEEE-RAS 18th International Conference on Humanoid Robots (Humanoids)
venueShort: Humanoids 2018
year: 2018
type: conference
pdf: https://www.ais.uni-bonn.de/papers/Humanoids_2018_Pavlichenko.pdf
image: /papers/dual-arm-manipulation/bimanual.jpg
teaser: /papers/dual-arm-manipulation/teaser.jpg
video:
  file: /papers/dual-arm-manipulation/video.mp4
bibtex: |-
  @inproceedings{Pavlichenko2018,
    author    = {Pavlichenko, Dmytro and Rodriguez, Diego and Schwarz, Max and Lenz, Christian and  Periyasamy, Arul Selvam and Behnke, Sven},
    booktitle = {IEEE-RAS 18th International Conference on Humanoid Robots (Humanoids)},
    title     = {Autonomous Dual-Arm Manipulation of Familiar Objects},
    year      = {2018}
  }
---

Autonomous dual-arm manipulation is a essential skill to deploy robots in unstructured scenarios, especially when it comes to manipulation of large objects. However, this task imposes several challenges, particularly in perception and planning. Objects that vary in shape and appearance have to be grasped in a very specific manner so they can be functionally used. In this paper we present an integrated approach to perform dual-arm pick-and-place tasks autonomously. Our method consists of semantic segmentation, object pose estimation, deformable registration, grasp planning and arm trajectory optimization. The entire pipeline can be executed on-board and is suitable for on-line grasping scenarios. For this, our approach makes use of accumulated knowledge expressed as convolutional neural network models and low-dimensional latent shape spaces. For manipulating objects, we propose a stochastic trajectory optimization that includes a kinematic chain closure constraint. Evaluation in simulation corroborates the feasibility and applicability of the proposed methods on a task of picking up unknown watering cans using both arms.
