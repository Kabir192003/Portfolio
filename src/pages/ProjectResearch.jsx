import React from 'react';
import CaseStudyTemplate from '../components/CaseStudyTemplate';
import { projectsData } from '../data/projectsData';

const ProjectResearch = () => (
    <CaseStudyTemplate
        project={projectsData.projectResearch}
        nextProject={{ title: 'PawFect', to: '/projects/pawfect' }}
    />
);

export default ProjectResearch;
