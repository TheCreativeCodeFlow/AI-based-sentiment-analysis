import React, { useState } from 'react';
import { clsx } from 'clsx';
import { MessageSquare, Smile, Image as ImageIcon, ChevronDown } from 'lucide-react';
import type { SentimentData } from '../../types';

interface SignalBreakdownProps {
    signals: SentimentData['signals'];
    className?: string;
}

export const SignalBreakdown: React.FC<SignalBreakdownProps> = ({ signals, className }) => {
    const [expanded, setExpanded] = useState<'text' | 'emoji' | 'image' | null>('text');

    const toggle = (section: 'text' | 'emoji' | 'image') => {
        setExpanded(expanded === section ? null : section);
    };

    const sections = [
        {
            id: 'text' as const,
            title: 'Text Analysis',
            icon: MessageSquare,
            data: signals.text,
            hasData: !!signals.text
        },
        {
            id: 'emoji' as const,
            title: 'Emoji Influence',
            icon: Smile,
            data: signals.emoji,
            hasData: !!signals.emoji
        },
        {
            id: 'image' as const,
            title: 'Image Sentiment',
            icon: ImageIcon,
            data: signals.image,
            hasData: !!signals.image
        }
    ];

    return (
        <div className={clsx("flex flex-col gap-2", className)}>
            {sections.map((section) => (
                <div
                    key={section.id}
                    className={clsx(
                        "border rounded-lg overflow-hidden transition-all duration-300",
                        "border-gray-200 dark:border-gray-700",
                        !section.hasData && "opacity-50 cursor-not-allowed"
                    )}
                >
                    <button
                        onClick={() => section.hasData && toggle(section.id)}
                        disabled={!section.hasData}
                        className={clsx(
                            "w-full flex items-center justify-between p-3 bg-white dark:bg-gray-800",
                            "hover:bg-gray-50 dark:hover:bg-gray-750 transition-colors"
                        )}
                    >
                        <div className="flex items-center gap-3">
                            <section.icon className="w-4 h-4 text-gray-500" />
                            <span className="text-sm font-medium text-gray-900 dark:text-gray-100">{section.title}</span>
                            {section.hasData && (
                                <span className="text-xs px-2 py-0.5 rounded-full bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-400">
                                    {section.data!.weight}% weight
                                </span>
                            )}
                        </div>
                        {section.hasData && (
                            <ChevronDown
                                className={clsx(
                                    "w-4 h-4 text-gray-400 transition-transform duration-300",
                                    expanded === section.id && "rotate-180"
                                )}
                            />
                        )}
                    </button>

                    {section.hasData && (
                        <div
                            className={clsx(
                                "overflow-hidden transition-[max-height,opacity] duration-300 ease-in-out bg-gray-50 dark:bg-gray-900/50",
                                expanded === section.id ? "max-h-96 opacity-100" : "max-h-0 opacity-0"
                            )}
                        >
                            <div className="p-3 border-t border-gray-200 dark:border-gray-700 text-sm">
                                {section.id === 'text' && signals.text && (
                                    <div className="flex flex-col gap-2">
                                        <div className="flex items-center gap-2">
                                            <span className={clsx(
                                                "w-2 h-2 rounded-full",
                                                signals.text.sentiment === 'positive' ? "bg-green-500" :
                                                    signals.text.sentiment === 'negative' ? "bg-red-500" : "bg-gray-500"
                                            )} />
                                            <span className="capitalize font-medium">{signals.text.sentiment} Tone</span>
                                        </div>
                                        <p className="text-gray-600 dark:text-gray-400 italic">"{signals.text.sample}"</p>
                                    </div>
                                )}

                                {section.id === 'emoji' && signals.emoji && (
                                    <div className="flex flex-wrap gap-2">
                                        {signals.emoji.emojis.map((emoji, i) => (
                                            <span key={i} className="text-2xl" role="img" aria-label="emoji">{emoji}</span>
                                        ))}
                                        <div className="w-full mt-2 text-xs text-gray-500">
                                            Detected {signals.emoji.sentiment} emotion from emojis
                                        </div>
                                    </div>
                                )}

                                {section.id === 'image' && signals.image && (
                                    <div className="flex gap-3">
                                        <img
                                            src={signals.image.thumbnailUrl}
                                            alt="Analyzed content"
                                            className="w-20 h-16 object-cover rounded border dark:border-gray-700"
                                        />
                                        <div>
                                            <div className="font-medium capitalize">{signals.image.sentiment}</div>
                                            <div className="text-xs text-gray-500">Image analysis confidence: High</div>
                                        </div>
                                    </div>
                                )}
                            </div>
                        </div>
                    )}
                </div>
            ))}
        </div>
    );
};
