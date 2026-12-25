---
title: 'Viewpoint Control for Teleoperation in Construction'
description: We studied how people should control the camera when they operate a construction robot remotely, and trained a model to predict when they want to switch views.
publishDate: 'Dec 31 2025'
updatedDate: 'Dec 25 2026'
status: Completed
period: '2024–2026'
role: Principal Investigator
cover:
  src: '../../assets/images/hero3.jpg'
  alt: Two virtual robot arms welding a steel beam in a simulated building
tags:
  - Teleoperation
  - Construction robotics
  - Extended reality
isFeatured: true
sources:
  - title: Evaluating Viewpoint Control Techniques in Virtual Reality
    url: https://snu.elsevierpure.com/en/publications/evaluating-viewpoint-control-techniques-in-virtual-reality-interf
  - title: Comparing Dynamic Viewpoint Control Techniques
    url: https://doi.org/10.1016/j.autcon.2025.106053
  - title: Learning Viewpoint Control from Human-Initiated Transitions
    url: https://doi.org/10.1016/j.aei.2025.103665
seo:
  image:
    src: '../../assets/images/hero3.jpg'
    alt: Two virtual robot arms welding a steel beam in a simulated building
---

> **TL;DR** We studied how people should control the camera when they operate a construction robot remotely, and trained a model to predict when they want to switch views.

![Virtual robot arms on a mobile lift, an operator with a VR headset and controller, and the operator's view of the weld](../../assets/images/project-viewpoint1.jpg)

People who operate a robot remotely depend on its camera to see the work. When the camera moves with the robot arm (a coupled view), it is easier to coordinate hand and eye, but the operator sees less of the surroundings. When the camera moves separately (a decoupled view), the operator can look around but has one more thing to control.

We compared five ways of controlling the view in a virtual reality simulation of welding at height, where one robot arm held the welding tool and another held the camera. Ten experienced welders and ten university students took part. Moving the camera with the head gave the best task efficiency and was the most preferred. It cut the time spent exploring the workspace by more than 53% compared with the coupled view. When something blocked the view, switching manually between the two views reduced physical demand and improved the welds compared with the decoupled view alone.

Manual switching still leaves the operator with an extra step, and automatic switching based on fixed rules can happen at the wrong moment. We therefore trained a model to learn the timing from recordings of 10 participants, giving extra weight to the moments around each switch. In tests on recorded data, its F1 score, which penalizes both missed and false switches, was 11% higher than that of standard behavioral cloning, a common way to train a model to imitate people.

![Pipeline for learning viewpoint control, from data collection to training and prediction](../../assets/images/project-viewpoint2.jpg)

![Two virtual robot arms welding a steel beam in a simulated building](../../assets/images/hero3.jpg)

Credits: Sungboo Yoon, Seungmin Shin, Sang Hyun Lee, Moonseo Park, and Changbum R. Ahn. Funded by the National Research Foundation of Korea (NRF).
