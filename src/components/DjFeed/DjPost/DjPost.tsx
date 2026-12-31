import { Divider, Group, Stack, Text } from '@mantine/core';
import { IconMusic } from '@tabler/icons-react';

import classes from './DjPost.module.css';

export interface DjPostData {
    id: string;
    content: string;
    created_at: number;
    tags: string[][];
}

interface DjPostProps {
    post: DjPostData;
}

const formatTime = (timestamp: number): string => {
    return new Date(timestamp * 1000).toLocaleTimeString([], {
        hour: '2-digit',
        minute: '2-digit',
    });
}

const getTagValues = (tags: string[][], name: string): string[] => {
    return tags
        .filter(([key]) => key === name)
        .map(([, ...values]) => values.join(' '))
        .filter(Boolean);
}

const DjPost = ({ post }: DjPostProps) => {
    const tracks = getTagValues(post.tags, 'track');
    const topics = getTagValues(post.tags, 't');

    return (
        <article className={classes.post}>
            <Stack gap={14}>
                <Group justify="space-between" align="center">
                    <Text className={classes.author}>
                        COLD ORBIT RADIO
                    </Text>

                    <Text className={classes.time}>
                        {formatTime(post.created_at)}
                    </Text>
                </Group>

                <Text className={classes.content}>
                    {post.content}
                </Text>

                {tracks.map((track, index) => (
                    <Group key={`${track}-${index}`} gap={8} wrap="nowrap">
                        <IconMusic
                            size={14}
                            className={classes.trackIcon}
                        />

                        <Text className={classes.track} lineClamp={2}>
                            {track}
                        </Text>
                    </Group>
                ))}

                {topics.length > 0 && (
                    <Group gap={8}>
                        {topics.map((topic, index) => (
                            <Text
                                key={`${topic}-${index}`}
                                className={classes.topic}
                            >
                                #{topic}
                            </Text>
                        ))}
                    </Group>
                )}
            </Stack>

            <Divider className={classes.divider} />
        </article>
    );
};

export default DjPost;
