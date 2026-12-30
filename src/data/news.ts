import type { NewsItem } from '../types';

// Newest first. To add news, put one new line at the top; the home page shows the first 5 items.
// Links: write [link text](https://...) inside the text.
// textKo is the text on the Korean home page. Without it, that page shows the English text.
// prettier-ignore
const news: NewsItem[] = [
    { date: '2026.12', text: 'Successfully defended my Ph.D. dissertation at Seoul National University.', textKo: '서울대학교에서 박사학위 논문 심사를 통과했습니다.' },
    { date: '2026.08', text: 'Gave a lecture on AI in Construction Management in the Advanced Construction Management Certificate Program for the Monterrey Tech Study Abroad Program and TAMU Construction Industry Advisory Council (College Station, TX).', textKo: '미국 텍사스주 칼리지스테이션에서 열린 Advanced Construction Management Certificate Program(Monterrey Tech Study Abroad Program, TAMU Construction Industry Advisory Council 대상)에서 건설관리와 AI를 주제로 강의했습니다.' },
    { date: '2026.07', text: 'Presented a Late Breaking Results poster, “[Hierarchical Multi-Skill Planning Framework for Robotic Puttying](https://ras.papercept.net/conferences/scripts/abstract.pl?ConfID=553&Number=215),” at UR 2026 (Osaka, Japan).', textKo: '일본 오사카에서 열린 UR 2026에서 Late Breaking Results 포스터 “[Hierarchical Multi-Skill Planning Framework for Robotic Puttying](https://ras.papercept.net/conferences/scripts/abstract.pl?ConfID=553&Number=215)”을 발표했습니다.' },
    { date: '2026.06', text: 'Received the [Best Paper Award](https://www.newswire.co.kr/newsRead.php?no=1037318) at i3CE 2026, 1st Place in Research in Robotics, Sensing, and Human-Centered Computing.', textKo: 'i3CE 2026에서 [Best Paper Award](https://www.newswire.co.kr/newsRead.php?no=1037318)를 받았습니다. Research in Robotics, Sensing, and Human-Centered Computing 부문 1위입니다.' },
    { date: '2026.02', text: 'Gave a talk and presented a poster, “Achieving Human-Level Perception and Skills for Construction Robots,” at [SNU Robotics Day 2026](https://www.snu.ac.kr/snunow/events?md=v&bbsidx=165299).', textKo: '[제2회 서울대학교 로보틱스 데이](https://www.snu.ac.kr/snunow/events?md=v&bbsidx=165299)에서 “Achieving Human-Level Perception and Skills for Construction Robots”를 주제로 강연하고 포스터를 발표했습니다.' }
];

export default news;
