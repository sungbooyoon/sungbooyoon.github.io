import hero0 from '../assets/images/hero0.png';
import hero1 from '../assets/images/hero1.jpg';
import hero2 from '../assets/images/hero2.jpeg';
import hero3 from '../assets/images/hero3.jpg';
import type { SiteConfig } from '../types';
import siteConfig from './site-config';

const cv = siteConfig.headerNavLinks?.find(({ text }) => text === 'CV')?.href ?? '';

/** Korean text for site-config.ts. Links to pages of this site are written as in the English file. */
const siteConfigKo: SiteConfig = {
    ...siteConfig,
    title: '윤성부 (Sungboo Yoon)',
    subtitle: '서울대학교 건축학과 박사과정',
    description: '윤성부는 서울대학교 건축학과 박사과정생으로 건설 로봇, 인간-로봇 상호작용, 로봇 학습을 연구합니다.',
    image: {
        src: hero0,
        alt: '석고보드 이음매에 조인트 퍼티를 바르도록 손으로 이끄는 로봇 팔'
    },
    headerNavLinks: [
        { text: '홈', href: '/' },
        { text: '소개', href: '/about' },
        { text: '논문', href: '/publications' },
        { text: '프로젝트', href: '/projects' },
        { text: 'CV', href: cv }
    ],
    footerNavLinks: [
        { text: '소개', href: '/about' },
        { text: '연락처', href: '/contact' }
    ],
    hero: {
        text: `안녕하세요. 서울대학교 [건축학과](https://architecture.snu.ac.kr/) 박사과정 5년 차 윤성부입니다. [안창범](https://scholar.google.com/citations?user=PJfny7sAAAAJ&hl=en&oi=ao) 교수님의 지도를 받으며 [건설기술연구실](https://cem.snu.ac.kr/)에서 건설 로봇, 인간-로봇 상호작용, 로봇 학습을 연구하고 있습니다. 지금까지 Automation in Construction, Advanced Engineering Informatics, Journal of Construction Engineering and Management, Journal of Computing in Civil Engineering 등 건설 분야의 주요 국제 학술지와 학술대회에 논문을 10편 넘게 발표했습니다.

학사와 석사 학위도 서울대학교 건축학과에서 건축공학 전공으로 받았습니다. 그때는 [박문서](https://scholar.google.com/citations?user=lkrSqmIAAAAJ&hl=en) 교수님의 지도로 모듈러 건축과 인간-로봇 상호작용을 연구했습니다.

2024년부터 2026년까지는 한국연구재단 박사과정생연구장려금지원사업의 지원을 받았습니다.

지금은 국토교통부와 산업통상부가 함께 지원하는 과제에서 학생 간사를 맡고 있습니다. 건설 현장의 고소작업을 위한 다목적 로봇 플랫폼과 XR 기반 인간-로봇 협업 시스템을 개발하는 과제입니다. 자세한 내용은 [프로젝트 페이지](/ko/projects/project-work-at-height/)에서 볼 수 있습니다.`,
        images: [
            {
                src: hero0,
                alt: '조인트 퍼티를 바른 석고보드 이음매를 따라 로봇 팔을 손으로 이끄는 연구자',
                caption: '시범을 보여 로봇에게 퍼티 작업 가르치기',
                href: '/publications/#multi-skill-robot-learning-from-long-horizon-expert-demonstrations-a-case-study-of-joint-putty-application'
            },
            {
                src: hero1,
                alt: '리프트 위에 놓인 로봇 팔 앞에서 천장을 가리키는 안전모 쓴 작업자',
                caption: '손으로 가리켜 건설 로봇에게 지시하기',
                href: '/projects/project-hri/'
            },
            {
                src: hero2,
                alt: '실험실에서 커다란 벽 패널을 마주한 이동식 로봇 팔',
                caption: '벽체 작업용 이동식 로봇 플랫폼'
            },
            {
                src: hero3,
                alt: '가상 건물에서 철골 보를 용접하는 로봇 팔 두 대',
                caption: '로봇 용접 가상현실 시뮬레이션',
                href: '/projects/project-viewpoint/'
            }
        ],
        actions: [
            { text: '자세한 소개', href: '/about' },
            { text: 'CV', href: cv },
            { text: 'Google Scholar', href: 'https://scholar.google.com/citations?user=QFeaFbwAAAAJ' }
        ]
    }
};

export default siteConfigKo;
