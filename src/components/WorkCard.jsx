import React from 'react';
import { Link } from 'react-router-dom';

export const WORKS = [
    {
        num: '01', id: 'settld', title: 'Settld', year: '2026', status: 'PUBLIC MVP', kinds: ['build', 'data', 'research'],
        role: 'Solo · research, design and build',
        tags: ['Product design', 'Research', 'Open data'],
        desc: 'Helps students choose where to live in Dublin before they sign a lease: rent, the real journey to college and what is nearby, for 106 areas, with the source of every number shown. Built after surveying 300+ students.',
        img: './settld/settld-mockup.jpg',
    },
    {
        num: '02', id: 6, title: 'StyleBook AI', year: '2026', status: 'LIVE', kinds: ['build', 'research'],
        role: 'Project lead · team of four',
        tags: ['AI product', 'Design systems', 'Figma plugin'],
        desc: 'A written brand brief in, a checked, exportable design system out. Shaped by a survey of 200+ designers, with every AI-proposed colour pair measured and repaired in code.',
        img: './stylebook/sb-mockup.jpg',
    },
    {
        num: '03', id: 2, title: 'Work Hive', year: '2026', status: 'LIVE', kinds: ['build', 'research'],
        role: 'Team of five · visual design, screens and backend',
        tags: ['IBM Carbon', 'Journey mapping', 'Team project'],
        desc: 'A hiring platform where named, job-specific endorsements travel with every application. Taken from research and a journey map through wireframes and high fidelity to 18 screens on IBM Carbon foundations.',
        img: './workhive/wh-mockup.jpg',
    },
    {
        num: '04', id: 'vr-research', title: 'Immersive Media Study', year: '2026', status: 'RESEARCH', kinds: ['research'],
        role: 'Solo researcher · mentored by IBM',
        tags: ['UX research', 'IBM Mentorship', 'Experiment design'],
        desc: 'Selected for the IBM Mentorship Programme and mentored by an IBM UX researcher. A study of 22 people trying VR two ways, watching and acting: acting rated higher for 19 of 22, with effort up but below neutral. Ends in four design observations.',
        img: './research/vr-mockup.jpg',
    },
    {
        num: '05', id: 'pawfect', title: 'PawFect', year: '2025', status: 'CLIENT WORK', kinds: ['client'],
        role: 'Product Associate · DreamWeavers',
        tags: ['Mobile app', 'Requirements', 'UX'],
        desc: 'A pet care app for a veterinary clinic in Hyderabad: booking, a digital health passport, reminders worked out from the record, and every price shown before you pay.',
        img: './pawfect/pf-mockup.jpg',
    },
    {
        num: '06', id: 1, title: 'Trek Mate', other: true, year: '2026', status: 'LIVE', kinds: ['build'],
        role: 'Team of four · visual design and backend',
        tags: ['E-commerce', 'Visual design', 'Team project'],
        desc: 'A calculation-heavy interface made legible: a live pack planner shows your base weight and ranks lighter swaps by what each gram saved costs you.',
        img: './trekmate-v3/tm3-mockup.jpg',
    },
    {
        num: '07', id: 5, title: 'This or That', other: true, year: '2026', status: 'LIVE', kinds: ['build', 'research'],
        role: 'Solo redesign · research and interaction design',
        tags: ['Redesign', 'Research', 'Interaction design'],
        desc: 'A community decision app, redesigned around one finding: people vote differently once they can see the crowd. Results stay hidden until you vote.',
        img: './tot2/tot-mockup.jpg',
    },
    {
        num: '08', id: 3, title: 'The Hunger Games', other: true, year: '2025', status: 'RESEARCH', kinds: ['research', 'data'],
        role: 'Solo UX researcher',
        tags: ['UX research', 'Survey', 'Heuristics'],
        desc: 'Swiggy vs Zomato: a mixed-methods study of two apps solving the same problem in opposite ways, from a heuristic review and a survey of 48 users.',
        img: './hg-mockup.jpg',
    },
    {
        num: '09', id: 'data-viz', title: 'Global Health & Wealth', other: true, year: '2026', status: 'PLAYABLE', kinds: ['data'],
        role: 'Design and code · M.Sc. coursework',
        tags: ['Data viz', 'Interactive'],
        desc: 'An interactive bubble chart of 186 countries. Hover any bubble for its data and click the legend to filter regions.',
        img: './msc/data-viz/banner.jpg',
    },
];


const PREMISES = {
    settld: 'Making an unfamiliar city easier to call home.',
    6: 'Can artificial intelligence make design systems more accessible?',
    2: 'Letting the people you worked with vouch for you.',
    pawfect: 'Connecting pet owners with clearer, simpler care.',
    1: 'Helping every gram earn its place in your pack.',
    5: 'Making room for your own opinion before the crowd.',
    3: 'Understanding how people choose their next meal.',
    'vr-research': 'What changes when people can act, not just watch?',
    'data-viz': 'Exploring the relationship between health and wealth.',
};

export const WorkCard = ({ w, featured }) => (
    <Link to={`/projects/${w.id}`} className={`work-card${featured ? ' work-card-featured' : ''}`} aria-label={`${w.title} case study`}>
        <div className="work-card-media">
            <img src={w.img} alt="" loading={featured ? 'eager' : 'lazy'} />
        </div>
        <div className="work-card-body">
            <div className="work-card-top">
                <span className="work-card-num">{w.num}</span>
                <span className="work-card-status">{w.status}</span>
                <span className="work-card-meta">{w.role} · {w.year}</span>
            </div>
            <span className="work-card-category">{w.tags[0]}</span>
            <h2 className="work-card-title">{w.title}</h2>
            <p className="work-card-premise">{PREMISES[w.id]}</p>
            <p className="work-card-desc">{w.desc}</p>
            <div className="work-card-foot">
                <div className="work-card-tags">
                    {w.tags.map((t) => <span key={t}>{t}</span>)}
                </div>
                <span className="work-card-cta">Case study <span aria-hidden="true">→</span></span>
            </div>
        </div>
    </Link>
);


export default WorkCard;
