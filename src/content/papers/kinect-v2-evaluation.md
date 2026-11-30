---
title: 'Kinect v2 for Mobile Robot Navigation: Evaluation and Modeling'
authors:
  - P. Fankhauser
  - M. Bloesch
  - D. Rodriguez
  - R. Kaestner
  - M. Hutter
  - R. Siegwart
venue: International Conference on Advanced Robotics (ICAR)
venueShort: ICAR 2015
year: 2015
type: conference
award: Finalist, Best Student Paper Award
pdf: /papers/kinect-v2-evaluation/paper.pdf
doi: 10.1109/ICAR.2015.7251485
image: /papers/kinect-v2-evaluation/icar_2015.jpg
teaser: /papers/kinect-v2-evaluation/teaser.jpg
bibtex: |-
  @inproceedings{Bloesch2014,
    author    = {Fankhauser, Peter and Bloesch, Michael and Rodriguez, Diego and Kaestner, Ralf and Hutter, Marco and Siegwart, Roland},
    booktitle = {International Conference on Advanced Robotics (ICAR)},
    pages     = {388--394},
    title     = {Kinect v2 for Mobile Robot Navigation: Evaluation and Modeling},
    year      = {2015},
    doi = {10.1109/ICAR.2015.7251485}
  }
---

With the introduction of the Microsoft Kinect for Windows v2 (Kinect v2), an exciting new sensor is available to robotics and computer vision researchers. Similar to the original Kinect, the sensor is capable of acquiring accurate depth images at high rates. This is useful for robot navigation as dense and robust maps of the environment can be created. Opposed to the original Kinect working with the structured light technology, the Kinect v2 is based on the time-of-flight measurement principle and might also be used outdoors in sunlight. In this paper, we evaluate the application of the Kinect v2 depth sensor for mobile robot navigation. The results of calibrating the intrinsic camera parameters are presented and the minimal range of the depth sensor is examined. We analyze the data quality of the measurements for indoors and outdoors in overcast and direct sunlight situations. To this end, we introduce empirically derived noise models for the Kinect v2 sensor in both axial and lateral directions. The noise models take the measurement distance, the angle of the observed surface, and the sunlight incidence angle into account. These models can be used in post-processing to filter the Kinect v2 depth images for a variety of applications.
