import { Stack, Text } from '@mantine/core';
import { useMediaQuery } from '@mantine/hooks';
import { AnimatePresence, motion } from 'framer-motion';

import DjPost from './DjPost/DjPost';
import classes from './DjFeed.module.css';

import { useDjFeed } from '../../hooks/useDjFeed';

const DjFeed = () => {
    const { posts, loading, error } = useDjFeed();
    const isMobile = useMediaQuery('(max-width: 768px)');
    const visiblePosts = posts.slice(0, isMobile ? 3 : 4);

    if (visiblePosts.length === 0) {
        return <Text className={classes.empty}>No posts yet.</Text>;
    }

    if (error) {
        return <Text className={classes.empty}>Unable to load DJ feed.</Text>;
    }

    if (loading && posts.length === 0) {
        return <Text className={classes.empty}>Loading DJ feed...</Text>;
    }

    if (posts.length === 0) {
        return <Text className={classes.empty}>No posts yet.</Text>;
    }

    return (
        <Stack gap={0} className={classes.feed}>
            <AnimatePresence initial={false}>
                {visiblePosts.map((post) => (
                    <motion.div
                        key={`${post.id}-${post.created_at}`}
                        layout
                        initial={{ opacity: 0, y: -12 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 12 }}
                        transition={{ duration: 0.3, ease: 'easeOut' }}
                    >
                        <DjPost
                            key={post.id}
                            post={{
                                id: post.id,
                                content: post.content,
                                created_at: post.created_at,
                                tags: post.tags,
                            }}
                        />
                    </motion.div>
                ))}
            </AnimatePresence>
        </Stack>
    );
};

export default DjFeed;
