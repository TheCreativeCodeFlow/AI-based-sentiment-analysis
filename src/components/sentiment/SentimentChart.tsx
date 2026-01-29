import React from 'react';
import { Chart as ChartJS, ArcElement, Tooltip, Legend, type ChartData, type ChartOptions } from 'chart.js';
import { Doughnut } from 'react-chartjs-2';
import { clsx } from 'clsx';
import { useTheme } from '../../hooks/useTheme';

ChartJS.register(ArcElement, Tooltip, Legend);

interface SentimentChartProps {
    positive: number;
    negative: number;
    neutral: number;
    size?: 'sm' | 'md' | 'lg';
    className?: string;
    chartType?: 'donut' | 'bar';
}

export const SentimentChart: React.FC<SentimentChartProps> = ({
    positive,
    negative,
    neutral,
    size = 'md',
    className
}) => {
    // Hook call kept for future theme usage or consistency
    useTheme();

    const data: ChartData<'doughnut'> = {
        labels: ['Positive', 'Negative', 'Neutral'],
        datasets: [
            {
                data: [positive, negative, neutral],
                backgroundColor: [
                    '#10B981', // Green
                    '#EF4444', // Red
                    '#6B7280', // Gray
                ],
                borderWidth: 0,
                hoverOffset: 4,
            },
        ],
    };

    const options: ChartOptions<'doughnut'> = {
        cutout: '75%',
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
            legend: {
                display: false
            },
            tooltip: {
                callbacks: {
                    label: (context) => ` ${context.label}: ${context.raw}%`
                }
            }
        },
        animation: {
            animateScale: true,
            animateRotate: true
        }
    };

    const pxSize = size === 'sm' ? 120 : size === 'lg' ? 240 : 180;

    // Determine dominant sentiment for center text
    const dominant = Math.max(positive, negative, neutral);
    let centerText = '';
    let centerColor = '';

    if (dominant === positive) { centerText = `${positive}%`; centerColor = 'text-green-500'; }
    else if (dominant === negative) { centerText = `${negative}%`; centerColor = 'text-red-500'; }
    else { centerText = `${neutral}%`; centerColor = 'text-gray-500'; }

    return (
        <div className={clsx("relative flex flex-col items-center justify-center", className)} style={{ width: pxSize, height: pxSize }}>
            <Doughnut data={data} options={options} />

            {/* Center Text */}
            <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
                <span className={clsx("text-3xl font-bold", centerColor)}>{centerText}</span>
                <span className="text-xs text-gray-400 font-medium uppercase tracking-wide">Score</span>
            </div>

            {/* Custom Legend */}
            <div className="absolute -bottom-8 flex gap-3 text-xs font-medium text-gray-500 dark:text-gray-400">
                <div className="flex items-center gap-1">
                    <div className="w-2 h-2 rounded-full bg-green-500"></div> Pos
                </div>
                <div className="flex items-center gap-1">
                    <div className="w-2 h-2 rounded-full bg-red-500"></div> Neg
                </div>
                <div className="flex items-center gap-1">
                    <div className="w-2 h-2 rounded-full bg-gray-500"></div> Neu
                </div>
            </div>
        </div>
    );
};
