import { Link, useSearchParams } from 'react-router-dom';

const PROJECTS = [
    { title: 'Work Hive', to: '/projects/2', category: 'Collaboration · Visual design · Backend', text: 'Team of five, from research and a candidate journey map through wireframes and high fidelity to 18 screens on IBM Carbon foundations. I set the visual direction and built the backend.' },
    { title: 'Immersive Media Study', to: '/projects/vr-research', category: 'UX research · IBM Mentorship', text: 'Selected for the IBM Mentorship Programme and mentored by Luna, a UX researcher at IBM. Designed and ran a 22-person study of watching versus acting in VR, and turned the results into four design observations.' },
    { title: 'StyleBook AI', to: '/projects/6', category: 'AI · Design systems · Leadership', text: 'Led a team of four from research with 200+ designers to a live product and published Figma plugin. AI drafts the system; code verifies contrast; the person stays in control.' },
    { title: 'Settld', to: '/projects/settld', category: 'Research · Product design · Data · Engineering', text: 'Surveyed 300+ students and designed and built a public MVP bringing rent, journeys and nearby amenities together for 106 Dublin areas, with sources shown.' },
    { title: 'Cimelium · ADAPT, Trinity', to: '/experience', category: 'Product ownership · Design · Engineering', text: 'Own the brand, site and product design, and the product decisions behind engineering. Work includes a design system covering 20 screens and a Python reconciliation engine for 13,700+ customer records.' },
];

export default function AudienceOverview() {
    const [searchParams] = useSearchParams();
    const recruiter = searchParams.get('view') !== 'hiring-manager';
    const capabilities = recruiter ? [
        ['Design', 'Product and interaction design, Figma, design systems, prototyping and accessibility.'],
        ['Technical depth (differentiator)', 'I understand how products are built: React, TypeScript, Python, Supabase and SQL.'],
        ['Research and data', 'User research, usability testing, surveys, product analytics and data visualisation.'],
        ['AI experiences (differentiator)', 'Designing AI-assisted workflows that keep people in control and verify what the AI claims.'],
    ] : [
        ['Start with evidence', 'Use research to define the problem and scope before committing to screens or features.'],
        ['Connect design and code', 'Build reusable systems and working products so implementation constraints inform decisions early.'],
        ['Verify the result', 'Measure contrast, test workflows and check the rendered result rather than relying on an AI claim.'],
        ['Make ownership clear', 'Explain my contribution, the team context and the limits of what a shipped project proves.'],
    ];

    return (
        <div className="container section audience-page">
            <header>
                <p className="eyebrow">Speedrun · 60 seconds</p>
                <h1>The 60-second version.</h1>
                <p className="audience-intro">Design, engineering, research and AI. Choose what you want to know first.</p>
            </header>
            <nav className="speedrun-views" aria-label="Choose your Speedrun view">
                <Link to="/speedrun?view=recruiter" aria-current={recruiter ? 'page' : undefined}>
                    <strong>For recruiters</strong><span>Role fit and essentials</span>
                </Link>
                <Link to="/speedrun?view=hiring-manager" aria-current={!recruiter ? 'page' : undefined}>
                    <strong>For hiring managers</strong><span>Ownership, impact and how I work</span>
                </Link>
            </nav>
            {recruiter ? (
                <section aria-labelledby="essentials-title">
                    <h2 id="essentials-title">The essentials</h2>
                    <dl className="audience-facts">
                        <div><dt>Current role</dt><dd>Product Designer at Cimelium · ADAPT Centre, Trinity College Dublin, July 2026–present. Also Product &amp; Design Consultant at Napkin, Dublin, since December 2026.</dd></div>
                        <div><dt>Looking for</dt><dd>Product designer roles, bringing research, design and a technical understanding of how products are built.</dd></div>
                        <div><dt>Location and eligibility</dt><dd>Dublin. Open to Dublin-based or remote roles. Stamp 1G; no visa sponsorship needed.</dd></div>
                        <div><dt>Experience</dt><dd>Cimelium, Napkin, AnamVR consulting, DreamWeavers and Divine Labs (IIT Delhi). <Link to="/experience">Read my experience →</Link></dd></div>
                        <div><dt>Education</dt><dd>M.Sc. Interactive Digital Media, Trinity College Dublin; B.Tech Computer Science and Engineering, Anurag University. <Link to="/education">View education →</Link></dd></div>
                    </dl>
                    <p className="audience-summary">Five live products. Eight case studies. An engineering foundation and hands-on product design experience.</p>
                </section>
            ) : (
                <section aria-labelledby="contribution-title">
                    <h2 id="contribution-title">From understanding the problem to shipping the product</h2>
                    <p className="audience-intro">I connect research, product decisions, interface design and engineering. I can work through the details with developers and build what I design.</p>
                    <div className="audience-evidence">
                        {PROJECTS.map((project) => (
                            <article key={project.title}>
                                <p className="eyebrow">{project.category}</p>
                                <h3><Link to={project.to}>{project.title} →</Link></h3>
                                <p>{project.text}</p>
                            </article>
                        ))}
                    </div>
                </section>
            )}
            <section aria-labelledby="capabilities-title">
                <h2 id="capabilities-title">{recruiter ? 'Capabilities across the product' : 'How I work'}</h2>
                <div className="audience-capabilities">
                    {capabilities.map(([title, text]) => <div key={title}><h3>{title}</h3><p>{text}</p></div>)}
                </div>
            </section>
            <div className="audience-actions">
                <a className="glass-button btn-primary" href="./Kabir_Sharma_CV.pdf" target="_blank" rel="noreferrer">View CV ↗</a>
                <a className="glass-button" href="mailto:kabiroscope@gmail.com">Email me</a>
                <Link className="glass-button" to="/projects">Explore the work →</Link>
            </div>
            <nav className="audience-more" aria-label="Explore more">
                <Link to="/experience">Experience</Link>
                <Link to="/education">Education</Link>
                <Link to="/msc">Studio work</Link>
                <Link to="/research">Research</Link>
                <Link to="/about">About</Link>
            </nav>
        </div>
    );
}
