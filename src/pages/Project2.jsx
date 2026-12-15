import React from 'react';
import CaseStudyTemplate from '../components/CaseStudyTemplate';
import { projectsData } from '../data/projectsData';

const Project2 = () => (
    <CaseStudyTemplate
        project={projectsData.project2}
        nextProject={{ title: 'Immersive Media Study', to: '/projects/vr-research' }}
    />
);

export default Project2;
