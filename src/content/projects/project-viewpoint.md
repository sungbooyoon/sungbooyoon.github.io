---
title: 'Viewpoint Control for Teleoperation in Construction'
description: We studied how operators should control the camera when they weld with a remote robot, and trained a model to predict when they want to switch views.
publishDate: 'Dec 31 2025'
updatedDate: 'Dec 30 2026'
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

> **TL;DR** We studied how operators should control the camera when they weld with a remote robot, and trained a model to predict when they want to switch views.

![Virtual robot arms on a mobile lift, an operator with a VR headset and controller, and the operator's view of the weld](../../assets/images/project-viewpoint1.jpg)

When a robot welds high above the ground and its operator stays somewhere safe, the operator sees the work only through a camera. If the camera moves together with the robot arm, hand and eye stay coordinated, but the surroundings are hard to see. If the camera moves separately, the operator can look around but has one more thing to control. We compared five ways of controlling the camera in a virtual reality simulation with experienced welders and university students. Moving the camera with the head had the shortest median time and was the most preferred. When something blocked the view, it helped to let operators switch between the two kinds of view themselves.

Switching manually is still one more thing for the operator to do, while automatic switching can happen at the wrong moment. We therefore trained a model on recordings of people switching views, so that it learns when they want to switch. On recorded data, it matched people's timing better than a standard method for learning from demonstrations. All of this work was done in simulation, and the model has not yet been tested live on a real robot.

![Infographic: among five ways to control the camera, moving it with the head had the shortest median time, 5.8 minutes, and 14 of 20 participants gave it the top score. The model matched people’s view switches with an F1 score of 0.63](../../assets/images/project-viewpoint-infographic.png)

Credits: Department of Architecture and Architectural Engineering, Seoul National University. Sungboo Yoon (principal investigator), Changbum R. Ahn and Moonseo Park (supervision), and Seungmin Shin. Funded by the National Research Foundation of Korea (NRF) and Seoul National University.

![Pipeline for learning viewpoint control, from data collection to training and prediction](../../assets/images/project-viewpoint2.jpg)

![Two virtual robot arms welding a steel beam in a simulated building](../../assets/images/hero3.jpg)
![Boom lift carrying the robot in the simulated steel building](../../assets/images/project-viewpoint-site.jpg)
![Hand holding the VR controller used to operate the robot](../../assets/images/project-viewpoint-controller.jpg)
![Laptop showing the robot's view of the simulated building while a participant holds two VR controllers](../../assets/images/project-viewpoint-simulation.jpg)
