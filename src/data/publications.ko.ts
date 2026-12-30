/**
 * Papers published with a Korean title, by the id of their entry on the publications page (its title in lower case with hyphens).
 * All others keep their English title.
 */
const publicationsKo: Record<string, { title: string; authors: string; venue: string; awardName?: string }> = {
    'interpreting-spatial-instructions-for-effective-human-robot-communication-in-construction-environments': {
        title: '건설 현장의 효과적인 인간-로봇 커뮤니케이션을 위한 작업 형태 지시 해석',
        authors: '이채은, 윤성부, 박문서, 안창범',
        venue: 'Journal of Construction Automation and Robotics, 3(3), 6–13.'
    },
    'analysis-of-factors-affecting-the-acceptance-of-smart-personal-protective-equipment-smart-ppe-by-construction-workers-based-on-the-technology-acceptance-model-tam-framework':
        {
            title: '기술 수용 모델(TAM) 프레임워크 기반 건설 작업자의 스마트 개인보호구(Smart-PPE) 수용에 대한 영향 요인 분석',
            authors: '강동우, 윤성부, 박문서, 안창범',
            venue: '한국건설안전학회 논문집, 7(1), 19–24.'
        },
    'imitation-learning-framework-for-construction-tasks-using-constraint-learning': {
        title: '제약 학습을 이용한 건설 작업 모방학습 프레임워크 제안',
        authors: '신승민, 윤성부, 안창범, 박문서',
        venue: '한국건설관리학회 2024 정기학술발표대회 논문집.',
        awardName: '우수논문상'
    },
    'personal-protection-equipment-ppe-detection-with-learning-based-mobile-robot-navigation': {
        title: '심층강화학습 기반 경로계획을 통한 순찰로봇의 작업자 개인보호장비(PPE) 인식',
        authors: '박진식, 윤성부, 박문서, 안창범',
        venue: '2024년 대한건축학회 춘계학술발표대회논문집.'
    },
    'a-utilizing-technology-acceptance-models-for-performance-evaluation-of-smart-safety-equipment': {
        title: '스마트 안전 장비 성능 평가를 위한 기술 수용 모델 활용',
        authors: '강동우, 윤성부, 안창범, 박문서',
        venue: '한국건설관리학회 2023 정기학술발표대회 논문집.'
    },
    'workspace-aware-3d-mapping-framework-for-social-navigation-in-construction-sites': {
        title: '건설 현장에서의 소셜 내비게이션을 위한 작업 영역 인지 기반 3D 매핑 프레임워크',
        authors: '박진식, 윤성부, 박문서, 안창범',
        venue: '2022년 대한건축학회 추계학술발표대회논문집.',
        awardName: '우수발표논문상'
    },
    'intelligent-robots-in-construction': {
        title: '지능형 로봇 기술',
        authors: '안창범, 윤성부',
        venue: '건축, 66(10), 40–43. 초청 기고(비심사).'
    },
    'multi-objective-optimization-model-for-tower-crane-layout-planning-in-modular-construction': {
        title: '모듈러 건축의 타워크레인 배치계획 수립을 위한 다중 최적화 모델 개발',
        authors: '윤성부, 박문서, 정민혁, 현호상, 안수호',
        venue: '한국건설관리학회 논문집, 22(1), 36–46.'
    }
};

export default publicationsKo;
