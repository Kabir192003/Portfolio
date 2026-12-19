import React from 'react';
import { motion } from 'framer-motion';
import { currentLens, lensFor } from '../data/lenses';

const Experience = () => {
    const lensKey = currentLens();
    const lens = lensFor(lensKey);
    const experiences = [
        {
            id: 0,
            role: 'Product Designer',
            company: 'Cimelium · ADAPT Centre, Trinity College Dublin',
            period: 'Jul 2026 to present',
            context: 'Cimelium is an early-stage AI platform for the art market, funded by Enterprise Ireland with funds managed through Trinity. I design the product, the design system and the site in a small team.',
            bullets: [
                'Designed Figma wireframes and high-fidelity prototypes for AI-assisted enquiries and follow-ups. Refined them with fellow developers and the manager until approved for development.',
                'Extended Meta\'s open-source Astryx into a reusable design system used across 20 screens, with WCAG-aligned contrast and component testing in Storybook. Designed and launched cimelium.com.',
                'Audited 30+ art and art-tech platforms in FigJam and presented 11 visual directions. Used Claude Design and Google Stitch to explore and iterate on concepts.',
                'Introduced structured UI testing during Agile sprints alongside developers, catching usability issues early and reducing development time by 20%.'
            ],
            byLens: {
                ux: [3, 0, 2, 1],
                research: [2, 3, 0, 1],
                engineer: [1, 3, 0, 2],
                data: [3, 2, 1, 0],
            }
        },
        {
            id: 1,
            role: 'Product & Design Consultant',
            company: 'Napkin, Dublin',
            period: 'Dec 2026 to present',
            bullets: [
                'Shape core UX and feature priorities with the founders of an early-stage AI platform for ad agencies.'
            ]
        },
        {
            id: 2,
            role: 'UX Consultant',
            company: 'AnamVR (student project), Dublin',
            period: 'Oct 2025 to Dec 2025',
            bullets: [
                'Audited VR onboarding and interaction flows through usability sessions. Presented prioritised findings to the founders, with recommendations adopted into the product roadmap.'
            ]
        },
        {
            id: 3,
            role: 'Product Associate (UX & Product Design)',
            company: 'DreamWeavers, Hyderabad',
            period: 'Feb 2025 to Aug 2025',
            bullets: [
                'Synthesised customer research into six core product capabilities and supporting user stories for PawFect.',
                'Designed workflows and UI across 30+ booking, healthcare, payment and messaging screens. Worked with developers through QA and release, cutting feature delivery time by 25%.'
            ],
            byLens: { engineer: [1, 0], product: [1, 0] }
        },
        {
            id: 4,
            role: 'UX Designer Intern',
            company: 'Divine Labs (IIT Delhi)',
            period: 'Mar 2024 to May 2024',
            bullets: [
                'Used surveys and usability tests to refine data-dense learning management dashboards in Figma, delivering WCAG-aligned Material Design interfaces for engineering handoff.'
            ]
        }
    ];

    const achievements = [
        { title: 'Speaker, official Claude Code event, Dublin', when: 'May 2026', desc: 'Explained practical uses of Claude Code to a room of around 100 people at an event hosted by Claude Code\'s ambassador.' },
        { title: 'Runner-up, Bower School AI Hackathon, T-Hub Hyderabad (100+ teams)', when: 'Sep 2024', desc: 'Built DAYA, a RAG-powered behavioural support platform for caregivers (Next.js, TypeScript, Claude API, pgvector).' },
        { title: 'Second runner-up, Microsoft InnoQuest Hackathon (80+ teams)', when: 'Jun 2024', desc: 'Built an AI-driven campus venue booking platform that automated scheduling and approvals.' },
        { title: 'Team lead, Data Dynamo Hackathon (Qlik Sense)', when: '', desc: 'Led the analysis and dashboards that found products priced above $75 were over-discounted, estimating close to $1M of recoverable profit.' },
    ];
    // Same achievements, led by the ones closest to the role the visitor came in through.
    const ACH_ORDER = { engineer: [1, 2, 0, 3], data: [3, 1, 2, 0], research: [0, 3, 1, 2] };
    const achievementsShown = (ACH_ORDER[lensKey] || [0, 1, 2, 3]).map((i) => achievements[i]);
    const bulletsFor = (exp) => (exp.byLens?.[lensKey] ? exp.byLens[lensKey].map((i) => exp.bullets[i]) : exp.bullets);
    const INTRO = {
        default: 'I design research-driven products that feel obvious to use, and I can build them when that helps.',
        ux: 'I start with what people actually do, test early, and design flows that feel obvious.',
        product: 'I own the problem, not just the screens: research, product decisions and design, shipped with engineers.',
        engineer: 'I design in code as comfortably as in Figma: design systems, component testing and front ends that ship as designed.',
        research: 'I plan and run research that ends in decisions: audits, usability sessions, surveys and controlled studies.',
        data: 'I let evidence drive decisions: analysis, dashboards and models checked against published figures.',
    };
    const certifications = ['Scrum Fundamentals Certified (SFC), SCRUMstudy', 'AWS Certified Cloud Practitioner', 'Google UX Design Professional Certificate'];

    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.6 }}
            className="container section experience-page"
        >
            <h1 style={styles.pageTitle}>Work Experience</h1>
            <p style={styles.intro}>{lens.title}: {INTRO[lensKey] || INTRO.default} Based in Dublin on a Stamp 1G, so no sponsorship is needed.</p>

            <div style={styles.timeline} className="timeline">
                {experiences.map((exp, index) => (
                    <motion.div
                        key={exp.id}
                        style={styles.timelineItem}
                        className="timeline-item"
                        initial={{ opacity: 0, y: 16 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: index * 0.2, duration: 0.5 }}
                    >
                        <div style={styles.periodColumn} className="period-column">
                            {exp.period && <span style={styles.period}>{exp.period}</span>}
                        </div>
                        <div style={styles.contentColumn} className="content-column">
                            <h2 style={styles.role} className="role-heading">{exp.role}</h2>
                            {exp.company && <h3 style={styles.company}>{exp.company}</h3>}
                            {exp.context && <p style={styles.context}>{exp.context}</p>}
                            {(exp.groups ?? [{ label: null, bullets: bulletsFor(exp) }]).map((g) => (
                                <div key={g.label ?? 'main'} style={{ marginBottom: '1.25rem' }}>
                                    {g.label && <h4 style={styles.groupLabel}>{g.label}</h4>}
                                    <ul style={styles.descriptionList} className="timeline-description">
                                        {g.bullets.map((point) => (
                                            <li key={point} style={styles.descriptionItem}>
                                                {point}
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            ))}
                        </div>
                    </motion.div>
                ))}
            </div>

            <h2 style={styles.sectionTitle}>Achievements</h2>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                {achievementsShown.map((a) => (
                    <div key={a.title} style={{ borderTop: '1px solid var(--glass-border)', paddingTop: '1rem' }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', gap: '1rem', flexWrap: 'wrap' }}>
                            <h3 style={{ fontSize: '1.2rem', color: 'var(--text-primary)', margin: 0 }}>{a.title}</h3>
                            {a.when && <span style={{ ...styles.period, fontSize: '0.8rem' }}>{a.when}</span>}
                        </div>
                        <p style={{ ...styles.descriptionItem, marginTop: '0.4rem' }}>{a.desc}</p>
                    </div>
                ))}
            </div>

            <h2 style={styles.sectionTitle}>Certifications</h2>
            <ul style={styles.descriptionList}>
                {certifications.map((c) => <li key={c} style={styles.descriptionItem}>{c}</li>)}
            </ul>

            <a href="./Kabir_Sharma_CV.pdf" target="_blank" rel="noreferrer" style={{ display: 'inline-block', marginTop: '3rem', border: '1px solid var(--text-primary)', padding: '0.9rem 1.5rem', fontFamily: 'var(--font-mono)', fontSize: '0.85rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.05em', color: 'var(--text-primary)' }}>Download the full CV (PDF) ↓</a>
        </motion.div>
    );
};

const styles = {
    pageTitle: {
        fontSize: 'clamp(2.5rem, 5vw, 4rem)',
        marginBottom: '1rem',
    },
    sectionTitle: {
        fontSize: 'clamp(1.8rem, 3.5vw, 2.6rem)',
        margin: '5rem 0 1.5rem',
    },
    intro: {
        fontSize: '1.1rem',
        color: 'var(--text-secondary)',
        lineHeight: 1.6,
        maxWidth: '640px',
        marginBottom: '3.5rem',
    },
    context: {
        fontSize: '1rem',
        color: 'var(--text-secondary)',
        lineHeight: 1.6,
        fontStyle: 'italic',
        marginBottom: '1.25rem',
    },
    groupLabel: {
        fontFamily: 'var(--font-mono)',
        fontSize: '0.75rem',
        letterSpacing: '0.1em',
        textTransform: 'uppercase',
        color: 'var(--text-primary)',
        margin: '0 0 0.5rem',
    },
    timeline: {
        display: 'flex',
        flexDirection: 'column',
        gap: '3rem',
        position: 'relative',
        paddingLeft: '1rem',
        borderLeft: '1px solid var(--glass-border)',
    },
    timelineItem: {
        display: 'flex',
        flexWrap: 'wrap',
        gap: '2rem',
        position: 'relative',
    },
    periodColumn: {
        flex: '1 1 200px',
    },
    contentColumn: {
        flex: '3 1 400px',
    },
    period: {
        fontSize: '0.9rem',
        color: 'var(--text-secondary)',
        fontFamily: 'monospace',
        padding: '4px 12px',
        background: 'var(--glass-bg)',
        borderRadius: 'var(--radius-pill)',
        border: '1px solid var(--glass-border)',
        display: 'inline-block',
    },
    role: {
        fontSize: '1.8rem',
        color: 'var(--text-primary)',
        marginBottom: '0.2rem',
    },
    company: {
        fontSize: '1.2rem',
        color: 'var(--text-secondary)',
        fontWeight: '400',
        marginBottom: '1rem',
    },
    descriptionList: {
        margin: 0,
        paddingLeft: '1.15rem',
        display: 'flex',
        flexDirection: 'column',
        gap: '0.55rem',
    },
    descriptionItem: {
        fontSize: '1.1rem',
        color: 'var(--text-secondary)',
        lineHeight: '1.6',
    },
};

export default Experience;
