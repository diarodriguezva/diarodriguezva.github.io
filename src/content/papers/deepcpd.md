---
title: Category-level 3D Non-Rigid Registration from Single-View RGB Images
authors:
  - D. Rodriguez
  - F. Huber
  - S. Behnke
venue: IEEE/RSJ International Conference on Intelligent Robots and Systems (IROS)
venueShort: IROS 2020
year: 2020
type: conference
pdf: https://www.ais.uni-bonn.de/papers/IROS_2020_Rodriguez.pdf
doi: 10.1109/iros45743.2020.9340878
image: /papers/deepcpd/deepcpd.jpg
teaser: /papers/deepcpd/teaser.jpg
talk:
  file: /papers/deepcpd/talk.mp4
video:
  youtube: vP2FqmtWHgk
bibtex: |-
  @inproceedings{Rodriguez2020,
    Author     = {Rodriguez, Diego and Huber, Florian and Behnke, Sven},
    Title      = {Category-level {3D} Non-Rigid Registration from Single-View {RGB} Images},
    booktitle  = {IEEE/RSJ International Conference on Intelligent Robots and Systems (IROS)},
    Year       = {2020},
    doi = {10.1109/iros45743.2020.9340878}
  }
---

In this paper, we propose a novel approach to solve the 3D non-rigid registration problem from RGB images using Convolutional Neural Networks (CNNs). The goal is to find a deformation field (typically used for transferring knowledge between instances, e.g., grasping skills) that warps a given 3D canonical model into a novel instance observed by a single-view RGB image. This is done by training a CNN that infers a deformation field for the visible parts of the canonical model and by employing a shape (latent) space for inferring the deformations of the occluded parts. As result of the registration, the observed model is reconstructed. Because our method does not need depth information, it can register objects that are typically hard to perceive with RGB-D sensors such as transparent and shiny surfaces. Even without depth data, our approach outperforms the Coherent Point Drift (CPD) registration method for the evaluated object categories.
