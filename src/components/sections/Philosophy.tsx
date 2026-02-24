import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export const Philosophy: React.FC = () => {
    const sectionRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const ctx = gsap.context(() => {
            // Parallax organic texture
            gsap.to('.parallax-bg', {
                yPercent: 20,
                ease: 'none',
                scrollTrigger: {
                    trigger: sectionRef.current,
                    start: 'top bottom',
                    end: 'bottom top',
                    scrub: true,
                },
            });

            // Split text reveal
            const words = gsap.utils.toArray('.reveal-word') as HTMLElement[];
            gsap.from(words, {
                y: 40,
                opacity: 0,
                stagger: 0.05,
                duration: 1,
                ease: 'power3.out',
                scrollTrigger: {
                    trigger: '.reveal-container',
                    start: 'top 80%',
                }
            });
        }, sectionRef);

        return () => ctx.revert();
    }, []);

    const text = "A beleza não é acidental. Ela é calculada, lapidada e eternizada. Nós construímos o luxo não como um status, mas como uma extensão da anatomia humana.";
    const words = text.split(' ');

    return (
        <section ref={sectionRef} className="relative w-full min-h-[80vh] bg-black text-white flex items-center justify-center overflow-hidden py-32">
            {/* Background organic texture */}
            <div className="parallax-bg absolute inset-0 opacity-20 pointer-events-none">
                <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--color-pastel-muted)_0%,_transparent_70%)] blur-[100px] mix-blend-overlay"></div>
            </div>

            <div className="relative z-10 max-w-5xl mx-auto px-6 sm:px-12 text-center reveal-container">
                <h2 className="font-mono text-sm uppercase tracking-[0.3em] opacity-50 mb-12">
                    Telemetria do Design
                </h2>

                <p className="font-serif italic text-[8vw] sm:text-[4vw] leading-[1.1] text-white overflow-hidden flex flex-wrap justify-center gap-x-3 gap-y-2">
                    {words.map((word, i) => (
                        <span key={i} className="overflow-hidden inline-block">
                            <span className="reveal-word inline-block">{word}</span>
                        </span>
                    ))}
                </p>

                <div className="mt-24 w-px h-24 bg-white/20 mx-auto"></div>
            </div>
        </section>
    );
};
