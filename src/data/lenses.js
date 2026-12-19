// Role-specific landing links (/#/for/ux etc.). Same site and work; only the headline
// and which projects lead change, so each application lands on the most relevant version.
export const LENSES = {
    default: {
        title: 'Product Designer',
        h1: ['Curiosity drives me.', 'Research guides it.', 'Design makes it clear.'],
        lede: 'Product designer with an engineering foundation. I research, design and build, so ideas survive contact with real people and real data.',
        featured: 'settld', selected: [6, 2, 'vr-research', 'pawfect'],
        range: ['Research', 'Design', 'Build', 'Data'],
    },
    ux: {
        title: 'UX Designer',
        h1: ['Curiosity drives me.', 'Research guides it.', 'Design makes it clear.'],
        lede: 'UX designer who starts with what people actually do. Surveys, interviews, controlled studies and feedback rounds, turned into flows that feel obvious.',
        featured: 'settld', selected: [6, 'vr-research', 2, 3],
        range: ['Research', 'Design', 'Data', 'Build'],
    },
    product: {
        title: 'Product Designer',
        h1: ['Curiosity drives me.', 'Research guides it.', 'Design makes it clear.'],
        lede: 'Product designer who owns the problem, not just the screens: research, product decisions and design, with the engineering background to ship them.',
        featured: 'settld', selected: [6, 2, 'pawfect', 5],
        range: ['Design', 'Research', 'Build', 'Data'],
    },
    engineer: {
        title: 'Design Engineer',
        h1: ['Curiosity drives me.', 'Design gives it direction.', 'Engineering makes it real.'],
        lede: 'Design engineer: I build what I design. React and TypeScript front ends on real backends, design systems in code, and accessibility checked by the build.',
        featured: 6, selected: ['settld', 2, 1, 5],
        range: ['Build', 'Design', 'Data', 'Research'],
    },
    research: {
        title: 'UX Researcher',
        h1: ['Curiosity drives me.', 'Evidence keeps it honest.', 'Insight makes it useful.'],
        lede: 'UX researcher with an IBM-mentored M.Sc. study behind me: experiment design, surveys and mixed methods, always ending in decisions a team can act on.',
        featured: 'vr-research', selected: [3, 'settld', 6, 2],
        range: ['Research', 'Data', 'Design', 'Build'],
    },
    data: {
        title: 'Product & Data',
        h1: ['Curiosity drives me.', 'Data keeps it honest.', 'Design makes it usable.'],
        lede: 'Product thinker with a data foundation: models checked against published figures, survey analysis and visualisation people can read at a glance.',
        featured: 'settld', selected: ['data-viz', 3, 'vr-research', 6],
        range: ['Data', 'Research', 'Build', 'Design'],
    },
};
export const lensFor = (key) => LENSES[key] || LENSES.default;

// The role a visitor arrived through, kept for the whole visit so Experience and the
// case studies can lead with the same angle. Only set by a /for/:lens link.
const KEY = 'kabiroscope:lens';
export const rememberLens = (key) => { try { if (LENSES[key] && key !== 'default') sessionStorage.setItem(KEY, key); } catch { /* private mode */ } };
export const currentLens = () => { try { const k = sessionStorage.getItem(KEY); return LENSES[k] ? k : 'default'; } catch { return 'default'; } };
