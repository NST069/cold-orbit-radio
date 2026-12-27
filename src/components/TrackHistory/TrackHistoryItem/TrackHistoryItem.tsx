import { Text } from '@mantine/core';
import cx from 'clsx';

import classes from './TrackHistoryItem.module.css';

export interface TrackHistoryEntry {
    trackId: string;
    artist: string;
    title: string;
    playedAt: number;
}

interface TrackHistoryItemProps {
    track: TrackHistoryEntry;
    isCurrent: boolean;
    isNew: boolean;
}

const TrackHistoryItem = ({ track, isCurrent, isNew }: TrackHistoryItemProps) => {
    const playedAt = new Date(track.playedAt).toLocaleTimeString([], {
        hour: '2-digit',
        minute: '2-digit',
    });

    return (
        <div className={cx(classes.item, {
            [classes.current]: isCurrent,
            [classes.enter]: isNew,
        })} data-track-id={track.trackId}>
            <div className={classes.info}>
                <Text className={classes.title}>{track.title}</Text>
                <Text className={classes.artist}>{track.artist}</Text>
            </div>

            <Text className={classes.time}>{playedAt}</Text>
        </div>
    );
}

export default TrackHistoryItem;