---
title: 'Multimodal Interface for Human-Robot Collaboration in Construction'
description: We built an interface that lets construction workers show a robot where to work by pointing, drawing with a laser pointer, and speaking.
publishDate: 'Dec 31 2024'
updatedDate: 'Dec 30 2026'
status: Completed
period: '2021–2023'
role: Lead Proposal Writer
cover:
  src: '../../assets/images/hero1.jpg'
  alt: Worker in a hard hat pointing at the ceiling in front of a robot arm on a lift table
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
    alt: Worker in a hard hat pointing at the ceiling in front of a robot arm on a lift table
---

> **TL;DR** We built an interface that lets construction workers show a robot where to work by pointing, drawing with a laser pointer, and speaking.

![Worker pointing to guide a robot arm toward a ceiling panel, then marking the exact spot with a laser pointer](../../assets/images/project-hri.jpg)

Work on a construction site often changes on the spot, but today's construction robots have trouble understanding instructions that workers give in the moment. Handheld controllers take training and make the operator steer every movement. Pointing by hand comes naturally, but people are not very accurate when they point at something far away, and our experiments showed that robots also read pointing gestures less reliably as the distance grows.

To address this, we developed LaserDex, an interface that combines pointing, a laser pointer, and voice commands. The worker first points to send the robot to the right area, then uses the laser to draw the exact outline of the task, such as an opening to be cut in drywall. The robot tracks the laser dot, smooths the line, and fits a clean shape to it. In a user study with a robot arm, participants outlined openings faster and more accurately with LaserDex than with a handheld controller. We also studied how a robot can recognize the simple marks that workers draw on site, such as circles, lines, and rectangles.

![Infographic: a worker points to send the robot, then draws the outline with a laser. With 11 participants, mean overlap with the target rose from 51% to 83% and mean time fell from 105 to 42 seconds, compared with a handheld controller](../../assets/images/project-hri-infographic.png)

Credits: Department of Architecture and Architectural Engineering, Seoul National University. Sungboo Yoon (first author), Changbum R. Ahn (principal investigator), Moonseo Park, Jinsik Park, and Chaeeun Lee (first author of the laser-drawing studies). Funded by the New Faculty Startup Fund and the Institute of Construction and Environmental Engineering (ICEE) at Seoul National University.

In collaboration with: YeSeul Kim (Texas A&M University).

![Worker in a hard hat pointing at the ceiling in front of a robot arm on a lift table](../../assets/images/hero1.jpg)
![Cutting tool and camera mounted on the end of the robot arm](../../assets/images/project-hri-tool.jpg)
