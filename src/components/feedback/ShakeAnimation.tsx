import React, { useEffect, useState } from 'react';
import { clsx } from 'clsx';

interface ShakeAnimationProps {
    trigger: boolean;
    intensity?: 'low' | 'medium' | 'high';
    children: React.ReactNode;
    className?: string;
}

export const ShakeAnimation: React.FC<ShakeAnimationProps> = ({
    trigger,
    intensity = 'medium',
    children,
    className
}) => {
    const [animating, setAnimating] = useState(false);

    useEffect(() => {
        if (trigger) {
            setAnimating(true);
            const timer = setTimeout(() => setAnimating(false), 500);
            return () => clearTimeout(timer);
        }
    }, [trigger]);

    const intensityClass = {
        low: 'animate-[shake_0.4s_ease-in-out]',
        medium: 'animate-[shake_0.4s_ease-in-out_infinite]',
        high: 'animate-bounce'
    };

    return (
        <div className={clsx(
            animating && (intensity === 'high' ? intensityClass.high : "animate-shake"),
            className
        )}>
            {children}
        </div>
    );
};
