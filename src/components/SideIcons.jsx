import React, { useEffect, useRef } from 'react';
import { siFigma, siReact, siTypescript, siPython, siSupabase, siClaude, siNextdotjs, siPostgresql, siStorybook, siFramer, siNodedotjs, siTailwindcss } from 'simple-icons';

// Tools from the stack fall, one at a time as you scroll, into a pile at the bottom of
// the right-hand margin. The column is pinned to the viewport, so the pile builds up in
// view. Decorative: hidden from screen readers, shown only where the margin fits it,
// and already piled (no motion) for reduced-motion visitors.
const ICONS = [siFigma, siReact, siClaude, siTypescript, siPython, siSupabase, siStorybook, siNextdotjs, siPostgresql, siFramer, siNodedotjs, siTailwindcss];
const SIZE = 44;
// Resting spot in the pile for each icon: sideways offset (px) and tilt (deg), bottom up.
const REST = [[-10, -6], [12, 8], [-4, -12], [14, 5], [-12, 10], [6, -7], [-8, 4], [12, -10], [-2, 9], [10, -4], [-10, 7], [4, -9]];

const bounce = (t) => {
    const n = 7.5625, d = 2.75;
    if (t < 1 / d) return n * t * t;
    if (t < 2 / d) return n * (t -= 1.5 / d) * t + 0.75;
    if (t < 2.5 / d) return n * (t -= 2.25 / d) * t + 0.9375;
    return n * (t -= 2.625 / d) * t + 0.984375;
};

const SideIcons = () => {
    const area = useRef(null);
    const column = useRef(null);
    const pills = useRef([]);

    useEffect(() => {
        const el = area.current;
        const col = column.current;
        if (!el || !col) return undefined;
        const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        let raf = 0;
        const update = () => {
            raf = 0;
            const h = col.clientHeight;
            const rect = el.getBoundingClientRect();
            const travel = Math.max(1, rect.height - window.innerHeight);
            const p = still ? 1 : Math.min(1, Math.max(0, -rect.top / travel));
            ICONS.forEach((_, i) => {
                const node = pills.current[i];
                if (!node) return;
                const [dx, tilt] = REST[i];
                const restY = h - (i + 1) * (SIZE * 0.9) - 8;
                // Each icon gets its own slice of the scroll: the first drops almost at once.
                const start = 0.02 + (i / ICONS.length) * 0.78;
                const t = Math.min(1, Math.max(0, (p - start) / 0.07));
                const y = -SIZE - 20 + (restY + SIZE + 20) * bounce(t);
                const spin = (1 - t) * (i % 2 ? -160 : 160) + tilt * t;
                node.style.transform = `translate(${dx * t}px, ${y}px) rotate(${spin}deg)`;
                node.style.opacity = t > 0 ? '1' : '0';
            });
        };
        const onScroll = () => { if (!raf) raf = requestAnimationFrame(update); };
        update();
        window.addEventListener('scroll', onScroll, { passive: true });
        window.addEventListener('resize', onScroll);
        return () => { window.removeEventListener('scroll', onScroll); window.removeEventListener('resize', onScroll); cancelAnimationFrame(raf); };
    }, []);

    return (
        <div ref={area} className="side-icons" aria-hidden="true">
            <div ref={column} className="side-icons-col">
                {ICONS.map((i, n) => (
                    <span key={i.slug} ref={(node) => { pills.current[n] = node; }} className="side-icon" title={i.title}>
                        <svg viewBox="0 0 24 24" width="24" height="24" fill={`#${i.hex === '000000' ? '141414' : i.hex}`}><path d={i.path} /></svg>
                    </span>
                ))}
            </div>
            <style>{`
                .side-icons { position: absolute; top: 0; bottom: 0; right: 0; width: var(--gutter); pointer-events: none; z-index: 0; }
                .side-icons-col { position: sticky; top: 78px; height: calc(100vh - 78px); overflow: hidden; }
                .side-icon { position: absolute; left: 50%; top: 0; margin-left: -${SIZE / 2}px; width: ${SIZE}px; height: ${SIZE}px; display: grid; place-items: center;
                    background: #fff; border: 1px solid rgba(20,20,20,0.16); border-radius: 12px; box-shadow: 0 8px 18px -12px rgba(20,20,20,0.45); opacity: 0; will-change: transform; }
                @media (max-width: 1279px) { .side-icons { display: none; } }
            `}</style>
        </div>
    );
};

export default SideIcons;
