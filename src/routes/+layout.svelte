<script lang="ts">
	import '../app.css';
	import { theme, toggleTheme } from '$lib/stores/theme';

	interface Props {
		children: import('svelte').Snippet;
	}

	let { children }: Props = $props();
	let currentTheme = $state('light');

	// Subscribe to theme changes
	$effect(() => {
		const unsubscribe = theme.subscribe((value) => {
			currentTheme = value;
		});
		return unsubscribe;
	});

	// Get icon based on current theme
	function getThemeIcon(themeValue: string) {
		return themeValue === 'dark' ? '🌙' : '☀️';
	}
</script>

<svelte:head>
	<title>Filamentum - Laravel Starter Kit with Filament</title>
</svelte:head>

<div class="app">
	<header class="header">
		<div class="header__container container">
			<a href="/" class="header__logo">
				<div class="header__icon">
					<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor">
						<path d="M12 1L1 12L12 23L23 12L12 1ZM12 4L20 12L12 20L4 12L12 4Z"/>
						<path d="M12 6L8 11C8 11 8 14 10 15.5C9 14.5 9.5 13 10.5 11.5C11.5 10 12 9 12 9C12 9 12.5 10 13.5 11.5C14.5 13 15 14.5 14 15.5C16 14 16 11 16 11L12 6Z"/>
					</svg>
				</div>
				<span class="header__title">Filamentum</span>
			</a>
			<nav class="header__nav">
				<button
					class="theme-toggle"
					onclick={toggleTheme}
					title={`Switch to ${currentTheme === 'dark' ? 'Light' : 'Dark'} Mode`}
					aria-label="Toggle theme"
				>
					<span class="theme-toggle__icon">{getThemeIcon(currentTheme)}</span>
				</button>
				<a href="https://github.com/kanekescom/filamentum" target="_blank" rel="noopener" class="nav-link">
					<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" width="20" height="20">
						<path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
					</svg>
					GitHub
				</a>
				<a href="/docs" class="btn btn-primary">
					Get Started
				</a>
			</nav>
		</div>
	</header>

	<main class="main">
		{@render children()}
	</main>

	<footer class="footer">
		<div class="container">
			<p class="footer__text">
				Built with <a href="https://laravel.com" target="_blank" rel="noopener">Laravel</a> & <a href="https://filamentphp.com" target="_blank" rel="noopener">Filament</a>
			</p>
			<p class="footer__copyright">
				© 2024 <a href="https://github.com/kanekescom" target="_blank" rel="noopener">Kanekes</a>. Released under MIT License.
			</p>
		</div>
	</footer>
</div>

<style>
	.app {
		min-height: 100vh;
		display: flex;
		flex-direction: column;
	}

	/* Header */
	.header {
		position: fixed;
		top: 0;
		left: 0;
		right: 0;
		z-index: 100;
		padding: 1rem 0;
		background: var(--header-bg, rgba(250, 250, 250, 0.8));
		backdrop-filter: blur(12px);
		border-bottom: 1px solid var(--color-border);
	}

	/* Header dark mode - System Preference */
	@media (prefers-color-scheme: dark) {
		.header {
			--header-bg: rgba(10, 10, 10, 0.8);
		}
	}

	/* Header light mode - Manual override */
	:global(:root[data-theme="light"]) .header {
		--header-bg: rgba(250, 250, 250, 0.8);
	}

	/* Header dark mode - Manual override */
	:global(:root[data-theme="dark"]) .header {
		--header-bg: rgba(10, 10, 10, 0.8);
	}

	.header__container {
		display: flex;
		align-items: center;
		justify-content: space-between;
	}

	.header__logo {
		display: flex;
		align-items: center;
		gap: 0.75rem;
		text-decoration: none;
		color: var(--color-text);
	}

	.header__icon {
		width: 36px;
		height: 36px;
		background: linear-gradient(135deg, var(--color-primary), var(--color-accent-purple));
		border-radius: 10px;
		display: flex;
		align-items: center;
		justify-content: center;
		box-shadow: 0 4px 12px rgba(99, 102, 241, 0.25);
	}

	.header__icon svg {
		width: 20px;
		height: 20px;
		color: white;
	}

	.header__title {
		font-size: 1.25rem;
		font-weight: 600;
		background: linear-gradient(135deg, var(--color-primary), var(--color-accent-purple));
		-webkit-background-clip: text;
		-webkit-text-fill-color: transparent;
		background-clip: text;
	}

	.header__nav {
		display: flex;
		align-items: center;
		gap: 0.5rem;
	}

	.theme-toggle {
		display: inline-flex;
		align-items: center;
		justify-content: center;
		padding: 0.5rem 0.75rem;
		font-size: 0.875rem;
		font-weight: 500;
		color: var(--color-text-muted);
		background: transparent;
		border: 1px solid var(--color-border);
		border-radius: var(--radius-full);
		cursor: pointer;
		transition: all var(--transition-normal);
	}

	.theme-toggle:hover {
		color: var(--color-primary);
		border-color: var(--color-primary);
		background: rgba(99, 102, 241, 0.1);
	}

	.theme-toggle__icon {
		font-size: 1.125rem;
		line-height: 1;
	}

	.nav-link {
		display: inline-flex;
		align-items: center;
		gap: 0.375rem;
		padding: 0.5rem 1rem;
		font-size: 0.875rem;
		font-weight: 500;
		color: var(--color-text-muted);
		border-radius: var(--radius-full);
		transition: all var(--transition-normal);
	}

	.nav-link:hover {
		color: var(--color-primary);
		background: rgba(99, 102, 241, 0.1);
	}

	/* Main */
	.main {
		flex: 1;
		padding-top: 4.5rem;
	}

	/* Footer */
	.footer {
		padding: 2rem 0;
		text-align: center;
		border-top: 1px solid var(--color-border);
	}

	.footer__text {
		font-size: 0.875rem;
		color: var(--color-text-muted);
		margin-bottom: 0.5rem;
	}

	.footer__text a {
		color: var(--color-primary);
	}

	.footer__copyright {
		font-size: 0.75rem;
		color: var(--color-text-muted);
	}

	.footer__copyright a {
		color: var(--color-primary);
	}

	/* Mobile */
	@media (max-width: 768px) {
		.header__container {
			padding: 0 1rem;
		}

		.header__title {
			font-size: 1.1rem;
		}

		.header__nav {
			gap: 0.375rem;
		}

		.theme-toggle {
			padding: 0.5rem;
			min-width: auto;
		}

		.theme-toggle__icon {
			font-size: 1.125rem;
		}

		.nav-link {
			padding: 0.5rem;
			font-size: 0;
		}

		.nav-link svg {
			display: block;
			width: 18px;
			height: 18px;
		}

		.btn-primary {
			padding: 0.5rem 0.875rem;
			font-size: 0.75rem;
		}
	}

	@media (max-width: 480px) {
		.header__icon {
			width: 32px;
			height: 32px;
		}

		.header__icon svg {
			width: 18px;
			height: 18px;
		}

		.header__title {
			font-size: 1rem;
		}
	}
</style>
