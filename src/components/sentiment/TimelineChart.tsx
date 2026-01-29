import React from 'react';
import {
    Chart as ChartJS,
    CategoryScale,
    LinearScale,
    PointElement,
    LineElement,
    Title,
    Tooltip,
    Legend,
    type ChartData,
    type ChartOptions
} from 'chart.js';
import { Line } from 'react-chartjs-2';
import { clsx } from 'clsx';
import { useTheme } from '../../hooks/useTheme';

ChartJS.register(
    CategoryScale,
    LinearScale,
    PointElement,
    LineElement,
    Title,
    Tooltip,
    Legend
);

interface TimelineChartProps {
    height?: number;
    className?: string;
}

export const TimelineChart: React.FC<TimelineChartProps> = ({ height = 150, className }) => {
    const { theme } = useTheme();
    const isDark = theme === 'dark' || (theme === 'auto' && typeof window !== 'undefined' && window.matchMedia('(prefers-color-scheme: dark)').matches);

    // Mock data generation
    const labels = ['2h ago', '1h ago', '30m ago', '15m ago', 'Just now'];

    const data: ChartData<'line'> = {
        labels,
        datasets: [
            {
                label: 'Positive',
                data: [12, 19, 15, 25, 32],
                borderColor: '#10B981',
                backgroundColor: '#10B981',
                tension: 0.4,
                pointRadius: 2,
                pointHoverRadius: 5
            },
            {
                label: 'Negative',
                data: [8, 5, 12, 8, 10],
                borderColor: '#EF4444',
                backgroundColor: '#EF4444',
                tension: 0.4,
                pointRadius: 2,
                pointHoverRadius: 5
            },
            {
                label: 'Neutral',
                data: [20, 15, 18, 12, 14],
                borderColor: '#6B7280',
                backgroundColor: '#6B7280',
                tension: 0.4,
                pointRadius: 2,
                pointHoverRadius: 5
            }
        ]
    };

    const gridColor = isDark ? 'rgba(255, 255, 255, 0.1)' : 'rgba(0, 0, 0, 0.05)';
    const textColor = isDark ? '#9CA3AF' : '#6B7280';

    const options: ChartOptions<'line'> = {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
            legend: {
                position: 'bottom' as const,
                labels: {
                    color: textColor,
                    boxWidth: 8,
                    padding: 20
                }
            },
            tooltip: {
                mode: 'index',
                intersect: false,
            },
        },
        scales: {
            x: {
                grid: {
                    color: gridColor,
                    display: false,
                },
                ticks: {
                    color: textColor,
                    font: { size: 10 }
                }
            },
            y: {
                grid: {
                    color: gridColor,
                },
                ticks: {
                    color: textColor,
                    font: { size: 10 },
                    maxTicksLimit: 5
                }
            }
        }
    };

    return (
        <div className={clsx("w-full transition-opacity duration-500 animate-fade-in", className)} style={{ height }}>
            <Line data={data} options={options} />
        </div>
    );
};
