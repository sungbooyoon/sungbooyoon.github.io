---
title: 'Multimodal Interface for Human-Robot Collaboration in Construction'
description: We built an interface that lets construction workers show a robot where to work by pointing, tracing with a laser pointer, and speaking.
publishDate: 'Dec 31 2024'
updatedDate: 'Dec 25 2026'
status: Completed
period: '2021–2023'
role: Lead Proposal Writer
cover:
  src: '../../assets/images/hero1.jpg'
  alt: Person in a hard hat pointing a handheld device toward a robot arm on a lift table
tags:
  - Human-robot interface
  - Construction robotics
isFeatured: true
sources:
  - title: CEM Research Project
    url: https://cem.snu.ac.kr/research/multimodal-interface-human-robot-collaboration-construction/
  - title: Challenges in Deictic Gesture-Based Spatial Referencing
    url: https://doi.org/10.22260/ISARC2021/0067
  - title: Effects of Spatial Characteristics on Human–Robot Communication
    url: https://doi.org/10.1061/JCEMD4.COENG-12997
  - title: A Deictic Gesture-Based Human–Robot Interface
    url: https://doi.org/10.1061/9780784485224.054
  - title: Understanding Laser Pointer-Guided Spatial Instruction
    url: https://doi.org/10.1061/9780784486115.027
  - title: Interpreting Spatial Instructions for Human–Robot Communication
    url: https://doi.org/10.55785/JCAR.3.3.6
  - title: LaserDex
    url: https://ascelibrary.org/doi/10.1061/JCCEE5.CPENG-5715
seo:
  image:
    src: '../../assets/images/hero1.jpg'
    alt: Person in a hard hat pointing a handheld device toward a robot arm on a lift table
---

> **TL;DR** We built an interface that lets construction workers show a robot where to work by pointing, tracing with a laser pointer, and speaking.

![Worker pointing to guide a robot arm toward a ceiling panel, then marking the exact spot with a laser pointer](../../assets/images/project-hri.jpg)

Plans often change on a construction site, so workers need a quick way to tell a robot where to go next. Handheld controllers and teach pendants, the control panels used to program robot arms, take training. Pointing is more natural, but it is imprecise. In our first study, when a person pointed at a wall or ceiling, the robot's estimate of the target was off by 0.767 m on average. Our next study found that performance dropped as the person and the robot moved farther apart.

LaserDex, the interface we developed, therefore uses pointing only for the first step. The worker points to send the robot to the general area, then traces the exact target with a laser pointer. The robot detects the laser spot, smooths the traced path, and fits a shape to it. Spoken commands start the motion and the task.

We tested LaserDex with 11 participants, who marked rectangular openings to be cut in drywall. We scored how well each marked opening overlapped the intended one, where 1 is a perfect match. LaserDex scored 0.830 and a handheld controller scored 0.514. With LaserDex, the center of the marked opening was off by 11.4 mm.

![Person pointing up at the ceiling in front of a depth camera on a small mobile robot](../../assets/images/effects-spatial-communication.jpg)

Credits: Sungboo Yoon, Yeseul Kim, Jinsik Park, Chaeeun Lee, Moonseo Park, and Changbum R. Ahn. Funded by Seoul National University.
