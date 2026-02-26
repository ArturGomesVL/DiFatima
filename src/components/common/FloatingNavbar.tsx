import React, { useEffect, useState, useRef } from 'react';
import { ShoppingBag, Menu, Search, X } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

type ActiveState = 'none' | 'menu' | 'search' | 'cart';

export const FloatingNavbar: React.FC = () => {
    const [isScrolled, setIsScrolled] = useState(false);
    const [activeState, setActiveState] = useState<ActiveState>('none');
    const containerRef = useRef<HTMLDivElement>(null);

    // Derived state overrides
    // When active, we want to force the pill to expand even if not scrolled
    const isExpanded = activeState !== 'none';

    // Handle click outside to close
    useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
                setActiveState('none');
            }
        };

        if (isExpanded) {
            document.addEventListener('mousedown', handleClickOutside);
        }

        return () => {
            document.removeEventListener('mousedown', handleClickOutside);
        };
    }, [isExpanded]);

    useEffect(() => {
        const ctx = gsap.context(() => {
            ScrollTrigger.create({
                start: 'top -100', // Trigger after 100px of scroll downwards
                end: 99999,
                onEnter: () => setIsScrolled(true),
                onLeaveBack: () => setIsScrolled(false),
            });
        });

        return () => ctx.revert();
    }, []);

    const toggleState = (state: ActiveState) => {
        setActiveState(prev => prev === state ? 'none' : state);
    };

    // Calculate dynamic styles for the expanding liquid glass bar
    let containerClasses = "";
    if (activeState === 'none') {
        containerClasses = isScrolled
            ? "max-w-[360px] sm:max-w-[420px] h-[64px] liquid-glass-bar px-6 sm:px-8 translate-y-2 rounded-[2rem]"
            : "max-w-7xl h-[88px] bg-transparent border-transparent px-6 sm:px-12 translate-y-0 rounded-[2rem]";
    } else if (activeState === 'search') {
        containerClasses = "max-w-[500px] h-[64px] liquid-glass-bar px-6 sm:px-8 translate-y-2 rounded-[2rem]";
    } else if (activeState === 'menu') {
        containerClasses = "max-w-[90vw] sm:max-w-4xl h-[70vh] liquid-glass-bar px-8 py-8 translate-y-4 rounded-[2rem] items-start flex-col";
    } else if (activeState === 'cart') {
        containerClasses = "max-w-[90vw] sm:max-w-[450px] h-[75vh] liquid-glass-bar px-8 py-6 translate-y-4 rounded-[2rem] items-start flex-col";
    }

    const iconOffsetClasses = (isScrolled || isExpanded) ? "scale-90" : "scale-100";

    return (
        <header className="fixed top-0 left-0 w-full z-50 flex justify-center pointer-events-none transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)]">
            <div
                ref={containerRef}
                className={`pointer-events-auto flex justify-between transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] w-full overflow-hidden ${containerClasses} ${activeState === 'none' || activeState === 'search' ? 'items-center' : ''}`}
            >

                {/* TOP HEADER ROW INSIDE THE EXPANDED BOX */}
                <div className={`flex items-center justify-between w-full h-[64px] shrink-0 transition-all duration-300`}>

                    {/* MENU BUTTON */}
                    <button
                        onClick={() => toggleState('menu')}
                        className={`p-2 -ml-2 text-black hover:opacity-70 transition-all duration-500 ${iconOffsetClasses}`}
                    >
                        {activeState === 'menu' ? <X size={isScrolled || isExpanded ? 20 : 24} strokeWidth={1.5} /> : <Menu size={isScrolled || isExpanded ? 20 : 24} strokeWidth={1.5} />}
                    </button>

                    {/* CENTER LOGO & SEARCH BAR CACHE */}
                    <div className="flex flex-col items-center justify-center flex-1 transition-all duration-700 relative">
                        {/* Search Input */}
                        <div className={`absolute w-full px-4 transition-all duration-500 flex items-center ${activeState === 'search' ? 'opacity-100 translate-y-0 pointer-events-auto' : 'opacity-0 translate-y-4 pointer-events-none'}`}>
                            <input
                                type="text"
                                placeholder="Buscar coleções, materiais..."
                                className="w-full bg-transparent border-b border-black/20 outline-none pb-1 font-sans text-sm text-center placeholder:text-black/40 focus:border-black transition-colors"
                            />
                        </div>

                        {/* Logo */}
                        <span
                            className={`font-serif italic font-semibold tracking-wide transition-all duration-500 ${isScrolled || isExpanded ? 'text-xl' : 'text-3xl'} ${activeState === 'search' ? 'opacity-0 scale-95 pointer-events-none' : 'opacity-100 scale-100 pointer-events-auto cursor-pointer'}`}
                            onClick={() => setActiveState('none')}
                        >
                            Di Fátima
                        </span>
                    </div>

                    {/* RIGHT ICONS */}
                    <div className={`flex items-center transition-all duration-500 ${(isScrolled || isExpanded) ? 'gap-2 sm:gap-4' : 'gap-4 sm:gap-6'}`}>
                        {/* SEARCH BUTTON */}
                        <button
                            onClick={() => toggleState('search')}
                            className={`p-2 text-black hover:opacity-70 transition-all duration-500 ${iconOffsetClasses}`}
                        >
                            {activeState === 'search' ? <X size={isScrolled || isExpanded ? 18 : 22} strokeWidth={1.5} /> : <Search size={isScrolled || isExpanded ? 18 : 22} strokeWidth={1.5} />}
                        </button>

                        {/* CART BUTTON */}
                        <button
                            onClick={() => toggleState('cart')}
                            className={`p-2 -mr-2 text-black hover:opacity-70 transition-all duration-500 relative ${iconOffsetClasses}`}
                        >
                            {activeState === 'cart' ? <X size={isScrolled || isExpanded ? 18 : 22} strokeWidth={1.5} /> : <ShoppingBag size={isScrolled || isExpanded ? 18 : 22} strokeWidth={1.5} />}
                            {activeState !== 'cart' && <span className="absolute top-1 right-1 w-2 h-2 bg-black rounded-full"></span>}
                        </button>
                    </div>
                </div>

                {/* MODAL CONTENTS - Fades in based on state */}

                {/* MEGA MENU CONTENT */}
                <div className={`w-full flex-1 overflow-y-auto hide-scrollbar mt-4 transition-all duration-700 delay-100 ${activeState === 'menu' ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8 hidden'}`}>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mt-8">
                        <div>
                            <h3 className="font-mono text-xs uppercase tracking-widest text-black/50 mb-6">Categorias Premium</h3>
                            <ul className="space-y-4">
                                <li><a href="#" className="font-serif italic text-4xl hover:opacity-60 transition-opacity">Vestidos</a></li>
                                <li><a href="#" className="font-serif italic text-4xl hover:opacity-60 transition-opacity">Alta Joalheria</a></li>
                                <li><a href="#" className="font-serif italic text-4xl hover:opacity-60 transition-opacity">Camisas</a></li>
                                <li><a href="#" className="font-serif italic text-4xl hover:opacity-60 transition-opacity">Alfaiataria</a></li>
                            </ul>
                        </div>
                        <div className="hidden md:block">
                            <div className="w-full h-full bg-black/5 rounded-2xl overflow-hidden relative">
                                <img src="https://images.unsplash.com/photo-1617038220319-276d3cfabe19?q=80&w=800" className="w-full h-full object-cover mix-blend-multiply opacity-80" alt="Menu visual" />
                                <div className="absolute bottom-6 left-6 text-white mix-blend-difference">
                                    <p className="font-mono text-xs uppercase tracking-widest">Nova Coleção</p>
                                    <p className="font-sans font-bold text-xl mt-1">Cinetismo Orgânico</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* CART DRAWER CONTENT */}
                <div className={`w-full flex-1 flex flex-col mt-4 overflow-hidden transition-all duration-700 delay-100 ${activeState === 'cart' ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8 hidden'}`}>
                    <div className="flex-1 overflow-y-auto hide-scrollbar pr-2 min-h-0">
                        <h3 className="font-mono text-xs uppercase tracking-widest text-black/50 mb-6 border-b border-black/10 pb-4">Sua Sacola (3)</h3>

                        <div className="space-y-6 pb-4">
                            {/* Mock Cart Item 1 */}
                            <div className="flex gap-4 items-center">
                                <div className="w-20 h-24 bg-black/5 rounded-lg overflow-hidden shrink-0">
                                    <img src="https://images.unsplash.com/photo-1599643477877-530eb83abc8e?q=80&w=200" className="w-full h-full object-cover" />
                                </div>
                                <div className="flex-1">
                                    <p className="font-serif italic text-lg leading-tight">Colar Fragmentação</p>
                                    <p className="font-mono text-xs text-black/50 mt-1">Ouro 18k</p>
                                    <p className="font-sans font-bold text-sm mt-2">R$ 12.500</p>
                                </div>
                            </div>

                            {/* Mock Cart Item 2 */}
                            <div className="flex gap-4 items-center">
                                <div className="w-20 h-24 bg-black/5 rounded-lg overflow-hidden shrink-0">
                                    <img src="https://images.unsplash.com/photo-1515347619152-6b31c0e86b02?q=80&w=200" className="w-full h-full object-cover" />
                                </div>
                                <div className="flex-1">
                                    <p className="font-serif italic text-lg leading-tight">Vestido Cinetismo</p>
                                    <p className="font-mono text-xs text-black/50 mt-1">Seda Pura, Tam M</p>
                                    <p className="font-sans font-bold text-sm mt-2">R$ 5.800</p>
                                </div>
                            </div>

                            {/* Mock Cart Item 3 to enable scroll testing */}
                            <div className="flex gap-4 items-center">
                                <div className="w-20 h-24 bg-black/5 rounded-lg overflow-hidden shrink-0">
                                    <img src="https://images.unsplash.com/photo-1617038220319-276d3cfabe19?q=80&w=200" className="w-full h-full object-cover" />
                                </div>
                                <div className="flex-1">
                                    <p className="font-serif italic text-lg leading-tight">Blusa Seda Off-White</p>
                                    <p className="font-mono text-xs text-black/50 mt-1">Tam P</p>
                                    <p className="font-sans font-bold text-sm mt-2">R$ 2.400</p>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="shrink-0 mt-4 pt-4 border-t border-black/10">
                        <div className="flex justify-between items-center mb-4">
                            <span className="font-mono text-xs uppercase tracking-widest text-black/60">Subtotal</span>
                            <span className="font-sans font-bold text-xl">R$ 20.700</span>
                        </div>
                        <button className="w-full bg-black text-white font-sans uppercase tracking-widest text-xs py-4 rounded-full hover:bg-black/80 transition-colors">
                            Finalizar Compra
                        </button>
                    </div>
                </div>

            </div>
        </header>
    );
};
