import type { RadioMood } from '../api/radioApi';

interface MoodTheme {
    accent: string;
    accentHover: string;
    accentMuted: string;
}

export const moodThemes: Record<RadioMood, MoodTheme> = {
    neutral: {
        accent: '#9b8eae',
        accentHover: '#b0a3c2',
        accentMuted: 'rgb(155 142 174 / 16%)',
    },
    energetic: {
        accent: '#c18e68',
        accentHover: '#d3a17c',
        accentMuted: 'rgb(193 142 104 / 16%)',
    },
    melancholic: {
        accent: '#8294b2',
        accentHover: '#9aabc6',
        accentMuted: 'rgb(130 148 178 / 16%)',
    },
    dark: {
        accent: '#78858d',
        accentHover: '#929fa7',
        accentMuted: 'rgb(120 133 141 / 16%)',
    },
    dreamy: {
        accent: '#aa9abd',
        accentHover: '#beafcf',
        accentMuted: 'rgb(170 154 189 / 16%)',
    },
    aggressive: {
        accent: '#b87872',
        accentHover: '#cf918a',
        accentMuted: 'rgb(184 120 114 / 16%)',
    },
    euphoric: {
        accent: '#829b91',
        accentHover: '#9bb3a8',
        accentMuted: 'rgb(130 155 145 / 16%)',
    },
    groovy: {
        accent: '#b09a72',
        accentHover: '#c5ae85',
        accentMuted: 'rgb(176 154 114 / 16%)',
    },
    hypnotic: {
        accent: '#8c91a8',
        accentHover: '#a3a8bd',
        accentMuted: 'rgb(140 145 168 / 16%)',
    },
    intimate: {
        accent: '#a18b82',
        accentHover: '#b8a198',
        accentMuted: 'rgb(161 139 130 / 16%)',
    },
};
