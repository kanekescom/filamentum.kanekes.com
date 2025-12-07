import { writable } from 'svelte/store';
import { browser } from '$app/environment';

type Theme = 'light' | 'dark' | 'system';

// Get initial theme from localStorage or default to 'system'
function getInitialTheme(): Theme {
    if (browser) {
        const stored = localStorage.getItem('theme') as Theme | null;
        if (stored && ['light', 'dark', 'system'].includes(stored)) {
            return stored;
        }
    }
    return 'system';
}

// Create the theme store
export const theme = writable<Theme>(getInitialTheme());

// Apply theme to document
function applyTheme(themeValue: Theme) {
    if (!browser) return;

    const root = document.documentElement;

    if (themeValue === 'system') {
        // Remove manual theme class and let media query handle it
        root.removeAttribute('data-theme');
    } else {
        root.setAttribute('data-theme', themeValue);
    }

    // Persist to localStorage
    localStorage.setItem('theme', themeValue);
}

// Subscribe to theme changes
if (browser) {
    theme.subscribe(applyTheme);
}

// Toggle between themes: light -> dark -> system -> light
export function toggleTheme() {
    theme.update(current => {
        switch (current) {
            case 'light':
                return 'dark';
            case 'dark':
                return 'system';
            case 'system':
            default:
                return 'light';
        }
    });
}

// Set specific theme
export function setTheme(newTheme: Theme) {
    theme.set(newTheme);
}
