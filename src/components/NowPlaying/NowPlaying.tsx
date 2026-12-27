import { Skeleton, Stack, Text, Title } from '@mantine/core';

import classes from './NowPlaying.module.css';

export type RadioStatus =
    | 'playing'
    | 'closed'
    | 'unavailable'
    | 'loading';

export interface Track {
    id: string;
    performer?: string;
    title?: string;
    coverUrl?: string;
    streamUrl?: string;
}

interface NowPlayingProps {
    status: RadioStatus;
    track?: Track | null;
}

const NowPlaying = ({ status, track }: NowPlayingProps) => {
    if (status === 'loading') {
        return (
            <section className={classes.container} aria-live="polite">
                <Text className={classes.label}>NOW PLAYING</Text>

                <Stack gap="sm" mt="xl">
                    <Skeleton height={56} width="65%" />
                    <Skeleton height={24} width="35%" />
                </Stack>
            </section>
        );
    }

    if (status === 'closed') {
        return (
            <section className={classes.container} aria-live="polite">
                <Text className={classes.label}>BROADCAST</Text>

                <Title order={1} className={classes.title}>
                    Radio is offline
                </Title>

                <Text className={classes.description}>
                    Broadcast is currently not active.
                </Text>
            </section>
        );
    }

    if (status === 'unavailable') {
        return (
            <section className={classes.container} aria-live="polite">
                <Text className={classes.label}>BROADCAST</Text>

                <Title order={1} className={classes.title}>
                    Connection unavailable
                </Title>

                <Text className={classes.description}>
                    Unable to retrieve radio information. Please try again later.
                </Text>
            </section>
        );
    }

    if (!track) {
        return (
            <section className={classes.container} aria-live="polite">
                <Text className={classes.label}>NOW PLAYING</Text>

                <Title order={1} className={classes.title}>
                    Waiting for track
                </Title>

                <Text className={classes.description}>
                    Broadcast is active, but track information is unavailable.
                </Text>
            </section>
        );
    }

    return (
        <section className={classes.container} aria-live="polite">
            <Text className={classes.label}>NOW PLAYING</Text>

            <Title order={1} className={classes.title}>
                {track.title}
            </Title>

            <Text className={classes.artist}>
                {track.performer}
            </Text>
        </section>
    );
}

export default NowPlaying;
