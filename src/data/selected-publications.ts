import laserDex from '../assets/images/publication-laserdex.jpg';
import viewpointComparison from '../assets/images/publication-viewpoint-comparison.jpg';
import viewpointLearning from '../assets/images/publication-viewpoint-learning.jpg';

const selectedPublications = [
    {
        title: 'Learning viewpoint control from human-initiated transitions for teleoperation in construction',
        venue: 'Advanced Engineering Informatics',
        year: 2025,
        doi: 'https://doi.org/10.1016/j.aei.2025.103665',
        image: viewpointLearning,
        imageAlt: 'Data collection and training phases of the viewpoint transition model'
    },
    {
        title: 'Comparing dynamic viewpoint control techniques for teleoperated robotic welding in construction',
        venue: 'Automation in Construction',
        year: 2025,
        doi: 'https://doi.org/10.1016/j.autcon.2025.106053',
        image: viewpointComparison,
        imageAlt: 'Virtual mobile lift carrying tool-mounted and camera-mounted robot arms'
    },
    {
        title: 'LaserDex: Improvising spatial tasks using deictic gestures and laser pointing for human-robot collaboration in construction',
        venue: 'Journal of Computing in Civil Engineering',
        year: 2024,
        doi: 'https://doi.org/10.1061/JCCEE5.CPENG-5715',
        image: laserDex,
        imageAlt: 'Worker pointing to guide a robot arm toward a ceiling panel',
        badges: ["Editor's Choice"] as const
    }
];

export default selectedPublications;
