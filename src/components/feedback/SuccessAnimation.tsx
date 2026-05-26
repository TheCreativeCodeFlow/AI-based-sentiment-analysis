import React, { useEffect, useState } from 'react';
import { clsx } from 'clsx';
import { Check } from 'lucide-react';
import { ANIMATIONS } from '../../utils/design-tokens';

interface SuccessAnimationProps {
    onComplete?: () => void;
    className?: string;
}

export const SuccessAnimation: React.FC<SuccessAnimationProps> = ({ onComplete, className }) => {
    const [stage, setStage] = useState(0);

    useEffect(() => {
        const t1 = setTimeout(() => setStage(1), 100);
        const t2 = setTimeout(() => setStage(2), 600);
        const t3 = setTimeout(() => onComplete?.(), 1500);

        return () => {
            clearTimeout(t1);
            clearTimeout(t2);
            clearTimeout(t3);
        };
    }, [onComplete]);

    return (
        <div className={clsx("flex items-center justify-center", className)}>
            <div
                className={clsx(
                    "relative flex items-center justify-center bg-green-500 rounded-full transition-all ease-out",
                    stage === 0 ? "w-0 h-0 opacity-0" : "w-12 h-12 opacity-100",
                    stage === 2 && "scale-110"
                )}
                style={{ transitionDuration: `${ANIMATIONS.transition}ms` }}
            >
                <Check
                    className={clsx(
                        "text-white transition-all",
                        stage < 1 ? "w-0 h-0 opacity-0" : "w-6 h-6 opacity-100"
                    )}
                    style={{ transitionDuration: `${ANIMATIONS.fadeIn}ms` }}
                />
            </div>
        </div>
    );
};
