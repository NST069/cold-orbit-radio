import { Anchor, Group, Image, Loader, Text } from '@mantine/core';

import logo from '../../assets/coradio_2026_transparent.svg';
import telegramLogo from '../../assets/telegram-svgrepo-com.svg';

import classes from './Header.module.css';

const TELEGRAM_URL = 'https://t.me/co_radio';

interface HeaderProps {
    listeners?: number;
    loading?: boolean;
}

const getListenerLabel = (count: number): string => {
    return `LISTENER${count % 10 !== 1 || count % 100 === 11 ? 'S' : ''}`;
}

const Header = ({
    listeners = 0,
    loading = false,
}: HeaderProps) => {
    return (
        <header className={classes.header}>
            <Group align="center" gap={25} className={classes.brand}>
                <Image
                    src={logo}
                    alt="Cold Orbit Radio"
                    fit="contain"
                    draggable={false}
                    onContextMenu={(event) => event.preventDefault()}
                    className={classes.logo}
                />

                <Text className={classes.radioLabel}>
                    RADIO
                </Text>
            </Group>

            <Group align="center" gap={25} className={classes.actions}>
                <Group align="center" gap={8}>
                    {loading && (
                        <Loader
                            size={13}
                            color="dimmed"
                            aria-label="Updating listener count"
                        />
                    )}

                    <Text className={classes.listeners}>
                        {listeners} {getListenerLabel(listeners)}
                    </Text>
                </Group>

                <Anchor
                    href={TELEGRAM_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={classes.telegram}
                    aria-label="Cold Orbit Radio on Telegram"
                >
                    <img
                        src={telegramLogo}
                        alt=""
                        aria-hidden="true"
                    />
                </Anchor>
            </Group>
        </header>
    );
};

export default Header;
