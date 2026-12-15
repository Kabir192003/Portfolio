import React from 'react';
import CaseStudyTemplate from '../components/CaseStudyTemplate';
import { projectsData } from '../data/projectsData';

const TrekMateLogo = () => (
    <svg width="52" height="52" viewBox="0 0 64 64" aria-hidden="true">
        <path d="M32 10 L50 46 L41 46 L32 28 L23 46 L14 46 Z" fill="#1B3A2A" />
        <path d="M32 24 L38 36 L34 36 L32 32 L30 36 L26 36 Z" fill="#D9541E" />
    </svg>
);

const Project1 = () => (
    <CaseStudyTemplate
        project={projectsData.project1}
        nextProject={{ title: 'This or That', to: '/projects/5' }}
        logo={<TrekMateLogo />}
    />
);

export default Project1;
