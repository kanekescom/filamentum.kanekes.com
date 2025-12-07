import { writable } from 'svelte/store';
import { browser } from '$app/environment';

type Theme = 'light' | 'dark';

// Get initial theme from localStorage or device preference
function getInitialTheme(): Theme {
    if (browser) {
        const stored = localStorage.getItem('theme') as Theme | null;
        if (stored && ['light', 'dark'].includes(stored)) {
            return stored;
        }
        // Default to device preference
        return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
    }
    return 'light';
}

// Create the theme store
export const theme = writable<Theme>(getInitialTheme());

// Apply theme to document
function applyTheme(themeValue: Theme) {
    if (!browser) return;

    const root = document.documentElement;
    root.setAttribute('data-theme', themeValue);

    // Persist to localStorage
    localStorage.setItem('theme', themeValue);
}

// Subscribe to theme changes
if (browser) {
    theme.subscribe(applyTheme);
}

// Toggle between light and dark
export function toggleTheme() {
    theme.update(current => current === 'light' ? 'dark' : 'light');
}

// Set specific theme
export function setTheme(newTheme: Theme) {
    theme.set(newTheme);
}
