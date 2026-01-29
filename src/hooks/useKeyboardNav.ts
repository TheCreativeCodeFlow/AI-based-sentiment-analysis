import { useState, useCallback } from 'react';

export const useKeyboardNav = (itemIds: string[], onSelect: (id: string) => void) => {
    const [activeIndex, setActiveIndex] = useState<number>(-1);

    const handleKeyDown = useCallback((e: React.KeyboardEvent) => {
        switch (e.key) {
            case 'ArrowDown':
            case 'ArrowRight':
                e.preventDefault();
                setActiveIndex(prev => (prev + 1) % itemIds.length);
                break;
            case 'ArrowUp':
            case 'ArrowLeft':
                e.preventDefault();
                setActiveIndex(prev => (prev - 1 + itemIds.length) % itemIds.length);
                break;
            case 'Enter':
            case ' ':
                e.preventDefault();
                if (activeIndex >= 0 && activeIndex < itemIds.length) {
                    onSelect(itemIds[activeIndex]);
                }
                break;
            case 'Home':
                e.preventDefault();
                setActiveIndex(0);
                break;
            case 'End':
                e.preventDefault();
                setActiveIndex(itemIds.length - 1);
                break;
        }
    }, [itemIds, activeIndex, onSelect]);

    return { activeIndex, setActiveIndex, handleKeyDown };
};
