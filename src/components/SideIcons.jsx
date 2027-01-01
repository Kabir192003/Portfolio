import React, { useEffect, useRef } from 'react';
import { siFigma, siReact, siTypescript, siPython, siSupabase, siClaude, siNextdotjs, siPostgresql, siStorybook, siFramer, siNodedotjs, siTailwindcss } from 'simple-icons';

// Tools from the stack drop into the right-hand margin as you scroll and pile up like
// real blocks: free fall under gravity, collisions and a natural settle (matter-js).
// The column is pinned to the viewport so the pile builds in view. Decorative only:
// hidden from screen readers, shown where the margin fits it, and for reduced-motion
// visitors the pile is simply already there.
const ICONS = [siFigma, siReact, siClaude, siTypescript, siPython, siSupabase, siStorybook, siNextdotjs, siPostgresql, siFramer, siNodedotjs, siTailwindcss];
const SIZE = 44;
const MAX_BAND = 118; // widest chute the blocks pile into, centred in the margin

const SideIcons = () => {
    const area = useRef(null);
    const column = useRef(null);
    const blocks = useRef([]);

    useEffect(() => {
        const el = area.current;
        const col = column.current;
        if (!el || !col || getComputedStyle(el).display === 'none') return undefined;
        const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        let alive = true;
        let teardown = () => {};

        (async () => {
            const Matter = (await import('matter-js')).default;
            if (!alive) return;
            const { Engine, Runner, Bodies, Body, Composite, Events } = Matter;
            const engine = Engine.create({ gravity: { y: 1.1 }, enableSleeping: true });
            const runner = Runner.create();
            let walls = [];
            let BAND = MAX_BAND;
            let W = 0;
            let H = 0;

            const buildWalls = () => {
                Composite.remove(engine.world, walls);
                W = col.clientWidth;
                H = col.clientHeight;
                BAND = Math.max(SIZE + 8, Math.min(MAX_BAND, W - 16));
                const left = W / 2 - BAND / 2;
                const right = W / 2 + BAND / 2;
                walls = [
                    Bodies.rectangle(W / 2, H + 25, W * 2, 50, { isStatic: true, friction: 0.9 }),
                    Bodies.rectangle(left - 25, H / 2 - H, 50, H * 4, { isStatic: true }),
                    Bodies.rectangle(right + 25, H / 2 - H, 50, H * 4, { isStatic: true }),
                ];
                Composite.add(engine.world, walls);
                Composite.allBodies(engine.world).forEach((b) => Matter.Sleeping.set(b, false));
            };
            buildWalls();

            const bodies = [];
            const drop = (i) => {
                const x = W / 2 + ((i * 37) % (BAND - SIZE)) - (BAND - SIZE) / 2;
                const b = Bodies.rectangle(x, -SIZE - 10, SIZE, SIZE, {
                    chamfer: { radius: 11 }, restitution: 0.25, friction: 0.55, frictionAir: 0.004, density: 0.0016,
                });
                Body.setAngle(b, ((i % 5) - 2) * 0.35);
                Body.setAngularVelocity(b, (i % 2 ? -1 : 1) * 0.06);
                bodies[i] = b;
                Composite.add(engine.world, b);
                blocks.current[i].style.opacity = '1';
            };

            const draw = () => {
                bodies.forEach((b, i) => {
                    if (!b) return;
                    blocks.current[i].style.transform = `translate(${b.position.x - SIZE / 2}px, ${b.position.y - SIZE / 2}px) rotate(${b.angle}rad)`;
                });
            };
            Events.on(engine, 'afterUpdate', draw);

            if (still) {
                ICONS.forEach((_, i) => { drop(i); for (let s = 0; s < 40; s++) Engine.update(engine, 1000 / 60); });
                for (let s = 0; s < 300; s++) Engine.update(engine, 1000 / 60);
                draw();
            } else {
                Runner.run(runner, engine);
            }

            // One block per slice of scroll through the page below the hero; once dropped it stays.
            let dropped = still ? ICONS.length : 0;
            const onScroll = () => {
                const rect = el.getBoundingClientRect();
                const p = Math.min(1, Math.max(0, -rect.top / Math.max(1, rect.height - window.innerHeight)));
                const due = Math.min(ICONS.length, Math.floor(p * ICONS.length * 1.15) + (rect.top < window.innerHeight * 0.4 ? 1 : 0));
                while (dropped < due) drop(dropped++);
            };
            const onResize = () => buildWalls();
            onScroll();
            window.addEventListener('scroll', onScroll, { passive: true });
            window.addEventListener('resize', onResize);

            teardown = () => {
                window.removeEventListener('scroll', onScroll);
                window.removeEventListener('resize', onResize);
                Runner.stop(runner);
                Events.off(engine, 'afterUpdate', draw);
                Composite.clear(engine.world, false);
                Engine.clear(engine);
            };
        })();

        return () => { alive = false; teardown(); };
    }, []);

    return (
        <div ref={area} className="side-icons" aria-hidden="true">
            <div ref={column} className="side-icons-col">
                {ICONS.map((i, n) => (
                    <span key={i.slug} ref={(node) => { blocks.current[n] = node; }} className="side-icon" title={i.title}>
                        <svg viewBox="0 0 24 24" width="24" height="24" fill={`#${i.hex === '000000' ? '141414' : i.hex}`}><path d={i.path} /></svg>
                    </span>
                ))}
            </div>
            <style>{`
                .side-icons { position: absolute; top: 0; bottom: 0; right: 0; width: var(--gutter); pointer-events: none; z-index: 0; }
                .side-icons-col { position: sticky; top: 78px; height: calc(100vh - 78px); overflow: hidden; }
                .side-icon { position: absolute; left: 0; top: 0; width: ${SIZE}px; height: ${SIZE}px; display: grid; place-items: center;
                    background: #fff; border: 1px solid rgba(20,20,20,0.16); border-radius: 11px; box-shadow: 0 8px 18px -12px rgba(20,20,20,0.45); opacity: 0; will-change: transform; }
                @media (max-width: 1279px) { .side-icons { display: none; } }
            `}</style>
        </div>
    );
};

export default SideIcons;
