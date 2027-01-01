import React, { useEffect, useRef } from 'react';
import { siFigma, siReact, siTypescript, siPython, siSupabase, siClaude, siNextdotjs, siPostgresql, siStorybook, siFramer, siNodedotjs, siTailwindcss } from 'simple-icons';

// A few tools from the stack drifting down the right-hand margin, starting below the hero.
// Each icon falls a little faster than the page scrolls, with a slow spin, so they read
// as falling past the content rather than scrolling with it. Decorative only: hidden
// from screen readers, off on narrow screens, and still for reduced-motion visitors.
const ICONS = [
    // side, top (% of the area below the hero), fall speed, spin (deg per 100px), size
    { i: siFigma, side: 'r', top: 2, speed: 0.32, spin: 9, size: 34 },
    { i: siReact, side: 'r', top: 6, speed: 0.22, spin: -12, size: 36 },
    { i: siClaude, side: 'r', top: 16, speed: 0.26, spin: -8, size: 32 },
    { i: siTypescript, side: 'r', top: 22, speed: 0.34, spin: 7, size: 30 },
    { i: siPython, side: 'r', top: 31, speed: 0.2, spin: 11, size: 34 },
    { i: siSupabase, side: 'r', top: 38, speed: 0.28, spin: -9, size: 32 },
    { i: siStorybook, side: 'r', top: 47, speed: 0.3, spin: 6, size: 30 },
    { i: siNextdotjs, side: 'r', top: 53, speed: 0.24, spin: 10, size: 34 },
    { i: siPostgresql, side: 'r', top: 62, speed: 0.27, spin: -11, size: 32 },
    { i: siFramer, side: 'r', top: 69, speed: 0.31, spin: 8, size: 30 },
    { i: siNodedotjs, side: 'r', top: 77, speed: 0.23, spin: 9, size: 32 },
    { i: siTailwindcss, side: 'r', top: 84, speed: 0.29, spin: -7, size: 30 },
];

const SideIcons = () => {
    const layer = useRef(null);

    useEffect(() => {
        const el = layer.current;
        if (!el || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;
        let raf = 0;
        const update = () => {
            raf = 0;
            // How far the top of this area has scrolled past the top of the viewport.
            const past = Math.max(0, -el.getBoundingClientRect().top + window.innerHeight * 0.6);
            el.style.setProperty('--fall', past.toFixed(1));
        };
        const onScroll = () => { if (!raf) raf = requestAnimationFrame(update); };
        update();
        window.addEventListener('scroll', onScroll, { passive: true });
        window.addEventListener('resize', onScroll);
        return () => { window.removeEventListener('scroll', onScroll); window.removeEventListener('resize', onScroll); cancelAnimationFrame(raf); };
    }, []);

    return (
        <div ref={layer} className="side-icons" aria-hidden="true">
            {ICONS.map(({ i, side, top, speed, spin, size }) => (
                <span
                    key={i.slug}
                    className={`side-icon side-icon-${side}`}
                    title={i.title}
                    style={{ top: `${top}%`, width: size + 14, height: size + 14, '--speed': speed, '--spin': spin / 100 }}
                >
                    <svg viewBox="0 0 24 24" width={size * 0.62} height={size * 0.62} fill={`#${i.hex === '000000' ? '141414' : i.hex}`}><path d={i.path} /></svg>
                </span>
            ))}
            <style>{`
                .side-icons { position: absolute; inset: 0; pointer-events: none; overflow: hidden; z-index: 0; --fall: 0; }
                .side-icon { position: absolute; display: grid; place-items: center; background: #fff; border: 1px solid rgba(20,20,20,0.14); border-radius: 12px;
                    box-shadow: 0 10px 22px -16px rgba(20,20,20,0.45);
                    transform: translateY(calc(var(--fall) * var(--speed) * 1px)) rotate(calc(var(--fall) * var(--spin) * 1deg));
                    opacity: calc(min(1, var(--fall) / 240)); will-change: transform; }
                /* Centred in the margin left of the content column (1,400px max, 48px padding). */
                .side-icon-l { left: calc((max((100% - 1400px) / 2, 0px) + 48px) / 2 - 24px); }
                .side-icon-r { right: calc((max((100% - 1400px) / 2, 0px) + 48px) / 2 - 24px); }
                @media (max-width: 1399px) { .side-icons { display: none; } }
                @media (max-width: 1599px) { .side-icon { width: 36px !important; height: 36px !important; border-radius: 10px; } .side-icon svg { width: 19px; height: 19px; } .side-icon-l { left: 8px; } .side-icon-r { right: 8px; } }
                @media (prefers-reduced-motion: reduce) { .side-icon { transform: none; opacity: 0.9; } }
            `}</style>
        </div>
    );
};

export default SideIcons;
