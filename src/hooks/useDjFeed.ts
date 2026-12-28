import { useEffect, useState } from 'react';
import type { Event } from 'nostr-tools';
import { subscribeToDjPosts } from '../api/nostrClient';

const MAX_POSTS = 10;

export function useDjFeed() {
  const [posts, setPosts] = useState<Event[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let unsubscribe: (() => void) | undefined;

    try {
      unsubscribe = subscribeToDjPosts({
        onEvent: (event) => {
          setPosts((currentPosts) => {
            if (currentPosts.some((post) => post.id === event.id)) {
              return currentPosts;
            }

            return [...currentPosts, event]
              .sort((a, b) => b.created_at - a.created_at)
              .slice(0, MAX_POSTS);
          });
        },

        onEose: () => {
          setLoading(false);
        },
        onClose: () => {
          setLoading(true);
        }
      });
    } catch (err) {
      setError(
        err instanceof Error ? err.message : 'Failed to connect to Nostr',
      );
      setLoading(false);
    }

    return () => {
      unsubscribe?.();
    };
  }, []);

  return { posts, loading, error };
}
