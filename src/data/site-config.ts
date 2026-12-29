import avatar from '../assets/images/avatar.png';
import hero0 from '../assets/images/hero0.png';
import hero1 from '../assets/images/hero1.jpg';
import hero2 from '../assets/images/hero2.jpeg';
import hero3 from '../assets/images/hero3.jpg';
import type { SiteConfig } from '../types';

const siteConfig: SiteConfig = {
    website: 'https://sungbooyoon.github.io',
    avatar: {
        src: avatar,
        alt: 'Sungboo'
    },
    title: 'Sungboo Yoon (윤성부)',
    subtitle: 'Ph.D. Candidate @ Seoul National University',
    email: 'yoonsb24@snu.ac.kr',
    description:
        'Sungboo Yoon is a Ph.D. candidate at Seoul National University working on construction robotics, human-robot interaction, and robot learning.',
    image: {
        src: hero0,
        alt: 'Robot arm being guided to apply joint putty to a drywall seam'
    },
    headerNavLinks: [
        {
            text: 'Home',
            href: '/'
        },
        {
            text: 'About',
            href: '/about'
        },
        {
            text: 'Publications',
            href: '/publications'
        },
        {
            text: 'Projects',
            href: '/projects'
        },
        {
            text: 'CV',
            href: 'https://docs.google.com/document/d/1Tnd3iKZz4WaJ9mfMOJuBAnpDzHikDSTn2WGahqZOZII/edit?usp=sharing'
        }
    ],
    footerNavLinks: [
        {
            text: 'About',
            href: '/about'
        },
        {
            text: 'Contact',
            href: '/contact'
        }
    ],
    socialLinks: [
        {
            text: 'Google Scholar',
            href: 'https://scholar.google.com/citations?user=QFeaFbwAAAAJ'
        },
        {
            text: 'GitHub',
            href: 'https://github.com/sungbooyoon'
        },
        {
            text: 'YouTube',
            href: 'https://www.youtube.com/@sungboo_yoon'
        },
        {
            text: 'LinkedIn',
            href: 'https://www.linkedin.com/in/sungboo-yoon-303662204/'
        },
        {
            text: 'ORCID',
            href: 'https://orcid.org/0000-0003-4997-5792'
        }
    ],
    hero: {
        title: '',
        text: `Hello! I am a fifth-year Ph.D. candidate in the [Department of Architecture and Architectural Engineering](https://architecture.snu.ac.kr/) at [Seoul National University](https://en.snu.ac.kr/). I am fortunate to be advised by Professor [Changbum R. Ahn](https://scholar.google.com/citations?user=PJfny7sAAAAJ&hl=en&oi=ao), and I am a member of the [Construction Engineering & Management Lab](https://cem.snu.ac.kr/). My research interests include construction robotics, human-robot interaction, and robot learning. I have published more than 10 papers in major international journals and conferences in civil engineering, including Automation in Construction, Advanced Engineering Informatics, Journal of Construction Engineering and Management, and Journal of Computing in Civil Engineering.

I previously completed both my bachelor's and master's degrees in Architectural Engineering at Seoul National University, where, advised by Professor [Moonseo Park](https://scholar.google.com/citations?user=lkrSqmIAAAAJ&hl=en), I conducted research on modular construction and human-robot interaction.

From 2024 to 2026, I held a Ph.D. Fellowship from the Basic Science Research Program of the National Research Foundation of Korea (NRF).

Currently, I serve as a student coordinator of a joint project funded by the Ministry of Land, Infrastructure and Transport and the Ministry of Trade, Industry and Resources, South Korea, on developing a multipurpose robotic platform and an XR-based human-robot collaboration system for construction work at height. If you are interested, please visit [this page](/projects/project-work-at-height/) for more details!`,
        images: [
            {
                src: hero0,
                alt: 'Researcher guiding a robot arm along a drywall seam covered with joint putty',
                caption: 'Teaching a robot joint puttying by demonstration',
                href: '/publications/#multi-skill-robot-learning-from-long-horizon-expert-demonstrations-a-case-study-of-joint-putty-application'
            },
            {
                src: hero1,
                alt: 'Worker in a hard hat pointing at the ceiling in front of a robot arm on a lift table',
                caption: 'Directing a construction robot by pointing',
                href: '/projects/project-hri/'
            },
            {
                src: hero2,
                alt: 'Robot arm on a mobile base facing a large wall panel in a laboratory',
                caption: 'Mobile robot platform for wall work'
            },
            {
                src: hero3,
                alt: 'Two virtual robot arms welding a steel beam in a simulated building',
                caption: 'Virtual reality simulation of robotic welding',
                href: '/projects/project-viewpoint/'
            }
        ],
        actions: [
            {
                text: 'More about me',
                href: '/about'
            },
            // {
            //     text: 'Get in Touch',
            //     href: '/contact'
            // },
            {
                text: 'Curriculum Vitae',
                href: 'https://docs.google.com/document/d/1Tnd3iKZz4WaJ9mfMOJuBAnpDzHikDSTn2WGahqZOZII/edit?usp=sharing'
            },
            {
                text: 'Google Scholar',
                href: 'https://scholar.google.com/citations?user=QFeaFbwAAAAJ'
            }
        ]
    },
    subscribe: {
        enabled: false,
        title: 'Subscribe to Dante Newsletter',
        text: 'One update per week. All the latest posts directly in your inbox.',
        form: {
            action: '#'
        }
    },
    postsPerPage: 8,
    projectsPerPage: 8
};

export default siteConfig;
