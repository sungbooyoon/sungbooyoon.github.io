import type { NewsItem } from '../types';

// Newest first. To add news, put one new line at the top; the home page shows the first 5 items.
// Links: write [link text](https://...) inside the text.
// prettier-ignore
const news: NewsItem[] = [
    { date: '2026.12', text: 'Successfully defended my Ph.D. dissertation at Seoul National University.' },
    { date: '2026.08', text: 'Gave a lecture on AI in Construction Management in the Advanced Construction Management Certificate Program for the Monterrey Tech Study Abroad Program and TAMU Construction Industry Advisory Council (College Station, TX).' },
    { date: '2026.07', text: 'Presented a Late Breaking Results poster, “[Hierarchical Multi-Skill Planning Framework for Robotic Puttying](https://ras.papercept.net/conferences/scripts/abstract.pl?ConfID=553&Number=215),” at UR 2026 (Osaka, Japan).' },
    { date: '2026.06', text: 'Received the [Best Paper Award](https://www.newswire.co.kr/newsRead.php?no=1037318) at i3CE 2026, 1st Place in Research in Robotics, Sensing, and Human-Centered Computing.' },
    { date: '2026.02', text: 'Gave a talk and presented a poster, “Achieving Human-Level Perception and Skills for Construction Robots,” at [SNU Robotics Day 2026](https://www.snu.ac.kr/snunow/events?md=v&bbsidx=165299).' }
];

export default news;
