---
title: Category-level Part-based 3D Object Non-rigid Registration
authors:
  - D. Rodriguez
  - F. Huber
  - S. Behnke
venue: International Conference on Computer Vision Theory and Applications (VISAPP)
venueShort: VISAPP 2022
year: 2022
type: conference
award: Best Poster Award
pdf: https://www.ais.uni-bonn.de/papers/VISAPP_2022_Rodriguez.pdf
doi: 10.5220/0010761800003124
image: /papers/part-based-registration/figure.jpg
teaser: /papers/part-based-registration/teaser.jpg
bibtex: |-
  @inproceedings{Rodriguez2022,
    Author     = {Rodriguez, Diego and Huber, Florian and Behnke, Sven},
    Title      = {Category-level Part-based 3D Object Non-rigid Registration},
    booktitle  = {International Conference on Computer Vision Theory and Applications (VISAPP)},
    Year       = {2022},
    doi = {10.5220/0010761800003124}
  }
---

In this paper, we propose a novel approach for registering objects in a non-rigid manner based on decomposed parts of an object category. By performing part-based registration, the deforming points match better local geometric structures of the observed instance. Moreover, the knowledge acquired of an object part can be transferred to different object categories that share the same decomposed part. This is possible because the registration is based on a learned latent space that encodes typical geometrical variations of each part independently. We evaluate our approach extensively on different object categories and demonstrate its robustness against outliers, noise and misalignments of the object pose.
