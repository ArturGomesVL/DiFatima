import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';

interface MagneticButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
    children: React.ReactNode;
    className?: string;
}

export const MagneticButton: React.FC<MagneticButtonProps> = ({ children, className = '', ...props }) => {
    const buttonRef = useRef<HTMLButtonElement>(null);

    useEffect(() => {
        const button = buttonRef.current;
        if (!button) return;

        const ctx = gsap.context(() => {
            const handleMouseMove = (e: MouseEvent) => {
                const { clientX, clientY } = e;
                const { height, width, left, top } = button.getBoundingClientRect();
                const x = clientX - (left + width / 2);
                const y = clientY - (top + height / 2);

                gsap.to(button, {
                    x: x * 0.3,
                    y: y * 0.3,
                    duration: 0.8,
                    ease: 'power3.out',
                });
            };

            const handleMouseLeave = () => {
                gsap.to(button, {
                    x: 0,
                    y: 0,
                    duration: 1,
                    ease: 'elastic.out(1, 0.3)',
                });
            };

            button.addEventListener('mousemove', handleMouseMove);
            button.addEventListener('mouseleave', handleMouseLeave);

            return () => {
                button.removeEventListener('mousemove', handleMouseMove);
                button.removeEventListener('mouseleave', handleMouseLeave);
            };
        }, buttonRef);

        return () => ctx.revert();
    }, []);

    return (
        <button
            ref={buttonRef}
            className={`relative inline-flex items-center justify-center overflow-hidden rounded-full bg-black text-white px-8 py-4 transition-transform hover:scale-105 ${className}`}
            {...props}
        >
            <span className="relative z-10 font-sans tracking-wide uppercase text-sm font-medium">
                {children}
            </span>
            <div className="absolute inset-0 bg-white/20 translate-y-full hover:translate-y-0 transition-transform duration-500 ease-out z-0 rounded-full"></div>
        </button>
    );
};
