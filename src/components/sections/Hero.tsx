import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';

export const Hero: React.FC = () => {
    const containerRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const ctx = gsap.context(() => {
            gsap.from('.hero-text', {
                y: 100,
                opacity: 0,
                duration: 1.5,
                stagger: 0.2,
                ease: 'power4.out',
                delay: 0.2,
            });

            gsap.to('.hero-bg', {
                scale: 1.05,
                duration: 10,
                ease: 'none',
                repeat: -1,
                yoyo: true,
            });
        }, containerRef);

        return () => ctx.revert();
    }, []);

    return (
        <section
            ref={containerRef}
            className="relative w-full h-[100dvh] bg-[var(--color-pastel-glow)] overflow-hidden flex items-end pb-24 px-6 sm:px-12"
        >
            {/* Background visual abstraction */}
            <div className="hero-bg absolute inset-0 z-0">
                <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent"></div>
                {/* Placeholder for editorial imagery. For now, a subtle deep gradient overlay */}
                <div className="w-full h-full bg-[radial-gradient(circle_at_top_right,_var(--color-pastel-muted)_0%,_transparent_60%)] opacity-50"></div>
            </div>

            {/* Composition: bottom-left aligned, massive typographic contrast */}
            <div className="relative z-10 max-w-7xl w-full mx-auto">
                <div className="overflow-hidden">
                    <p className="hero-text font-mono text-xs uppercase tracking-[0.2em] mb-4 opacity-70">
                        Nova Coleção — 2026
                    </p>
                </div>
                <div className="flex flex-col">
                    <div className="overflow-hidden leading-[0.9]">
                        <h1 className="hero-text font-sans font-bold text-[12vw] sm:text-[8vw] tracking-tighter uppercase">
                            A Essência
                        </h1>
                    </div>
                    <div className="overflow-hidden leading-[0.9]">
                        <h1 className="hero-text font-serif italic text-[14vw] sm:text-[10vw] pr-4 text-black/90">
                            do Luxo
                        </h1>
                    </div>
                </div>

                <div className="overflow-hidden mt-8">
                    <p className="hero-text max-w-md font-sans text-sm sm:text-base leading-relaxed text-black/70">
                        Descubra a fusão perfeita entre a vanguarda comercial e a tradição artesanal. Roupas e joias concebidas para elevar sua identidade.
                    </p>
                </div>
            </div>
        </section>
    );
};
