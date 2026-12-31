import {
    useCallback,
    useEffect,
    useRef,
    useState,
} from 'react';

import {
    fetchNowPlaying,
    NowPlaying,
    fetchRadioInfo,
    RadioInfo,
    fetchHistory,
    TrackInfo,
} from '../api/radioApi';

const RADIO_CLOSED = process.env.REACT_APP_RADIO_CLOSED === 'true';

interface RadioData {
    nowPlaying: NowPlaying | null;
    radioInfo: RadioInfo | null;
    playbackHistory: TrackInfo[] | null;
}

interface UseRadioResult extends RadioData {
    loading: boolean;
    error: Error | null;
    refresh: () => Promise<void>;
}

const initialData: RadioData = {
    nowPlaying: null,
    radioInfo: null,
    playbackHistory: null,
};

export function useRadio(): UseRadioResult {
    const [data, setData] = useState<RadioData>(initialData);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<Error | null>(null);

    const inFlight = useRef(false);
    const hasLoaded = useRef(false);

    const refresh = useCallback(async () => {
        if (inFlight.current) return;

        inFlight.current = true;

        if (!hasLoaded.current) {
            setLoading(true);
        }

        try {
            setError(null);

            const [
                nowPlaying,
                radioInfo,
                playbackHistory,
            ] = await Promise.all([
                fetchNowPlaying(),
                fetchRadioInfo(),
                fetchHistory(),
            ]);

            setData({
                nowPlaying,
                radioInfo,
                playbackHistory,
            });

            hasLoaded.current = true;
        } catch (error) {
            setError(
                error instanceof Error
                    ? error
                    : new Error('Unknown error')
            );
        } finally {
            inFlight.current = false;
            setLoading(false);
        }
    }, []);

    useEffect(() => {
        if (RADIO_CLOSED) {
            setLoading(false);
            return;
        }

        refresh();

        const interval = setInterval(refresh, 10_000);

        return () => clearInterval(interval);
    }, [refresh]);

    return {
        ...data,
        loading,
        error,
        refresh,
    };
}
