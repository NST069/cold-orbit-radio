import { useRef, useState } from 'react';
import { ActionIcon, Group, Slider, Stack, Text } from '@mantine/core';
import {
    IconPlayerPlay,
    IconVolume,
    IconVolumeOff,
    IconLoader2,
} from '@tabler/icons-react';

import classes from './AudioPlayer.module.css';

import AudioVisualizer from '../AudioVisualizer/AudioVisualizer';

interface AudioPlayerProps {
    streamUrl?: string;
}

const AudioPlayer = ({ streamUrl }: AudioPlayerProps) => {
    const audioRef = useRef<HTMLAudioElement>(null);

    const [playing, setPlaying] = useState(false);
    const [muted, setMuted] = useState(false);
    const [volume, setVolume] = useState(70);
    const [buffering, setBuffering] = useState(false);

    const handleClick = async () => {
        const audio = audioRef.current;

        if (!audio) return;

        if (!playing) {
            try {
                await audio.play();
            } catch (error) {
                console.error('Failed to start audio stream', error);
            }

            return;
        }

        audio.muted = !audio.muted;
        setMuted(audio.muted);
    };

    const adjustVolume = (value: number) => {
        const audio = audioRef.current;

        setVolume(value);

        if (!audio) return;

        audio.volume = value / 100;

        if (value === 0) {
            audio.muted = true;
            setMuted(true);
        } else if (muted) {
            audio.muted = false;
            setMuted(false);
        }
    };

    return (
        <Group className={classes.player} gap="md" align="center">
            <audio
                ref={audioRef}
                src={streamUrl}
                onPlay={() => setPlaying(true)}
                onPause={() => setPlaying(false)}
                onEnded={() => setPlaying(false)}
                onWaiting={() => setBuffering(true)}
                onCanPlay={() => setBuffering(false)}
                onError={() => {
                    setPlaying(false);
                    setBuffering(false);
                }}
            />

            <ActionIcon
                variant="subtle"
                color="gray"
                size="xl"
                onClick={handleClick}
                disabled={!streamUrl}
                aria-label={!playing ? 'Start radio' : muted ? 'Unmute' : 'Mute'}
            >
                {!playing ? (
                    <IconPlayerPlay size={22} />
                ) : muted ? (
                    <IconVolumeOff size={22} />
                ) : (
                    <IconVolume size={22} />
                )}
            </ActionIcon>

            {!playing ? (
                <Stack gap={2} className={classes.prompt}>
                    <Text className={classes.promptTitle}>Click play to listen</Text>
                    <Text className={classes.promptDescription}>
                        Live broadcast from Cold Orbit Radio
                    </Text>
                </Stack>
            ) : (
                <>
                    {buffering && <IconLoader2 className={classes.spinner} size={20} />}

                    <Slider
                        className={classes.volume}
                        min={0}
                        max={100}
                        value={volume}
                        onChange={adjustVolume}
                        disabled={!streamUrl || !playing}
                        aria-label="Volume"
                        classNames={{
                            track: classes.sliderTrack,
                            bar: classes.sliderBar,
                            thumb: classes.sliderThumb,
                        }}
                    />

                    <AudioVisualizer
                        playing={playing}
                        muted={muted}
                    />
                </>
            )}
        </Group>
    );
}

export default AudioPlayer;
