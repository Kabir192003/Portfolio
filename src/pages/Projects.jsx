import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { WORKS, WorkCard as Card } from '../components/WorkCard';

const INK = '#141414';
const PAPER = '#f2f0ea';
const RULE = 'var(--accent-color)';
const MUTED = '#3a3833';
const FAINT = '#6b6355';
const MONO = "'JetBrains Mono', monospace";
const ANTON = "'Bricolage Grotesque', sans-serif";

// The five strongest projects lead; earlier and smaller work sits in a compact list below.
const MAIN = WORKS.filter((w) => !w.other);
const OTHER = WORKS.filter((w) => w.other);

const Projects = () => {
    const [first, ...rest] = MAIN;

    return (
        <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4 }}
            style={{ background: PAPER, color: INK }}
        >
            <div style={{ borderTop: `4px solid ${INK}` }} />

            <header style={{ maxWidth: '100rem', margin: '0 auto', padding: '3.5rem clamp(1.25rem,3vw,3rem) 2rem', display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', gap: '2rem', flexWrap: 'wrap' }}>
                <div>
                    <span style={{ fontFamily: MONO, fontSize: '0.72rem', letterSpacing: '0.18em', color: FAINT, textTransform: 'uppercase' }}>Selected work · 05 case studies</span>
                    <h1 style={{ fontFamily: ANTON, fontSize: 'clamp(3rem, 9vw, 6.5rem)', lineHeight: 0.9, margin: '0.6rem 0 0' }}>
                        Work<span style={{ color: RULE }}>.</span>
                    </h1>
                </div>
                <p style={{ maxWidth: '28.75rem', fontSize: '1.02rem', lineHeight: 1.65, color: MUTED, margin: 0 }}>
                    I'm a product designer who builds. These are the five projects that show it best: researched, designed and, where it mattered, built and shipped. Try them live.
                </p>
            </header>

            <div style={{ maxWidth: '100rem', margin: '0 auto', padding: '2rem clamp(1.25rem,3vw,3rem) 4rem' }}>
                {first && <Card w={first} featured />}
                <div className="work-grid">
                    {rest.map((w) => <Card key={w.id} w={w} />)}
                </div>
            </div>

            <section className="other-work" aria-labelledby="other-h">
                <div className="other-head">
                    <h2 id="other-h">Other work</h2>
                    <p>Earlier projects and smaller studies, each with its own case study.</p>
                </div>
                <ul>
                    {OTHER.map((w) => (
                        <li key={w.id}>
                            <Link to={w.id === 'data-viz' ? '/projects/data-viz' : `/projects/${w.id}`}>
                                <span className="ow-title">{w.title}</span>
                                <span className="ow-desc">{w.desc}</span>
                                <span className="ow-meta">{w.year} · {w.tags.slice(0, 2).join(' · ')}</span>
                                <span className="ow-go" aria-hidden="true">→</span>
                            </Link>
                        </li>
                    ))}
                </ul>
            </section>

            <Link to="/msc" className="work-studio-link">
                <span>Also: M.Sc. studio work · 3D, interaction and playable sketches</span>
                <span style={{ color: RULE }}>Open →</span>
            </Link>
            <div style={{ borderTop: `4px solid ${INK}` }} />

            <style>{`



                .work-studio-link { border-top: 1px solid ${INK}; display: flex; align-items: center; justify-content: space-between; gap: 1rem; flex-wrap: wrap; padding: 1.25rem clamp(1.25rem,3vw,3rem); color: ${INK}; text-decoration: none; font-family: ${MONO}; font-size: 0.8rem; letter-spacing: 0.08em; text-transform: uppercase; }
                .other-work { max-width: 100rem; margin: 0 auto; padding: 0 clamp(1.25rem,3vw,3rem) 3.5rem; }
                .other-head { display: flex; align-items: baseline; justify-content: space-between; gap: 1rem; flex-wrap: wrap; border-top: 2px solid ${INK}; padding-top: 1.25rem; }
                .other-head h2 { font-family: ${ANTON}; font-weight: 700; letter-spacing: -0.02em; font-size: clamp(1.6rem, 3vw, 2.2rem); margin: 0; }
                .other-head p { margin: 0; color: ${MUTED}; font-size: 0.98rem; }
                .other-work ul { list-style: none; margin: 1rem 0 0; padding: 0; }
                .other-work li a { display: grid; grid-template-columns: 260px minmax(0, 1fr) 240px 20px; gap: 1.25rem; align-items: baseline; padding: 1.05rem 0; border-bottom: 1px solid ${INK}; color: ${INK}; text-decoration: none; }
                .other-work li a:hover .ow-title, .other-work li a:hover .ow-go { color: ${RULE}; }
                .ow-title { font-family: ${ANTON}; font-weight: 700; font-size: 1.2rem; letter-spacing: -0.01em; }
                .ow-desc { color: ${MUTED}; font-size: 0.95rem; line-height: 1.5; }
                .ow-meta { font-family: ${MONO}; font-size: 0.68rem; letter-spacing: 0.08em; text-transform: uppercase; color: ${FAINT}; text-align: right; }
                .ow-go { font-family: ${MONO}; }
                @media (max-width: 760px) { .other-work li a { grid-template-columns: minmax(0, 1fr) auto; } .ow-desc, .ow-meta { grid-column: 1 / -1; } .ow-go { grid-row: 1; grid-column: 2; } .ow-meta { white-space: normal; } }
                .work-studio-link:hover { color: ${RULE}; }

                @media (max-width: 900px) {
                }
                @media (prefers-reduced-motion: reduce) {
                }
            `}</style>
        </motion.div>
    );
};

export default Projects;
