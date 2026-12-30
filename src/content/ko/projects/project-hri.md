---
title: '건설 협동 작업을 위한 인간-로봇 인터랙티브 커뮤니케이션 시스템 디자인 및 개발'
description: 건설 작업자가 손으로 가리키고 레이저 포인터로 그리고 말로 지시해서 로봇에게 작업할 곳을 알려 주는 인터페이스를 만들었습니다.
role: 제안서 작성 총괄
coverAlt: 리프트 위에 놓인 로봇 팔 앞에서 천장을 가리키는 안전모 쓴 작업자
sources:
  - title: 건설기술연구실 과제 소개
    url: https://cem.snu.ac.kr/research/multimodal-interface-human-robot-collaboration-construction/
  - title: Challenges in Deictic Gesture-Based Spatial Referencing
    url: https://doi.org/10.22260/ISARC2021/0067
  - title: Effects of Spatial Characteristics on Human–Robot Communication
    url: https://doi.org/10.1061/JCEMD4.COENG-12997
  - title: A Deictic Gesture-Based Human–Robot Interface
    url: https://doi.org/10.1061/9780784485224.054
  - title: Understanding Laser Pointer-Guided Spatial Instruction
    url: https://doi.org/10.1061/9780784486115.027
  - title: 건설 현장의 효과적인 인간-로봇 커뮤니케이션을 위한 작업 형태 지시 해석
    url: https://doi.org/10.55785/JCAR.3.3.6
  - title: LaserDex
    url: https://ascelibrary.org/doi/10.1061/JCCEE5.CPENG-5715
---

> **요약** 건설 작업자가 손으로 가리키고 레이저 포인터로 그리고 말로 지시해서 로봇에게 작업할 곳을 알려 주는 인터페이스를 만들었습니다.

![천장 패널을 손으로 가리켜 로봇 팔을 보낸 뒤 레이저 포인터로 정확한 위치를 표시하는 작업자](../../../assets/images/project-hri.jpg)

건설 현장에서는 할 일이 그때그때 바뀌는 경우가 많은데, 지금의 건설 로봇은 작업자가 그 자리에서 내리는 지시를 잘 알아듣지 못합니다. 손에 쥐고 쓰는 조종기는 사용법을 따로 익혀야 하고, 로봇의 움직임도 하나하나 직접 조종해야 합니다. 손으로 가리키는 방법은 자연스럽지만, 사람은 멀리 있는 곳을 그리 정확하게 가리키지 못합니다. 실험해 보니 로봇도 거리가 멀수록 손짓을 제대로 알아보지 못했습니다.

그래서 손짓과 레이저 포인터, 음성 명령을 함께 쓰는 인터페이스 LaserDex를 개발했습니다. 작업자는 먼저 손으로 가리켜 로봇을 작업할 곳 근처로 보낸 다음, 레이저로 작업할 부분의 윤곽을 정확히 그립니다. 석고보드에 뚫을 개구부의 테두리를 그리는 식입니다. 로봇은 레이저 점을 따라가면서 선을 매끄럽게 다듬고, 그 선에 맞는 반듯한 도형을 찾습니다. 로봇 팔로 사용자 실험을 해 보니, 참가자들은 조종기를 쓸 때보다 LaserDex를 쓸 때 개구부의 윤곽을 더 빠르고 정확하게 지정했습니다. 원, 선, 사각형처럼 작업자가 현장에서 그리는 간단한 표시를 로봇이 알아보게 하는 방법도 연구했습니다.

![인포그래픽: 작업자가 손으로 가리켜 로봇을 보낸 뒤 레이저로 윤곽을 그립니다. 참가자 11명의 실험에서 손에 쥐는 조종기를 쓸 때보다 목표와의 평균 일치율은 51%에서 83%로 높아지고 평균 시간은 105초에서 42초로 줄었습니다](../../../assets/images/project-hri-infographic-ko.png)

연구진: 서울대학교 건축학과. 윤성부(제1저자), 안창범(연구책임자), 박문서, 박진식, 이채은(레이저 표시 연구 제1저자). 서울대학교 신임교수 연구정착금과 건설환경종합연구소(ICEE)의 지원을 받았습니다.

공동 연구: 김예슬(Texas A&M University).

![리프트 위에 놓인 로봇 팔 앞에서 천장을 가리키는 안전모 쓴 작업자](../../../assets/images/hero1.jpg)
![로봇 팔 끝에 달린 절단 공구와 카메라](../../../assets/images/project-hri-tool.jpg)
