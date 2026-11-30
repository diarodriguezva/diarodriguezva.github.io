---
title: 'DeepWalk: Omnidirectional Bipedal Gait by Deep Reinforcement Learning'
authors:
  - D. Rodriguez
  - S. Behnke
venue: IEEE International Conference on Robotics and Automation (ICRA)
venueShort: ICRA 2021
year: 2021
type: conference
pdf: https://www.ais.uni-bonn.de/papers/ICRA_2021_Rodriguez.pdf
doi: 10.1109/icra48506.2021.9561717
image: /papers/deepwalk/deepwalk.jpg
teaser: /papers/deepwalk/teaser.jpg
talk:
  file: /papers/deepwalk/talk.mp4
video:
  youtube: Qhb48SapCnU
featured: true
bibtex: |-
  @inproceedings{Rodriguez2021b,
    Author     = {Rodriguez, Diego and Behnke, Sven},
    Title      = {DeepWalk: Omnidirectional Bipedal Gait by Deep Reinforcement Learning},
    booktitle  = {IEEE International Conference on Robotics and Automation (ICRA)},
    Year       = {2021},
    doi = {10.1109/icra48506.2021.9561717}
  }
---

Bipedal walking is one of the most difficult but exciting challenges in robotics. The difficulties arise from the complexity of high-dimensional dynamics, sensing and actuation limitations combined with real-time and computational constraints. Deep Reinforcement Learning (DRL) holds the promise to address these issues by fully exploiting the robot dynamics with minimal craftsmanship. In this paper, we propose a novel DRL approach that enables an agent to learn omnidirectional locomotion for humanoid (bipedal) robots. Notably, the locomotion behaviors are accomplished by a single control policy (a single neural network). We achieve this by introducing a new curriculum learning method that gradually increases the task difficulty by scheduling target velocities. In addition, our method does not require reference motions which facilities its application to robots with different kinematics, and reduces the overall complexity. Finally, different strategies for sim-to-real transfer are presented which allows us to transfer the learned policy to a real humanoid robot.
