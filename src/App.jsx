import React from 'react';
import { HashRouter as Router, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';

// Components
import Layout from './components/Layout';

// Pages
import Home from './pages/Home';
import Projects from './pages/Projects';
import Project1 from './pages/Project1';
import Project2 from './pages/Project2';
import Project3 from './pages/Project3';
import Project4 from './pages/Project4';
import Project5 from './pages/Project5';
import Project6 from './pages/Project6';
import Project7 from './pages/Project7';
import Project8 from './pages/Project8';
import ProjectResearch from './pages/ProjectResearch';
import Experience from './pages/Experience';
import Education from './pages/Education';
import Contact from './pages/Contact';
import About from './pages/About';
import Msc from './pages/Msc';
import MscProject from './pages/MscProject';
import Stats from './pages/Stats';
import AudienceOverview from './pages/AudienceOverview';
import { trackPageview } from './lib/analytics';

// Scroll to top on route change
const ScrollToTop = () => {
  const { pathname } = useLocation();
  React.useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
};

// Counts each page view (anonymously, no cookies). See lib/analytics.js.
const Analytics = () => {
  const { pathname } = useLocation();
  React.useEffect(() => {
    trackPageview(pathname);
  }, [pathname]);
  return null;
};

// Main routing configuration
const AnimatedRoutes = () => {
  const location = useLocation();

  return (
    <AnimatePresence mode="wait">
      <Routes location={location} key={location.pathname}>
        <Route path="/" element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="for/*" element={<Navigate to="/" replace />} />
          <Route path="projects" element={<Projects />} />
          <Route path="speedrun" element={<AudienceOverview />} />
          <Route path="for-recruiters" element={<Navigate to="/speedrun?view=recruiter" replace />} />
          <Route path="for-hiring-managers" element={<Navigate to="/speedrun?view=hiring-manager" replace />} />
          <Route path="projects/1" element={<Project1 />} />
          <Route path="projects/2" element={<Project2 />} />
          <Route path="projects/3" element={<Project3 />} />
          <Route path="projects/data-viz" element={<MscProject slug="data-visualisation" />} />
          <Route path="projects/5" element={<Project5 />} />
          <Route path="projects/6" element={<Project6 />} />
          <Route path="projects/pawfect" element={<Project7 />} />
          <Route path="projects/settld" element={<Project8 />} />
          <Route path="projects/vr-research" element={<ProjectResearch />} />
          <Route path="msc" element={<Msc />} />
          <Route path="msc/:slug" element={<MscProject />} />
          <Route path="photography" element={<Project4 />} />
          <Route path="about" element={<About />} />
          <Route path="experience" element={<Experience />} />
          <Route path="education" element={<Education />} />
          <Route path="research" element={<Navigate to="/projects/vr-research" replace />} />
          <Route path="contact" element={<Contact />} />
          <Route path="stats" element={<Stats />} />
        </Route>
      </Routes>
    </AnimatePresence>
  );
};

const App = () => {
  return (
    <Router>
      <ScrollToTop />
      <Analytics />
      <AnimatedRoutes />
    </Router>
  );
};

export default App;
