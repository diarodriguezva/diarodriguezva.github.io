---
title: Mapless Humanoid Navigation Using Learned Latent Dynamics
authors:
  - D. Rodriguez
  - A. Brandenburger
  - S. Behnke
venue: IEEE/RSJ International Conference on Intelligent Robots and Systems (IROS)
venueShort: IROS 2021
year: 2021
type: conference
pdf: /papers/mapless-navigation/paper.pdf
doi: 10.1109/iros51168.2021.9636593
image: /papers/mapless-navigation/nimbro_dreamer.jpg
teaser: /papers/mapless-navigation/teaser.jpg
video:
  file: /papers/mapless-navigation/video.mp4
featured: true
bibtex: |-
  @inproceedings{Rodriguez2021a,
    Author     = {Rodriguez, Diego and Brandenburger, Andre and Behnke, Sven},
    Title      = {Mapless Humanoid Navigation Using Learned Latent Dynamics},
    booktitle  = {IEEE/RSJ International Conference on Intelligent Robots and Systems (IROS)},
    Year       = {2021},
    doi = {10.1109/iros51168.2021.9636593}
  }
---

In this paper, we propose a novel Deep Reinforcement Learning approach to address the mapless navigation problem, in which the locomotion actions of a humanoid robot are taken online based on the knowledge encoded in learned models. Planning happens by generating open-loop trajectories in a learned latent space that captures the dynamics of the environment. Our planner considers visual (RGB images) and non-visual observations (e.g., attitude estimations). This confers the agent upon awareness not only of the scenario, but also of its own state. In addition, we incorporate a termination likelihood predictor model as an auxiliary loss function of the control policy, which enables the agent to anticipate terminal states of success and failure. In this manner, the sample efficiency of the approach for episodic tasks is increased. Our model is evaluated on the NimbRo-OP2X humanoid robot that navigates in scenes avoiding collisions efficiently in simulation and with the real hardware.
