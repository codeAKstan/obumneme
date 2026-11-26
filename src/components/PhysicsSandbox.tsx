import React, { useEffect, useRef, useState } from 'react';
import Matter from 'matter-js';
import { SITE_DATA } from '../data';
import { Sparkles, RotateCcw } from 'lucide-react';

export const PhysicsSandbox: React.FC = () => {
  const sceneRef = useRef<HTMLDivElement>(null);
  const engineRef = useRef<Matter.Engine | null>(null);
  const runnerRef = useRef<Matter.Runner | null>(null);
  const [items, setItems] = useState<Array<{ id: number; label: string; color: string; img: string; x: number; y: number; angle: number }>>([]);
  const bodiesRef = useRef<Map<number, Matter.Body>>(new Map());

  const initPhysics = () => {
    if (!sceneRef.current) return;

    // Clean up existing
    if (runnerRef.current) Matter.Runner.stop(runnerRef.current);
    if (engineRef.current) Matter.World.clear(engineRef.current.world, false);

    const { Engine, World, Bodies, Mouse, MouseConstraint, Runner } = Matter;

    const width = sceneRef.current.clientWidth;
    const isMobile = width < 640;
    const height = isMobile ? 380 : 480;

    const engine = Engine.create({
      gravity: { x: 0, y: 0.8, scale: 0.001 }
    });
    engineRef.current = engine;

    // Boundaries
    const wallOptions = { isStatic: true, render: { visible: false } };
    const ground = Bodies.rectangle(width / 2, height + 30, width * 2, 60, wallOptions);
    const leftWall = Bodies.rectangle(-30, height / 2, 60, height * 2, wallOptions);
    const rightWall = Bodies.rectangle(width + 30, height / 2, 60, height * 2, wallOptions);

    World.add(engine.world, [ground, leftWall, rightWall]);

    // Create physics bodies for each sticker
    const newItems: typeof items = [];
    bodiesRef.current.clear();

    const cardWidth = isMobile ? 112 : 140;
    const cardHeight = isMobile ? 44 : 54;

    SITE_DATA.physicsStickers.forEach((st, idx) => {
      const x = (width / (SITE_DATA.physicsStickers.length + 1)) * (idx + 1) + (Math.random() * 30 - 15);
      const y = Math.random() * -250 - 40;

      const body = Bodies.rectangle(x, y, cardWidth, cardHeight, {
        chamfer: { radius: isMobile ? 18 : 24 },
        restitution: 0.6,
        friction: 0.1,
        frictionAir: 0.02,
        angle: (Math.random() - 0.5) * 0.8,
      });

      bodiesRef.current.set(st.id, body);
      World.add(engine.world, body);

      newItems.push({
        id: st.id,
        label: st.label,
        color: st.color,
        img: st.img,
        x,
        y,
        angle: body.angle,
      });
    });

    setItems(newItems);

    // Mouse constraint for dragging
    const mouse = Mouse.create(sceneRef.current);
    const mouseConstraint = MouseConstraint.create(engine, {
      mouse,
      constraint: {
        stiffness: 0.2,
        render: { visible: false },
      },
    });

    World.add(engine.world, mouseConstraint);

    const runner = Runner.create();
    runnerRef.current = runner;
    Runner.run(runner, engine);

    // Sync bodies to React state on animation frame
    let animId: number;
    const updateLoop = () => {
      setItems((prev) =>
        prev.map((item) => {
          const body = bodiesRef.current.get(item.id);
          if (!body) return item;
          return {
            ...item,
            x: body.position.x,
            y: body.position.y,
            angle: body.angle,
          };
        })
      );
      animId = requestAnimationFrame(updateLoop);
    };
    animId = requestAnimationFrame(updateLoop);

    return () => {
      cancelAnimationFrame(animId);
      Runner.stop(runner);
      Engine.clear(engine);
    };
  };

  useEffect(() => {
    const cleanup = initPhysics();
    return () => cleanup && cleanup();
  }, []);

  return (
    <section className="relative py-20 px-4 sm:px-8 max-w-7xl mx-auto overflow-hidden">
      {/* Sandbox Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-8">
        <div>
          <div className="flex items-center gap-2 mb-2">
            <span className="w-2 h-2 rounded-full bg-yellow-400" />
            <span className="text-xs font-mono uppercase tracking-widest text-neutral-400">
              Interactive Physics Body
            </span>
          </div>
          <h3
            className="text-3xl sm:text-5xl font-black uppercase text-white"
            style={{ fontFamily: '"Mango Grotesque", sans-serif' }}
          >
            Drag, Throw & Play with Skills
          </h3>
        </div>

        <button
          onClick={initPhysics}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 hover:bg-white text-neutral-300 hover:text-black border border-white/10 text-xs font-semibold transition-all duration-300 group"
        >
          <RotateCcw className="w-3.5 h-3.5 group-hover:-rotate-90 transition-transform" />
          <span>Reset Gravity</span>
        </button>
      </div>

      {/* Physics Container Box */}
      <div
        ref={sceneRef}
        className="relative w-full h-[360px] sm:h-[480px] rounded-3xl bg-neutral-950/60 border border-white/10 overflow-hidden shadow-2xl select-none cursor-grab active:cursor-grabbing backdrop-blur-md touch-none"
      >
        {/* Subtle grid background */}
        <div className="absolute inset-0 bg-noise opacity-40 pointer-events-none" />
        <div className="absolute bottom-3 sm:bottom-4 left-4 sm:left-6 text-[10px] sm:text-xs font-mono text-neutral-600 pointer-events-none">
          Click and drag any badge • Real-time 2D Rigid Body Physics (Matter.js)
        </div>

        {/* Physics stickers rendered with high-res styling */}
        {items.map((item) => (
          <div
            key={item.id}
            style={{
              position: 'absolute',
              left: `${item.x}px`,
              top: `${item.y}px`,
              transform: `translate(-50%, -50%) rotate(${item.angle}rad)`,
              width: typeof window !== 'undefined' && window.innerWidth < 640 ? '112px' : '140px',
              height: typeof window !== 'undefined' && window.innerWidth < 640 ? '44px' : '54px',
            }}
            className="flex items-center gap-2 px-2.5 sm:px-3 py-1.5 sm:py-2 rounded-full bg-[#181818] border border-white/15 shadow-[0_8px_20px_rgba(0,0,0,0.6)] pointer-events-none hover:border-white/30 transition-colors"
          >
            <div className="w-5 h-5 sm:w-7 sm:h-7 rounded-full overflow-hidden bg-black/40 flex-shrink-0 flex items-center justify-center p-0.5 border border-white/10">
              <img
                src={item.img}
                alt={item.label}
                className="w-full h-full object-contain"
                onError={(e) => {
                  (e.target as HTMLElement).style.display = 'none';
                }}
              />
            </div>
            <span className="text-[11px] sm:text-xs font-semibold text-white truncate font-sans">
              {item.label}
            </span>
          </div>
        ))}
      </div>
    </section>
  );
};
