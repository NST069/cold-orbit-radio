import { useEffect, useState } from 'react';
import {
    Box,
    Container,
    Stack,
    Text,
} from '@mantine/core';

import classes from './App.module.css';
import { applyMoodTheme } from './theme/applyMoodTheme';

import { useRadio } from './hooks/useRadio';
import { usePageTitle } from './hooks/usePageTitle';
import type { TrackInfo } from './api/radioApi';

import NowPlaying, {
    type RadioStatus
} from './components/NowPlaying/NowPlaying';
import AudioPlayer from './components/AudioPlayer/AudioPlayer';
import TrackHistory from './components/TrackHistory/TrackHistory';
import RadioClosed from './components/RadioClosed/RadioClosed';
import Header from './components/Header/Header';
import DjFeed from './components/DjFeed/DjFeed';

const radioStatus: RadioStatus = 'playing';
const RADIO_CLOSED = process.env.REACT_APP_RADIO_CLOSED === 'true';

const streamUrl = process.env.REACT_APP_RADIOSTREAM_ENDPOINT;

const App = () => {
    const {
        nowPlaying,
        radioInfo,
        playbackHistory,
        playbackHistory,
        loading,
    } = useRadio();

    usePageTitle(
        nowPlaying?.performer,
        nowPlaying?.title
    );

    const [syncedHistory, setSyncedHistory] = useState<TrackInfo[] | null>(null);

    useEffect(() => {
        if (!nowPlaying?.id || !playbackHistory?.length) return;

        if (playbackHistory[0].trackId !== nowPlaying.id) return;

        setSyncedHistory(playbackHistory);
    }, [nowPlaying?.id, playbackHistory]);

    useEffect(() => {
        applyMoodTheme(radioInfo?.mood);
    }, [radioInfo?.mood]);

    return (
        <Box className={classes.page}>
            <Container size={1600} className={classes.container}>
                <Header
                    listeners={radioInfo?.listeners}
                    loading={loading}
                />

                {RADIO_CLOSED
                    ? <RadioClosed />
                    : <Box className={classes.layout}>
                        <Stack gap="xl" className={classes.main}>
                            <NowPlaying
                                status={radioStatus}
                                track={nowPlaying}
                            />

                            <AudioPlayer streamUrl={streamUrl} />

                            <TrackHistory tracks={syncedHistory} currentTrackId={nowPlaying?.id} />
                        </Stack>

                        <Box component="aside" className={classes.sidebar}>
                            <Text className={classes.sectionLabel}>
                                DJ FEED
                            </Text>

                            <DjFeed />
                        </Box>
                    </Box>
                }
            </Container>
        </Box>
    );
}

export default App;
