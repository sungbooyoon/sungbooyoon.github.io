import laserDex from '../assets/images/publication-laserdex.jpg';
import viewpointComparison from '../assets/images/publication-viewpoint-comparison.jpg';
import viewpointLearning from '../assets/images/publication-viewpoint-learning.jpg';

const selectedPublications = [
    {
        title: 'Learning Viewpoint Control from Human-Initiated Transitions for Teleoperation in Construction',
        venue: 'Advanced Engineering Informatics',
        year: 2025,
        doi: 'https://doi.org/10.1016/j.aei.2025.103665',
        image: viewpointLearning,
        imageAlt: 'Data collection and training phases of the viewpoint transition model',
        imageAltKo: '시점 전환 모델의 데이터 수집 단계와 학습 단계를 나타낸 그림'
    },
    {
        title: 'Comparing Dynamic Viewpoint Control Techniques for Teleoperated Robotic Welding in Construction',
        venue: 'Automation in Construction',
        year: 2025,
        doi: 'https://doi.org/10.1016/j.autcon.2025.106053',
        image: viewpointComparison,
        imageAlt: 'Virtual mobile lift carrying tool-mounted and camera-mounted robot arms',
        imageAltKo: '용접 공구를 든 로봇 팔과 카메라를 든 로봇 팔을 실은 가상 고소작업대'
    },
    {
        title: 'LaserDex: Improvising Spatial Tasks Using Deictic Gestures and Laser Pointing for Human-Robot Collaboration in Construction',
        venue: 'Journal of Computing in Civil Engineering',
        year: 2024,
        doi: 'https://doi.org/10.1061/JCCEE5.CPENG-5715',
        image: laserDex,
        imageAlt: 'Worker pointing to guide a robot arm toward a ceiling panel',
        imageAltKo: '천장 패널을 손으로 가리켜 로봇 팔에 위치를 알려 주는 작업자',
        badges: ["Editor's Choice"] as const
    }
];

export default selectedPublications;
