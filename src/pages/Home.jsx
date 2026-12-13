import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { WORKS, WorkCard } from '../components/WorkCard';

const INK = '#141414';
const RULE = 'var(--accent-color)';
const MUTED = '#3a3833';
const FAINT = '#6b6355';
const PAPER = '#f2f0ea';
const MONO = "'JetBrains Mono', monospace";
const ANTON = "'Bricolage Grotesque', sans-serif";
const SERIF = "'Source Serif 4', Georgia, serif";
const NIGHT = '#15161f';
const GLOW = '#a9b4ff';

const STATS = [
    { value: '5', label: 'Live products, designed and built' },
    { value: '500+', label: 'People surveyed for my products' },
    { value: '8', label: 'Case studies' },
    { value: 'M.Sc.', label: 'Interactive Digital Media, Trinity College Dublin' },
];

// Grouped like the CV's skills section, so the site and the CV say the same thing.
const STACK = [
    { group: 'Design', items: ['Figma', 'FigJam', 'Adobe Creative Suite', 'Claude Design', 'Google Stitch', 'Design systems', 'Storybook', 'WCAG accessibility', 'User research', 'Usability testing'] },
    { group: 'Engineering', items: ['TypeScript', 'JavaScript', 'React', 'Next.js', 'Vite', 'Node.js', 'FastAPI', 'Supabase', 'REST APIs', 'Git', 'GitHub Actions', 'Playwright'] },
    { group: 'Data & analytics', items: ['Python', 'OpenCV', 'NumPy', 'SQL', 'Postgres', 'Qlik Sense', 'Google Analytics 4', 'Funnel analysis', 'Data visualisation'] },
    { group: 'AI & workflow', items: ['Claude Code', 'Claude API', 'Gemini API', 'Cursor', 'RAG (pgvector)', 'Jira', 'Scrum', 'AWS'] },
];

const CAPABILITIES = [
    { area: 'Product design', text: 'Flows, interfaces and design systems that feel obvious to use, from the Settld interface to the brand, site and platform UI for Cimelium.' },
    { area: 'Research', text: 'Every product starts from evidence: 300+ students surveyed for Settld, 200+ designers for StyleBook, and usability testing before handoff.' },
    { area: 'Engineering', edge: true, text: 'I can build what I design, on real backends, so designs ship as intended and trade-offs get made with engineers, not around them.' },
    { area: 'Data', edge: true, text: 'Analytics, survey analysis and back-tested models, so decisions rest on numbers. Settld’s rent model is checked against 132 published figures.' },
];

const FEATURED_ID = 'settld';
const SELECTED_IDS = [6, 'pawfect', 2, 1];

const fade = {
    hidden: { opacity: 0, y: 14 },
    visible: (i = 0) => ({ opacity: 1, y: 0, transition: { delay: 0.05 + i * 0.07, duration: 0.6, ease: [0.16, 1, 0.3, 1] } }),
};

const Mark = ({ pos }) => <span className={`home-mark home-mark-${pos}`} aria-hidden="true" />;

// Hand-drawn margin doodles. Every stroke uses pathLength="1" so CSS can draw it in,
// and the shared wobble filter keeps the lines from looking machine-made.
const D = { fill: 'none', stroke: RULE, strokeWidth: 2, strokeLinecap: 'round', strokeLinejoin: 'round', pathLength: 1 };
const DOODLES = [
    {
        key: 'camera', cls: 'd-camera', vb: '0 0 64 44', label: null,
        body: (<>
            <path {...D} d="M8 14 L20 14 L24 8 L40 8 L44 14 L56 14 L56 38 L8 38 Z" />
            <circle {...D} cx="32" cy="25" r="8" />
            <path {...D} d="M48 19 L51 19" />
        </>),
    },
    {
        key: 'speech', cls: 'd-speech', vb: '0 0 70 46', label: 'hi, there...',
        body: (<path {...D} fill={PAPER} d="M6 30 Q4 8 34 8 Q64 8 64 22 Q64 34 46 34 L24 34 L14 42 L17 33 Q8 33 6 30 Z" />),
    },
    {
        key: 'claude', cls: 'd-claude', vb: '0 0 60 60', label: 'claude',
        body: (<>
            {[0, 30, 60, 90, 120, 150].map((a) => (
                <path key={a} {...D} strokeWidth={3} d="M30 12 L30 48" transform={`rotate(${a} 30 30)`} />
            ))}
        </>),
    },
    {
        key: 'figma', cls: 'd-figma', vb: '0 0 40 60', label: 'figma',
        body: (<>
            <path {...D} d="M20 4 L12 4 A8 8 0 0 0 12 20 L20 20 Z" />
            <path {...D} d="M20 4 L28 4 A8 8 0 0 1 28 20 L20 20 Z" />
            <path {...D} d="M20 20 L12 20 A8 8 0 0 0 12 36 L20 36 Z" />
            <circle {...D} cx="28" cy="28" r="8" />
            <path {...D} d="M20 36 L12 36 A8 8 0 1 0 20 44 Z" />
        </>),
    },
    {
        key: 'python', cls: 'd-python', vb: '0 0 60 60', label: 'python',
        body: (<>
            <path {...D} d="M30 6 Q18 6 18 14 L18 22 L32 22 L32 25 L12 25 Q4 25 4 36 Q4 46 12 46 L18 46 L18 38 Q18 32 26 32 L38 32 Q42 32 42 28 L42 14 Q42 6 30 6 Z" />
            <path {...D} d="M30 54 Q42 54 42 46 L42 38 L28 38 L28 35 L48 35 Q56 35 56 24 Q56 14 48 14 L42 14" />
            <circle {...D} cx="25" cy="12" r="1.6" />
            <circle {...D} cx="35" cy="48" r="1.6" />
        </>),
    },
    {
        key: 'github', cls: 'd-github', vb: '0 0 60 60', label: 'github',
        body: (<>
            <circle {...D} cx="30" cy="30" r="26" />
            <path {...D} d="M19 27 L18 17 L25 21 Q30 19.5 35 21 L42 17 L41 27 Q44 31 41 36 Q38 40 30 40 Q22 40 19 36 Q16 31 19 27 Z" />
            <path {...D} d="M26 40 L26 50 M34 40 L34 50" />
            <path {...D} d="M26 45 Q20 46 17 41" />
        </>),
    },
    {
        key: 'code', cls: 'd-code', vb: '0 0 64 40', label: null,
        body: (<>
            <path {...D} strokeWidth={2.6} d="M18 8 L6 20 L18 32" />
            <path {...D} strokeWidth={2.6} d="M46 8 L58 20 L46 32" />
            <path {...D} strokeWidth={2.6} d="M37 6 L27 34" />
        </>),
    },
    {
        key: 'pen', cls: 'd-pen', vb: '0 0 60 44', label: null,
        body: (<>
            <path {...D} d="M6 38 L6 14 L28 14 L28 38 Z" />
            <path {...D} d="M10 20 L24 20 M10 26 L24 26 M10 32 L19 32" />
            <path {...D} d="M36 38 L48 10 L53 12 L41 40 Z" />
        </>),
    },
];

const Doodles = () => (
    <>
        <svg width="0" height="0" style={{ position: 'absolute' }} aria-hidden="true">
            <filter id="doodle-wobble" x="-20%" y="-20%" width="140%" height="140%">
                <feTurbulence type="fractalNoise" baseFrequency="0.04" numOctaves="2" seed="7" result="n" />
                <feDisplacementMap in="SourceGraphic" in2="n" scale="2" />
            </filter>
        </svg>
        {DOODLES.map((d, i) => (
            <svg key={d.key} viewBox={d.vb} className={`home-doodle ${d.cls}`} style={{ '--d': `${0.5 + i * 0.18}s` }} aria-hidden="true">
                <g filter="url(#doodle-wobble)">{d.body}</g>
                {d.label && d.key === 'speech' && <text x="15" y="25" className="home-doodle-text" fontSize="9" transform="rotate(-4 16 25)">{d.label}</text>}
            </svg>
        ))}
        {DOODLES.filter((d) => d.label && d.key !== 'speech').map((d, i) => (
            <span key={d.key} className={`home-doodle-label ${d.cls}-label`} style={{ '--d': `${1.1 + i * 0.18}s` }} aria-hidden="true">{d.label}</span>
        ))}
    </>
);

const Home = () => {
    const featured = WORKS.find((w) => w.id === FEATURED_ID);
    const selected = SELECTED_IDS.map((id) => WORKS.find((w) => w.id === id)).filter(Boolean);
    const scrollToWork = (e) => {
        e.preventDefault();
        document.getElementById('work')?.scrollIntoView({ behavior: 'smooth' });
    };

    return (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.3 }} style={{ background: PAPER, color: INK }}>
            {/* Hero */}
            <section className="home-hero">
                <div className="home-hero-text">
                    <motion.p custom={0} variants={fade} initial="hidden" animate="visible" className="home-visa">
                        <span className="home-visa-tick" aria-hidden="true">✓</span>
                        <strong>Stamp 1G</strong>
                        <span className="home-visa-sep" aria-hidden="true" />
                        Eligible to work in Ireland, no visa sponsorship needed
                    </motion.p>
                    <motion.p custom={0} variants={fade} initial="hidden" animate="visible" className="home-eyebrow">
                        Kabir Sharma <span>·</span> Product Designer &amp; Design Engineer <span>·</span> Dublin
                    </motion.p>
                    <motion.h1 custom={1} variants={fade} initial="hidden" animate="visible" className="home-title">
                        Curiosity drives me.<br />Design gives it direction.<br /><em>Engineering makes it real.</em>
                    </motion.h1>
                    <motion.p custom={2} variants={fade} initial="hidden" animate="visible" className="home-lede">
                        Product designer and engineer working at the intersection of human experience, technology and research.
                    </motion.p>
                    <p className="home-current">Currently Product Design Engineer at Cimelium · ADAPT, Trinity College Dublin.</p>
                    <motion.div custom={3} variants={fade} initial="hidden" animate="visible" className="home-ctas">
                        <a href="#work" onClick={scrollToWork} className="home-btn home-btn-solid">See the work ↓</a>
                        <a href="./Kabir_Sharma_CV.pdf" target="_blank" rel="noreferrer" className="home-btn">Download CV</a>
                        <a href="mailto:kabiroscope@gmail.com" className="home-mail">kabiroscope@gmail.com</a>
                    </motion.div>
                    <motion.p custom={4} variants={fade} initial="hidden" animate="visible" className="home-status">
                        <span className="home-dot" /> Open to product designer and design engineer roles in Dublin or remote
                    </motion.p>
                </div>

                <div className="home-photo">
                    <img
                        src="./portrait-night-2400.webp"
                        srcSet="./portrait-night-1600.webp 1600w, ./portrait-night-2400.webp 2400w, ./portrait-night-4032.webp 4032w"
                        sizes="(max-width: 960px) 100vw, min(64vw, 1100px)"
                        width="4032"
                        height="3024"
                        fetchPriority="high"
                        decoding="async"
                        alt="Kabir Sharma by the river at night, city lights behind"
                        className="home-photo-img"
                    />
                    <Doodles />
                </div>
            </section>

            {/* Stats */}
            <section className="home-stats" aria-label="At a glance">
                {STATS.map((s) => (
                    <div key={s.label} className={s.highlight ? 'home-stat-hl' : undefined}>
                        <span className="home-stat-value">{s.value}</span>
                        <span className="home-stat-label">{s.label}</span>
                    </div>
                ))}
            </section>

            {/* Work */}
            <section id="work" className="home-section">
                <div className="home-section-head">
                    <div>
                        <span className="home-kicker">Selected work</span>
                        <h2 className="home-h2">Real problems, <em>shipped.</em></h2>
                    </div>
                    <Link to="/projects" className="home-link">All 8 case studies →</Link>
                </div>
                {featured && <WorkCard w={featured} featured />}
                <div className="work-grid">
                    {selected.map((w) => <WorkCard key={w.id} w={w} />)}
                </div>
            </section>

            {/* What I do */}
            <section className="home-section home-section-rule">
                <div className="home-section-head">
                    <div>
                        <span className="home-kicker">What I do</span>
                        <h2 className="home-h2">Design first, <em>with an engineer’s edge.</em></h2>
                    </div>
                    <Link to="/experience" className="home-link">Experience →</Link>
                </div>
                <div className="home-caps">
                    {CAPABILITIES.map((c, i) => (
                        <div key={c.area}>
                            <span className="home-cap-num">{String(i + 1).padStart(2, '0')}{c.edge && <span className="home-cap-edge">Differentiator</span>}</span>
                            <h3>{c.area}</h3>
                            <p>{c.text}</p>
                        </div>
                    ))}
                </div>
            </section>

            {/* Tech stack */}
            <section className="home-section home-section-rule" aria-labelledby="stack-h">
                <div className="home-section-head">
                    <div>
                        <span className="home-kicker">Tech stack</span>
                        <h2 id="stack-h" className="home-h2">The tools I <em>ship with.</em></h2>
                    </div>
                    <a href="./Kabir_Sharma_CV.pdf" target="_blank" rel="noreferrer" className="home-link">Full CV (PDF) →</a>
                </div>
                <div className="home-stack">
                    {STACK.map((g) => (
                        <div key={g.group} className="home-stack-group">
                            <div className="home-stack-head">
                                <h3>{g.group}</h3>
                                <span>{String(g.items.length).padStart(2, '0')}</span>
                            </div>
                            <ul>
                                {g.items.map((t) => <li key={t}>{t}</li>)}
                            </ul>
                        </div>
                    ))}
                </div>
            </section>

            {/* Outside the build */}
            <section className="home-outside">
                <p>
                    <span className="home-kicker">Outside the build</span>
                    15+ countries and 12,000 km driven across Europe chasing car events, a growing watch collection, and a camera that comes along.
                </p>
                <Link to="/about" className="home-btn">Read the story →</Link>
            </section>

            <style>{`
                .home-hero { overflow-x: clip; max-width: 1320px; margin: 0 auto; padding: clamp(3rem, 7vw, 6rem) clamp(1.25rem, 3vw, 3rem) clamp(3rem, 6vw, 5rem); display: grid; grid-template-columns: minmax(0, 1.1fr) minmax(0, 1fr); gap: clamp(1.5rem, 3vw, 3rem); align-items: center; }
                .home-visa { display: inline-flex; align-items: center; flex-wrap: wrap; gap: 0.55rem; margin: 0 0 1.8rem; padding: 0.55rem 1rem 0.55rem 0.55rem; border: 1px solid rgba(125,255,176,0.55); background: rgba(125,255,176,0.08); border-radius: 999px; font-family: ${MONO}; font-size: 0.76rem; letter-spacing: 0.03em; color: #e9fff1; line-height: 1.4; }
                .home-visa strong { font-weight: 700; letter-spacing: 0.08em; text-transform: uppercase; color: #7dffb0; }
                .home-visa-tick { flex: none; display: inline-grid; place-items: center; width: 22px; height: 22px; border-radius: 50%; background: #7dffb0; color: ${NIGHT}; font-size: 0.75rem; font-weight: 700; }
                .home-visa-sep { width: 1px; height: 14px; background: rgba(125,255,176,0.45); }
                .home-hero-text > .home-visa { max-width: none; }
                .home-eyebrow { font-family: ${MONO}; font-size: 0.74rem; letter-spacing: 0.16em; text-transform: uppercase; color: ${MUTED}; margin: 0 0 1.6rem; }
                .home-eyebrow span { color: ${RULE}; margin: 0 0.35em; }
                .home-title { font-family: ${ANTON}; font-weight: 400; font-size: clamp(2.2rem, 4.3vw, 3.9rem); line-height: 1.08; letter-spacing: -0.02em; margin: 0; text-transform: none; }
                .home-title em, .home-h2 em { font-style: italic; color: ${RULE}; }
                .home-lede { font-size: clamp(1.02rem, 1.4vw, 1.15rem); line-height: 1.65; color: ${MUTED}; max-width: 54ch; margin: 1.6rem 0 2rem; }
                .home-ctas { display: flex; align-items: center; flex-wrap: wrap; gap: 0.8rem 1rem; }
                .home-btn { display: inline-block; font-family: ${MONO}; font-size: 0.8rem; font-weight: 700; letter-spacing: 0.06em; text-transform: uppercase; color: ${INK}; border: 1px solid ${INK}; padding: 0.95rem 1.4rem; text-decoration: none; transition: background 0.2s, color 0.2s; }
                .home-btn:hover { background: ${INK}; color: ${PAPER}; }
                .home-btn-solid { background: ${RULE}; border-color: ${RULE}; color: ${PAPER}; }
                .home-btn-solid:hover { background: ${INK}; border-color: ${INK}; }
                .home-mail { display: inline-block; padding: 0.6rem 0; font-family: ${MONO}; font-size: 0.8rem; color: ${MUTED}; text-decoration: underline; text-underline-offset: 4px; margin-left: 0.4rem; }
                .home-mail:hover { color: ${RULE}; }
                .home-status { display: flex; align-items: center; gap: 0.6rem; font-family: ${MONO}; font-size: 0.72rem; letter-spacing: 0.04em; color: ${MUTED}; margin: 2rem 0 0; line-height: 1.6; }
                .home-dot { flex: none; width: 8px; height: 8px; border-radius: 50%; background: ${RULE}; box-shadow: 0 0 0 4px rgba(46,43,239,0.15); }

                /* Night hero: the photo sits uncropped on the right and dissolves into a matching dark */
                .home-hero.home-hero { position: relative; max-width: none; margin: 0; display: block; padding: 0; background: ${NIGHT}; color: #f2f0ea; overflow: hidden; }
                .home-hero-text { position: relative; z-index: 3; max-width: 1320px; margin: 0 auto; padding: clamp(4rem, 8vw, 7rem) clamp(1.25rem, 3vw, 3rem); }
                .home-hero-text > * { max-width: 620px; }
                .home-hero .home-eyebrow { color: #b9b8c8; }
                .home-hero .home-eyebrow span { color: ${GLOW}; }
                .home-hero .home-title { color: #f6f4ee; }
                .home-hero .home-title em { color: ${GLOW}; }
                .home-hero .home-lede { color: #c9c8d4; max-width: 46ch; }
                .home-hero .home-btn { color: #f2f0ea; border-color: rgba(242,240,234,0.7); }
                .home-hero .home-btn:hover { background: #f2f0ea; color: ${INK}; }
                .home-hero .home-btn-solid { background: ${RULE}; border-color: ${RULE}; }
                .home-hero .home-btn-solid:hover { background: #f2f0ea; border-color: #f2f0ea; color: ${INK}; }
                .home-hero .home-mail { color: #c9c8d4; }
                .home-hero .home-mail:hover { color: ${GLOW}; }
                .home-hero .home-status { color: #b9b8c8; }
                .home-hero .home-dot { background: #7dffb0; box-shadow: 0 0 0 4px rgba(125,255,176,0.18); }
                .home-photo { position: absolute; top: 0; right: 0; bottom: 0; width: min(64%, 1100px); display: flex; align-items: center; z-index: 1; }
                .home-photo-img { display: block; width: 100%; height: auto; max-height: 100%; object-fit: contain; object-position: right center;
                    -webkit-mask-image: linear-gradient(to right, transparent 0%, rgba(0,0,0,0.35) 14%, #000 34%), linear-gradient(to bottom, transparent 0%, #000 10%, #000 88%, transparent 100%);
                    -webkit-mask-composite: source-in; mask-image: linear-gradient(to right, transparent 0%, rgba(0,0,0,0.35) 14%, #000 34%), linear-gradient(to bottom, transparent 0%, #000 10%, #000 88%, transparent 100%); mask-composite: intersect;
                    animation: photo-in 1.6s cubic-bezier(0.16,1,0.3,1) 0.1s backwards; }
                /* "backwards" so nothing (blur, scale) stays applied once it lands: the photo renders at full sharpness */
                @keyframes photo-in { from { opacity: 0; transform: scale(1.06); filter: blur(6px); } to { opacity: 1; transform: none; filter: none; } }
                @media (max-width: 960px) { .home-photo-img { animation-name: photo-in-sm; } }
                @keyframes photo-in-sm { from { opacity: 0; filter: blur(6px); } to { opacity: 1; filter: none; } }
                .home-hero .home-doodle path, .home-hero .home-doodle circle { stroke: ${GLOW}; }
                .home-hero .home-doodle path[fill="#f2f0ea"] { fill: ${NIGHT}; }
                .home-hero .home-doodle-text { fill: ${GLOW}; }
                .home-hero .home-doodle-label { color: ${GLOW}; }
                .home-doodle { position: absolute; overflow: visible; pointer-events: none; z-index: 2; }
                .home-doodle path, .home-doodle circle { stroke-dasharray: 1; stroke-dashoffset: 1; animation: doodle-draw 1.1s cubic-bezier(0.65,0,0.35,1) var(--d) forwards; }
                .home-doodle-text, .home-doodle-label { opacity: 0; animation: doodle-fade 0.6s ease var(--d) forwards; }
                .home-doodle-text { font-family: 'Caveat', cursive; font-weight: 700; fill: ${RULE}; }
                .home-doodle-label { position: absolute; font-family: 'Caveat', cursive; font-size: 1.15rem; font-weight: 600; color: ${RULE}; pointer-events: none; z-index: 2; transform: rotate(-6deg); }
                @keyframes doodle-draw { to { stroke-dashoffset: 0; } }
                @keyframes doodle-fade { to { opacity: 1; } }
                /* doodles sit in the dark margins of the photo, around the subject (who stands at ~55-75% across) */
                .d-speech { width: 120px; top: 14%; left: 63%; }
                .d-claude { width: 50px; top: 15%; left: 30%; }
                .d-claude-label { top: calc(15% + 52px); left: 29.5%; }
                .d-github { width: 48px; top: 30%; left: 38%; }
                .d-github-label { top: calc(30% + 52px); left: 38%; }
                .d-code { width: 62px; top: 56%; left: 30%; }
                .d-camera { width: 64px; top: 80%; left: 31%; }
                .d-figma { width: 36px; top: 34%; left: 85%; }
                .d-figma-label { top: calc(34% + 58px); left: 84%; }
                .d-python { width: 50px; top: 58%; left: 86%; }
                .d-python-label { top: calc(58% + 52px); left: 86%; }
                .d-pen { width: 58px; top: 6%; left: 47%; }
                @media (max-width: 960px) {
                    .home-hero.home-hero { display: flex; flex-direction: column-reverse; }
                    .home-photo { position: relative; width: 100%; }
                    .home-photo-img { -webkit-mask-image: linear-gradient(to bottom, #000 70%, transparent 100%); mask-image: linear-gradient(to bottom, #000 70%, transparent 100%); }
                    .home-hero-text { padding-top: 0.5rem; }
                    .home-doodle, .home-doodle-label { display: none; }
                    .d-speech { display: block; top: 10%; left: 60%; width: 104px; }
                }
                @media (prefers-reduced-motion: reduce) {
                    .home-doodle path, .home-doodle circle { animation: none; stroke-dashoffset: 0; }
                    .home-doodle-text, .home-doodle-label { animation: none; opacity: 1; }
                }
                .home-plate { position: relative; margin: 0; padding: 1.1rem; border: 1px solid ${INK}; background: #ebe8e0; }
                .home-plate-inner { overflow: hidden; }
                .home-plate figcaption { display: flex; justify-content: space-between; gap: 1rem; font-family: ${MONO}; font-size: 0.66rem; letter-spacing: 0.1em; text-transform: uppercase; color: ${MUTED}; border-top: 1px solid ${INK}; padding-top: 0.75rem; margin-top: 0.9rem; }
                .home-mark { position: absolute; width: 14px; height: 14px; border-color: ${RULE}; border-style: solid; border-width: 0; }
                .home-mark-tl { top: -8px; left: -8px; border-top-width: 2px; border-left-width: 2px; }
                .home-mark-tr { top: -8px; right: -8px; border-top-width: 2px; border-right-width: 2px; }
                .home-mark-bl { bottom: -8px; left: -8px; border-bottom-width: 2px; border-left-width: 2px; }
                .home-mark-br { bottom: -8px; right: -8px; border-bottom-width: 2px; border-right-width: 2px; }

                .home-stats { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); border-top: 1px solid ${INK}; border-bottom: 1px solid ${INK}; }
                .home-stats > div { padding: 1.8rem clamp(1.25rem, 3vw, 3rem); border-right: 1px solid ${INK}; display: flex; flex-direction: column; gap: 0.4rem; }
                .home-stats > div:last-child { border-right: none; }
                .home-stat-value { font-family: ${ANTON}; font-size: clamp(2rem, 3.6vw, 3rem); line-height: 1; }
                .home-stat-label { font-family: ${MONO}; font-size: 0.68rem; letter-spacing: 0.08em; text-transform: uppercase; color: ${MUTED}; line-height: 1.5; }

                .home-section { max-width: 1400px; margin: 0 auto; padding: clamp(3.5rem, 7vw, 6rem) clamp(1.25rem, 3vw, 3rem) 1rem; }
                .home-section-rule { border-top: 1px solid ${INK}; max-width: none; }
                .home-section-rule > * { max-width: 1304px; margin-left: auto; margin-right: auto; }
                .home-section-head { display: flex; align-items: flex-end; justify-content: space-between; gap: 1.5rem; flex-wrap: wrap; margin-bottom: 2.25rem; }
                .home-kicker { display: block; font-family: ${MONO}; font-size: 0.72rem; letter-spacing: 0.16em; text-transform: uppercase; color: ${RULE}; font-weight: 700; margin-bottom: 0.7rem; }
                .home-h2 { font-family: ${SERIF}; font-weight: 400; font-size: clamp(2rem, 3.8vw, 3.2rem); line-height: 1.05; letter-spacing: -0.015em; text-transform: none; margin: 0; }
                .home-link { display: inline-block; padding: 0.6rem 0; font-family: ${MONO}; font-size: 0.82rem; font-weight: 700; color: ${RULE}; text-decoration: underline; text-underline-offset: 4px; }

                .home-stats > div.home-stat-hl { background: ${RULE}; color: ${PAPER}; }
                .home-stat-hl .home-stat-label { color: rgba(242,240,234,0.85); }

                .home-stack { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); border: 1px solid ${INK}; margin-bottom: 4rem; }
                .home-stack-group { padding: 1.4rem 1.4rem 1.6rem; border-right: 1px solid ${INK}; }
                .home-stack-group:last-child { border-right: none; }
                .home-stack-head { display: flex; align-items: baseline; justify-content: space-between; border-bottom: 2px solid ${INK}; padding-bottom: 0.6rem; margin-bottom: 1rem; }
                .home-stack-head h3 { font-family: ${ANTON}; font-size: 1.25rem; text-transform: uppercase; margin: 0; }
                .home-stack-head span { font-family: ${MONO}; font-size: 0.7rem; color: ${RULE}; font-weight: 700; }
                .home-stack ul { list-style: none; margin: 0; padding: 0; display: flex; flex-wrap: wrap; gap: 0.45rem; }
                .home-stack li { font-family: ${MONO}; font-size: 0.74rem; border: 1px solid ${INK}; padding: 5px 9px; background: #fff; transition: background 0.2s, color 0.2s; }
                .home-stack li:hover { background: ${INK}; color: ${PAPER}; }

                .home-caps { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 2rem; padding-bottom: 4rem; }
                .home-caps > div { border-top: 2px solid ${INK}; padding-top: 1rem; display: flex; flex-direction: column; }
                .home-cap-num { font-family: ${MONO}; font-size: 0.7rem; color: ${FAINT}; display: flex; align-items: center; gap: 0.6rem; }
                .home-cap-edge { font-size: 0.62rem; font-weight: 700; letter-spacing: 0.1em; text-transform: uppercase; color: ${RULE}; border: 1px solid ${RULE}; padding: 1px 6px; }
                .home-caps h3 { font-family: ${ANTON}; font-size: 1.35rem; text-transform: uppercase; margin: 0.35rem 0 0.6rem; }
                .home-caps p { font-size: 0.98rem; line-height: 1.6; color: ${MUTED}; margin: 0 0 1rem; }
                .home-cap-tools { margin-top: auto; font-family: ${MONO}; font-size: 0.7rem; line-height: 1.7; color: ${INK}; }

                .home-outside { border-top: 1px solid ${INK}; max-width: 1304px; margin: 0 auto; padding: 3rem clamp(1.25rem, 3vw, 3rem) 4rem; display: flex; align-items: center; justify-content: space-between; gap: 2rem; flex-wrap: wrap; }
                .home-outside p { font-size: 1.08rem; line-height: 1.7; max-width: 60ch; margin: 0; }

                @media (max-width: 960px) {
                    .home-hero { grid-template-columns: minmax(0, 1fr); }
                    .home-plate { max-width: 440px; }
                    .home-stats { grid-template-columns: repeat(2, minmax(0, 1fr)); }
                    .home-stats > div:nth-child(2) { border-right: none; }
                    .home-stats > div:nth-child(-n+2) { border-bottom: 1px solid ${INK}; }
                    .home-caps { grid-template-columns: repeat(2, minmax(0, 1fr)); }
                    .home-stack { grid-template-columns: repeat(2, minmax(0, 1fr)); }
                    .home-stack-group:nth-child(2) { border-right: none; }
                    .home-stack-group:nth-child(-n+2) { border-bottom: 1px solid ${INK}; }
                }
                @media (max-width: 560px) {
                    .home-caps { grid-template-columns: minmax(0, 1fr); }
                    .home-stack { grid-template-columns: minmax(0, 1fr); }
                    .home-stack-group { border-right: none !important; border-bottom: 1px solid ${INK}; }
                    .home-stack-group:last-child { border-bottom: none; }
                    .home-visa-sep { display: none; }
                    .home-visa { border-radius: 14px; }
                    .home-mail { margin-left: 0; }
                }
            `}</style>
        </motion.div>
    );
};

export default Home;
