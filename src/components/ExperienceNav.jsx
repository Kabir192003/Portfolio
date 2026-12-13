import { NavLink } from 'react-router-dom';

export default function ExperienceNav() {
    return (
        <nav className="experience-nav" aria-label="Experience views">
            <NavLink to="/experience">Experience</NavLink>
            <NavLink to="/for-recruiters">For recruiters</NavLink>
            <NavLink to="/for-hiring-managers">For hiring managers</NavLink>
        </nav>
    );
}
