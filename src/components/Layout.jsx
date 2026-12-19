import { LENSES } from '../data/lenses';
import React, { useEffect } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import Navbar from './Navbar';
import Footer from './Footer';
import { trackDownload } from '../lib/analytics';
import CustomCursor from './CustomCursor';

const BASE_TITLE = 'Kabir Sharma · Product Designer';
const PAGE_TITLES = {
    '/projects': 'Work',
    '/speedrun': 'Speedrun',
    '/for-recruiters': 'For recruiters',
    '/for-hiring-managers': 'For hiring managers',
    '/projects/settld': 'Settld case study',
    '/projects/vr-research': 'Immersive Media Study, IBM-mentored research',
    '/projects/6': 'StyleBook AI case study',
    '/projects/pawfect': 'PawFect case study',
    '/projects/2': 'Work Hive case study',
    '/projects/1': 'Trek Mate case study',
    '/projects/3': 'The Hunger Games case study',
    '/projects/5': 'This or That case study',
    '/projects/data-viz': 'Global Health & Wealth',
    '/msc': 'Studio work',
    '/photography': 'Photography',
    '/about': 'About',
    '/experience': 'Experience',
    '/education': 'Education',
    '/research': 'Research',
    '/contact': 'Contact',
};

const Layout = () => {
    const { pathname } = useLocation();
    useEffect(() => {
        const page = PAGE_TITLES[pathname];
        const lens = pathname.startsWith('/for/') && LENSES[pathname.slice(5)];
        document.title = page ? `${page} · Kabir Sharma` : lens ? `Kabir Sharma · ${lens.title}` : BASE_TITLE;
    }, [pathname]);

    // Count CV downloads from any link to the PDF, wherever it sits on the site.
    useEffect(() => {
        const onClick = (e) => {
            const a = e.target.closest && e.target.closest('a[href$="Kabir_Sharma_CV.pdf"]');
            if (a) trackDownload();
        };
        document.addEventListener('click', onClick, true);
        return () => document.removeEventListener('click', onClick, true);
    }, []);

    return (
        <>
            <CustomCursor />
            <div className="content-wrapper">
                <Navbar />
                <main>
                    <Outlet />
                </main>
                <Footer />
            </div>
        </>
    );
};

export default Layout;
