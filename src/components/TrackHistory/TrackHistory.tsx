import { Text } from '@mantine/core';
import { AnimatePresence, motion } from 'framer-motion';

import TrackHistoryItem, {
    type TrackHistoryEntry,
} from './TrackHistoryItem/TrackHistoryItem';

import classes from './TrackHistory.module.css';

interface TrackHistoryProps {
    tracks: TrackHistoryEntry[] | null;
    currentTrackId?: string;
}

const TrackHistory = ({ tracks, currentTrackId }: TrackHistoryProps) => {
    const safeTracks = tracks ?? [];

    return (
        <section className={classes.container}>
            <Text className={classes.label}>RECENTLY PLAYED</Text>

            <div className={classes.list}>
                <AnimatePresence initial={false}>
                    {safeTracks.map((track) => (
                        <motion.div
                            key={`${track.trackId}-${track.playedAt}`}
                            layout
                            initial={{ opacity: 0, y: -12 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: 12 }}
                            transition={{
                                duration: 0.3,
                                ease: 'easeOut',
                            }}
                        >
                            <TrackHistoryItem
                                track={track}
                                isCurrent={track.trackId === currentTrackId}
                                isNew={false}
                            />
                        </motion.div>
                    ))}
                </AnimatePresence>
            </div>
        </section>
    );
}

export default TrackHistory;
