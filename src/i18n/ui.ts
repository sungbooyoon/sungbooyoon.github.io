import type { PublicationBadge } from '../utils/publication-utils';
import type { Locale } from './locales';

/** Words in menus, buttons, and labels, and the text of the list pages. All other text is in src/data and src/content. */
const en = {
    // The button that leads to this language
    languageName: 'English',
    viewInLanguage: 'View in English',

    // Header, menu, and search
    skipToContent: 'Skip to content',
    primaryNavigation: 'Primary navigation',
    navigation: 'Navigation',
    openNavigation: 'Open navigation',
    aboutMe: 'About me',
    searchSite: 'Search site',
    searchPlaceholder: 'Search...',
    typeToSearch: 'Type to search',
    searchKeys: { navigate: 'Navigate', select: 'Select', close: 'Close' },
    searchGroups: { navigation: 'Navigation', projects: 'Projects', publications: 'Publications', about: 'About' },
    noMatchingPages: 'No matching pages',
    lightMode: 'Light mode',
    darkMode: 'Dark mode',
    switchToLightMode: 'Switch to light mode',
    switchToDarkMode: 'Switch to dark mode',
    email: 'Email',

    // Home
    researchHighlights: 'Research highlights',
    news: 'News',
    viewAll: 'View all',
    selectedPublications: 'Selected publications',
    viewAllPublications: 'View all publications',
    activeProjects: 'Active projects',
    viewAllProjects: 'View all projects',
    openPublication: 'Open publication',
    openDoi: 'Open DOI',

    // Projects
    projectsTitle: 'Projects',
    projectsDescription:
        'Research projects by Sungboo Yoon on construction teleoperation, human-robot collaboration, extended reality, and modular construction.',
    searchProjects: 'Search projects',
    sortProjects: 'Sort projects',
    projectCount: (count: number) => `${count} ${count === 1 ? 'project' : 'projects'}`,
    noProjects: 'No projects found',
    tryAnotherSearch: 'Try another search.',
    openProject: 'Open project',
    viewProject: 'View project',
    external: 'External',
    openExternalProject: 'Open external project',
    status: { Active: 'Active', Completed: 'Completed' },
    projectMetadata: 'Project metadata',
    lastUpdated: 'Last updated',
    projectImage: 'Project image',
    openImage: 'Open image',
    onThisPage: 'On this page',
    sources: 'Sources',
    share: 'Share',
    copied: 'Copied',
    copyUnavailable: 'Copy unavailable',
    viewNext: 'View next',
    contentPages: 'Content pages',

    // Tags
    tagsTitle: 'Tags',
    tagsDescription: "Research topics in Sungboo Yoon's projects, including construction robotics, teleoperation, and extended reality.",
    allTags: 'All tags',
    tagTitle: (tag: string) => `Tagged ${tag}`,
    tagHeading: (tag: string) => `Tagged “${tag}”`,
    tagDescription: (tag: string) => `Explore projects tagged ${tag}`,
    /** Translated names. A tag that is not listed keeps the name it has in the project. */
    tags: {} as Record<string, string>,

    // Publications
    publicationsTitle: 'Publications',
    searchPublications: 'Search publications',
    sortPublications: 'Sort publications',
    filterPublications: 'Filter publications',
    publicationFilters: { All: 'All', Journal: 'Journal', Conference: 'Conference', Preprint: 'Preprint', Awarded: 'Awarded', 'With video': 'With video' },
    noPublications: 'No publications found',
    tryAnotherFilter: 'Try another search or filter.',
    link: 'Link',
    video: 'Video',
    badges: {
        'Best Paper': 'Best Paper',
        "Editor's Choice": "Editor's Choice",
        'Invited to Special Issue': 'Invited to Special Issue'
    } as Record<PublicationBadge, string>,

    // Sorting
    newest: 'Newest',
    oldest: 'Oldest',
    titleAscending: 'A–Z',
    titleDescending: 'Z–A',
    byTitle: 'Title A–Z',

    // Page not found
    notFound: 'Page not found',
    notFoundDescription: 'This page could not be found.',
    notFoundReason: 'This page may have moved when the site was redesigned.',
    goHome: 'Go to home',

    organizations: { snu: 'Seoul National University', daewoo: 'Daewoo E&C', police: 'Korean National Police Agency' }
};

const ko: typeof en = {
    languageName: '한국어',
    viewInLanguage: '한국어로 보기',

    skipToContent: '본문으로 건너뛰기',
    primaryNavigation: '주 메뉴',
    navigation: '메뉴',
    openNavigation: '메뉴 열기',
    aboutMe: '소개',
    searchSite: '사이트 검색',
    searchPlaceholder: '검색어를 입력하세요',
    typeToSearch: '검색어를 입력하세요',
    searchKeys: { navigate: '이동', select: '선택', close: '닫기' },
    searchGroups: { navigation: '메뉴', projects: '프로젝트', publications: '논문', about: '소개' },
    noMatchingPages: '검색 결과가 없습니다',
    lightMode: '라이트 모드',
    darkMode: '다크 모드',
    switchToLightMode: '라이트 모드로 전환',
    switchToDarkMode: '다크 모드로 전환',
    email: '이메일',

    researchHighlights: '연구 하이라이트',
    news: '소식',
    viewAll: '전체 보기',
    selectedPublications: '주요 논문',
    viewAllPublications: '논문 전체 보기',
    activeProjects: '진행 중인 프로젝트',
    viewAllProjects: '프로젝트 전체 보기',
    openPublication: '논문 열기',
    openDoi: '논문 보기',

    projectsTitle: '프로젝트',
    projectsDescription: '윤성부의 연구 프로젝트입니다. 건설 로봇 원격제어, 인간-로봇 협업, 확장현실(XR), 모듈러 건축을 다룹니다.',
    searchProjects: '프로젝트 검색',
    sortProjects: '프로젝트 정렬',
    projectCount: (count) => `프로젝트 ${count}개`,
    noProjects: '검색 결과가 없습니다',
    tryAnotherSearch: '다른 검색어로 찾아보세요.',
    openProject: '프로젝트 열기',
    viewProject: '자세히 보기',
    external: '외부 링크',
    openExternalProject: '외부 페이지 열기',
    status: { Active: '진행 중', Completed: '완료' },
    projectMetadata: '프로젝트 정보',
    lastUpdated: '최종 수정',
    projectImage: '프로젝트 이미지',
    openImage: '이미지 열기',
    onThisPage: '목차',
    sources: '참고 자료',
    share: '링크 복사',
    copied: '복사됨',
    copyUnavailable: '복사할 수 없음',
    viewNext: '다른 프로젝트',
    contentPages: '페이지 이동',

    tagsTitle: '태그',
    tagsDescription: '윤성부의 연구 프로젝트를 건설 로봇, 원격제어, 확장현실(XR) 등 주제별로 모았습니다.',
    allTags: '전체 태그',
    tagTitle: (tag) => `${tag} 관련 프로젝트`,
    tagHeading: (tag) => `‘${tag}’ 관련 프로젝트`,
    tagDescription: (tag) => `윤성부의 연구 프로젝트 가운데 ‘${tag}’ 태그가 붙은 프로젝트입니다.`,
    tags: {
        'Construction robotics': '건설 로봇',
        'Construction safety': '건설 안전',
        'Extended reality': '확장현실(XR)',
        'Human-robot interface': '인간-로봇 인터페이스',
        'Modular construction': '모듈러 건축',
        'Robot learning': '로봇 학습',
        Teleoperation: '원격제어'
    },

    publicationsTitle: '논문',
    searchPublications: '논문 검색',
    sortPublications: '논문 정렬',
    filterPublications: '논문 분류',
    publicationFilters: { All: '전체', Journal: '학술지', Conference: '학술대회', Preprint: '프리프린트', Awarded: '수상·선정', 'With video': '영상' },
    noPublications: '검색 결과가 없습니다',
    tryAnotherFilter: '다른 검색어나 분류로 찾아보세요.',
    link: '링크',
    video: '영상',
    badges: { 'Best Paper': 'Best Paper', "Editor's Choice": "Editor's Choice", 'Invited to Special Issue': '특별호 초청' },

    newest: '최신순',
    oldest: '오래된순',
    titleAscending: '제목순',
    titleDescending: '제목 역순',
    byTitle: '제목순',

    notFound: '페이지를 찾을 수 없습니다',
    notFoundDescription: '페이지를 찾을 수 없습니다.',
    notFoundReason: '홈페이지를 개편하면서 주소가 바뀌었을 수 있습니다.',
    goHome: '홈으로 가기',

    organizations: { snu: '서울대학교', daewoo: '대우건설', police: '경찰청' }
};

export const ui: Record<Locale, typeof en> = { en, ko };
