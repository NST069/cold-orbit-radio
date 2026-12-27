import { useMemo } from 'react';
import classes from './AudioVisualizer.module.css';

interface AudioVisualizerProps {
    playing: boolean;
    muted: boolean;
}

const BAR_COUNT = 28;

const AudioVisualizer = ({ playing, muted }: AudioVisualizerProps) => {
    const bars = useMemo(
        () =>
            Array.from({ length: BAR_COUNT }, (_, index) => ({
                id: index,
                height: 12 + Math.random() * 32,
                duration: 350 + Math.random() * 650,
                delay: Math.random() * 500,
            })),
        []
    );

    const active = playing && !muted;

    return (
        <div
            className={`${classes.visualizer} ${active ? classes.active : ''}`}
            aria-hidden="true"
        >
            {bars.map((bar) => (
                <span
                    key={bar.id}
                    className={classes.bar}
                    style={{
                        height: `${bar.height}px`,
                        animationDuration: `${bar.duration}ms`,
                        animationDelay: `${bar.delay}ms`,
                    }}
                />
            ))}
        </div>
    );
};

export default AudioVisualizer;
