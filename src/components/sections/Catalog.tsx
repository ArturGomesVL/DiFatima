import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const products = [
    { id: 1, type: 'Vestuário', title: 'Casaco de Seda Esculpido', price: 'R$ 4.200', img: 'https://images.unsplash.com/photo-1539008835657-9e8e9680c956?q=80&w=1000' },
    { id: 2, type: 'Alta Joalheria', title: 'Colar Fragmentação de Ouro', price: 'R$ 12.500', img: 'https://images.unsplash.com/photo-1599643477877-530eb83abc8e?q=80&w=1000' },
    { id: 3, type: 'Alta Joalheria', title: 'Brinco Dourado com Cristais', price: 'R$ 100', img: '/products/brinco-dourado-cristais.png' },
    { id: 4, type: 'Vestuário', title: 'Vestido Cinetismo Preto', price: 'R$ 5.800', img: 'https://images.unsplash.com/photo-1515347619152-6b31c0e86b02?q=80&w=1000' },
    { id: 5, type: 'Alta Joalheria', title: 'Anel Obsidiana', price: 'R$ 8.900', img: 'https://images.unsplash.com/photo-1605100804763-247f66126e28?q=80&w=1000' },
];

export const Catalog: React.FC = () => {
    const containerRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const ctx = gsap.context(() => {
            const cards = gsap.utils.toArray('.catalog-card') as HTMLElement[];

            cards.forEach((card) => {
                ScrollTrigger.create({
                    trigger: card,
                    start: 'top top+=100',
                    end: 'bottom top+=100',
                    pin: true,
                    pinSpacing: false,
                    animation: gsap.to(card, {
                        scale: 0.95,
                        opacity: 0.5,
                        filter: 'blur(4px)',
                        ease: 'none',
                    }),
                    scrub: true,
                });
            });
        }, containerRef);

        return () => ctx.revert();
    }, []);

    return (
        <section ref={containerRef} className="relative w-full bg-white py-24 px-6 sm:px-12 z-20">
            <div className="max-w-4xl mx-auto">
                <div className="mb-24 flex items-end justify-between">
                    <h2 className="font-sans text-[8vw] sm:text-[4vw] font-bold uppercase leading-none tracking-tighter">
                        Acervo<br /><span className="font-serif italic text-black/60 capitalize">Premium</span>
                    </h2>
                    <p className="font-mono text-xs uppercase tracking-widest max-w-[200px] text-right mb-2">
                        Peças exclusivas, precisão cirúrgica.
                    </p>
                </div>

                <div className="space-y-[100vh] pb-[50vh]">
                    {products.map((product, i) => (
                        <div
                            key={product.id}
                            className="catalog-card relative w-full h-[70vh] rounded-[2rem] overflow-hidden bg-black/5 shadow-luxury flex items-center justify-center isolation-auto"
                            style={{ zIndex: products.length - i }}
                        >
                            <img
                                src={product.img}
                                alt={product.title}
                                className="absolute inset-0 w-full h-full object-cover opacity-80 mix-blend-multiply"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent"></div>

                            <div className="absolute bottom-0 left-0 w-full p-8 sm:p-12 text-white flex justify-between items-end">
                                <div>
                                    <p className="font-mono text-xs tracking-widest uppercase opacity-70 mb-2">{product.type}</p>
                                    <h3 className="font-serif italic text-3xl sm:text-5xl">{product.title}</h3>
                                </div>
                                <div className="text-right">
                                    <p className="font-sans font-bold text-xl">{product.price}</p>
                                    <button className="mt-4 border border-white/30 rounded-full px-6 py-2 uppercase font-mono text-xs tracking-wide hover:bg-white hover:text-black transition-colors">
                                        Adquirir
                                    </button>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};
