import React, { useEffect } from 'react';
import confetti from 'canvas-confetti';

interface ConfettiProps {
    active: boolean;
    colors?: string[];
    origin?: { x: number; y: number };
}

export const Confetti: React.FC<ConfettiProps> = ({ active, colors = ['#10B981', '#34D399', '#6EE7B7'], origin: _origin = { x: 0.5, y: 0.5 } }) => {
    useEffect(() => {
        if (active) {
            const end = Date.now() + 1500;

            const frame = () => {
                if (Date.now() > end) return;

                confetti({
                    particleCount: 2,
                    angle: 60,
                    spread: 55,
                    origin: { x: 0, y: 0.6 },
                    colors
                });

                confetti({
                    particleCount: 2,
                    angle: 120,
                    spread: 55,
                    origin: { x: 1, y: 0.6 },
                    colors
                });

                requestAnimationFrame(frame);
            };

            frame();
        }
    }, [active, colors]);

    return null; // Logic-only component for side effects
};
