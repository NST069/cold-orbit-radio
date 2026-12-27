import { Anchor, Box, Divider, Group, Stack, Text, Title } from '@mantine/core';

import orbitLogo from '../../assets/coradio_2026_transparent_no_letters.svg';
import telegramLogo from '../../assets/telegram-svgrepo-com.svg';

import classes from './RadioClosed.module.css';

const TELEGRAM_URL = 'https://t.me/co_radio';

const RadioClosed = () => {
    return (
        <Box className={classes.page}>
            <Box className={classes.content}>
                <img
                    src={orbitLogo}
                    alt=""
                    aria-hidden="true"
                    className={classes.watermark}
                />

                <Stack align="center" gap={24} className={classes.foreground}>
                    <Text className={classes.stationName}>
                        COLD ORBIT RADIO
                    </Text>

                    <Stack align="center" gap={8}>
                        <Title order={1} className={classes.title}>
                            TRANSMISSION PAUSED
                        </Title>

                        <Text className={classes.status}>
                            MAINTENANCE MODE
                        </Text>
                    </Stack>

                    <Text className={classes.description}>
                        Radio is temporarily offline for maintenance.
                        <br />
                        Transmission will resume when station systems are ready.
                    </Text>

                    <Stack align="center" gap={16} className={classes.social}>
                        <Text className={classes.sectionLabel}>
                            STAY IN ORBIT
                        </Text>

                        <Divider className={classes.divider} />

                        <Anchor
                            href={TELEGRAM_URL}
                            target="_blank"
                            rel="noopener noreferrer"
                            className={classes.telegramLink}
                        >
                            <Group gap={10}>
                                <img
                                    src={telegramLogo}
                                    alt=""
                                    aria-hidden="true"
                                    className={classes.telegramIcon}
                                />
                                <span>TELEGRAM CHANNEL</span>
                            </Group>
                        </Anchor>
                    </Stack>

                    <Text className={classes.footer}>
                        TRANSMISSION OFFLINE
                    </Text>
                </Stack>
            </Box>
        </Box>
    );
}

export default RadioClosed;
