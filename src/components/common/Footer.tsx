import React from 'react';

export const Footer: React.FC = () => {
    return (
        <footer className="bg-black text-white mt-32 rounded-t-[3rem] px-6 sm:px-12 py-16 sm:py-24">
            <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12 sm:gap-8">
                <div className="col-span-1 md:col-span-2 space-y-6">
                    <h3 className="font-serif italic text-4xl sm:text-5xl">Di Fátima</h3>
                    <p className="text-white/60 max-w-sm font-sans tracking-wide leading-relaxed">
                        Elegância, precisão e luxo em cada detalhe. Roupas e joias para uma identidade inesquecível.
                    </p>
                </div>

                <div className="space-y-6">
                    <h4 className="font-sans font-semibold tracking-wider uppercase text-sm">Navegação</h4>
                    <ul className="space-y-4 text-white/60">
                        <li><a href="#" className="hover:text-white transition-colors">Catálogo</a></li>
                        <li><a href="#" className="hover:text-white transition-colors">A Marca</a></li>
                        <li><a href="#" className="hover:text-white transition-colors">Joias</a></li>
                        <li><a href="#" className="hover:text-white transition-colors">Roupas</a></li>
                    </ul>
                </div>

                <div className="space-y-6">
                    <h4 className="font-sans font-semibold tracking-wider uppercase text-sm">Suporte</h4>
                    <ul className="space-y-4 text-white/60">
                        <li><a href="#" className="hover:text-white transition-colors">Contato</a></li>
                        <li><a href="#" className="hover:text-white transition-colors">FAQ</a></li>
                        <li><a href="#" className="hover:text-white transition-colors">Privacidade</a></li>
                    </ul>
                </div>
            </div>

            <div className="max-w-7xl mx-auto mt-24 pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between text-white/40 text-sm">
                <p>&copy; {new Date().getFullYear()} Di Fátima. Todos os direitos reservados.</p>
                <div className="font-mono mt-4 sm:mt-0 flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-green-500"></span>
                    System Status: Optimal
                </div>
            </div>
        </footer>
    );
};
