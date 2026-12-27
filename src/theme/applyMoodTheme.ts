import type { RadioMood } from '../api/radioApi';
import { moodThemes } from './moodThemes';

export const applyMoodTheme = (mood: RadioMood | undefined): void => {
    const theme = moodThemes[mood ?? 'neutral'];

    const root = document.documentElement;

    root.style.setProperty('--color-accent', theme.accent);
    root.style.setProperty('--color-accent-hover', theme.accentHover);
    root.style.setProperty('--color-accent-muted', theme.accentMuted);
}
