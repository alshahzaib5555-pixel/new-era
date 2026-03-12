import { useEffect, useRef } from 'react';
import gsap from 'gsap';

export default function CustomCursor() {
    const cursorRef = useRef<HTMLDivElement>(null);
    const cursorDotRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const cursor = cursorRef.current;
        const cursorDot = cursorDotRef.current;

        if (!cursor || !cursorDot) return;

        let mouseX = window.innerWidth / 2;
        let mouseY = window.innerHeight / 2;

        let cursorX = mouseX;
        let cursorY = mouseY;

        // Follow mouse
        const onMouseMove = (e: MouseEvent) => {
            mouseX = e.clientX;
            mouseY = e.clientY;

            // Instantly move the small dot
            gsap.set(cursorDot, {
                x: mouseX,
                y: mouseY,
            });
        };

        // Smoothly move the outer circle
        const render = () => {
            cursorX += (mouseX - cursorX) * 0.15;
            cursorY += (mouseY - cursorY) * 0.15;

            gsap.set(cursor, {
                x: cursorX,
                y: cursorY,
            });

            requestAnimationFrame(render);
        };

        window.addEventListener('mousemove', onMouseMove);
        requestAnimationFrame(render);

        const onMouseOver = (e: MouseEvent) => {
            const target = e.target as HTMLElement;
            if (target.closest('a, button, input, .interactable, .glass-card')) {
                gsap.to(cursor, { scale: 2.5, opacity: 0.2, backgroundColor: 'var(--gold)', duration: 0.4, ease: 'power2.out' });
                gsap.to(cursorDot, { scale: 3, opacity: 0.5, duration: 0.4, ease: 'power2.out' });
            }
        };

        const onMouseOut = (e: MouseEvent) => {
            const target = e.target as HTMLElement;
            if (target.closest('a, button, input, .interactable, .glass-card')) {
                gsap.to(cursor, { scale: 1, opacity: 1, backgroundColor: 'transparent', duration: 0.4, ease: 'power2.out' });
                gsap.to(cursorDot, { scale: 1, opacity: 1, duration: 0.4, ease: 'power2.out' });
            }
        };

        document.body.addEventListener('mouseover', onMouseOver);
        document.body.addEventListener('mouseout', onMouseOut);

        // Hide default cursor
        document.body.style.cursor = 'none';

        return () => {
            window.removeEventListener('mousemove', onMouseMove);
            document.body.removeEventListener('mouseover', onMouseOver);
            document.body.removeEventListener('mouseout', onMouseOut);
            document.body.style.cursor = 'auto';
        };
    }, []);

    return (
        <>
            <div
                ref={cursorRef}
                className="fixed top-0 left-0 w-10 h-10 border border-[var(--gold)]/30 rounded-full pointer-events-none z-[9999] -ml-5 -mt-5"
                style={{ boxShadow: '0 0 20px rgba(255, 215, 0, 0.2)' }}
            ></div>
            <div
                ref={cursorDotRef}
                className="fixed top-0 left-0 w-2 h-2 bg-[var(--gold)] rounded-full pointer-events-none z-[9999] -ml-1 -mt-1 shadow-[0_0_10px_rgba(255,215,0,0.8)]"
            ></div>
        </>
    );
}
