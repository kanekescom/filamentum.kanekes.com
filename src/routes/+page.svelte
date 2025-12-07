<script lang="ts">
	// Feature data
	const features = [
		{
			icon: '📊',
			title: 'Dashboard',
			description: 'Built-in admin dashboard with modern UI'
		},
		{
			icon: '👥',
			title: 'User Management',
			description: 'Complete user CRUD operations'
		},
		{
			icon: '🔐',
			title: 'Role & Permissions',
			description: 'Fine-grained access control with Filament Shield'
		},
		{
			icon: '🔍',
			title: 'Laravel Telescope',
			description: 'Debug assistant for application monitoring'
		},
		{
			icon: '🐛',
			title: 'Laravel Debugbar',
			description: 'Debug toolbar for development'
		},
		{
			icon: '🐳',
			title: 'Laravel Sail',
			description: 'Docker development environment'
		},
		{
			icon: '⚡',
			title: 'Laravel Octane',
			description: 'High-performance application server'
		},
		{
			icon: '🎨',
			title: 'Filament v4',
			description: 'Beautiful admin panel & app UI framework'
		}
	];

	// Packages data
	const packages = [
		{ name: 'laravel/framework', version: 'v12', description: 'The core Laravel framework', url: 'https://github.com/laravel/framework' },
		{ name: 'filament/filament', version: 'v4', description: 'Admin panel & app UI framework', url: 'https://github.com/filamentphp/filament' },
		{ name: 'laravel/octane', version: 'v2', description: 'High-performance application server', url: 'https://github.com/laravel/octane' },
		{ name: 'laravel/sail', version: 'v1', description: 'Docker setup for Laravel', url: 'https://github.com/laravel/sail' },
		{ name: 'laravel/telescope', version: 'v5', description: 'Debug assistant for Laravel', url: 'https://github.com/laravel/telescope' },
		{ name: 'bezhansalleh/filament-shield', version: 'v4', description: 'Role & permission management', url: 'https://github.com/bezhanSalleh/filament-shield' },
		{ name: 'spatie/laravel-permission', version: 'v6', description: 'Roles and permissions', url: 'https://github.com/spatie/laravel-permission' },
		{ name: 'barryvdh/laravel-debugbar', version: 'v3', description: 'Debug bar for Laravel', url: 'https://github.com/barryvdh/laravel-debugbar' }
	];

	// Copy to clipboard function
	async function copyToClipboard(text: string, event: MouseEvent) {
		const button = event.currentTarget as HTMLButtonElement;
		try {
			await navigator.clipboard.writeText(text);
			button.classList.add('copied');
			const span = button.querySelector('span');
			if (span) span.textContent = 'Copied!';
			setTimeout(() => {
				button.classList.remove('copied');
				if (span) span.textContent = 'Copy';
			}, 2000);
		} catch (err) {
			console.error('Failed to copy:', err);
		}
	}
</script>

<!-- Hero Section -->
<section class="hero">
	<div class="section-decor">
		<div class="gradient-orb gradient-orb--hero-1"></div>
		<div class="gradient-orb gradient-orb--hero-2"></div>
		<!-- Animated floating orbs -->
		<div class="floating-orb floating-orb--1"></div>
		<div class="floating-orb floating-orb--2"></div>
		<div class="floating-orb floating-orb--3"></div>
		<div class="floating-orb floating-orb--4"></div>
		<div class="floating-orb floating-orb--5"></div>
		<!-- Shooting stars -->
		<div class="shooting-star shooting-star--1"></div>
		<div class="shooting-star shooting-star--2"></div>
		<div class="shooting-star shooting-star--3"></div>
	</div>
	<div class="container">
		<div class="hero__content animate-fade-in-up">
			<div class="hero__icon animate-float">
				<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor">
					<path d="M12 1L1 12L12 23L23 12L12 1ZM12 4L20 12L12 20L4 12L12 4Z"/>
					<path d="M12 6L8 11C8 11 8 14 10 15.5C9 14.5 9.5 13 10.5 11.5C11.5 10 12 9 12 9C12 9 12.5 10 13.5 11.5C14.5 13 15 14.5 14 15.5C16 14 16 11 16 11L12 6Z"/>
				</svg>
			</div>
			<h1 class="hero__title gradient-text">Filamentum</h1>
			<p class="hero__tagline">
				Laravel starter kit with <span class="highlight">Filament admin panel</span> and essential packages pre-installed
			</p>
			<div class="hero__actions">
				<a href="#features" class="btn btn-primary">
					<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" width="18" height="18">
						<circle cx="11" cy="11" r="8"></circle>
						<line x1="21" y1="21" x2="16.65" y2="16.65"></line>
					</svg>
					Explore
				</a>
				<a href="https://github.com/kanekescom/filamentum" target="_blank" rel="noopener" class="btn btn-secondary">
					<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" width="18" height="18">
						<path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
					</svg>
					View on GitHub
				</a>
			</div>
		</div>
	</div>
</section>

<!-- Features Section -->
<section class="features" id="features">
	<div class="section-decor">
		<div class="gradient-orb gradient-orb--features"></div>
	</div>
	<div class="container">
		<h2 class="section-title text-center">Everything You Need</h2>
		<p class="section-subtitle text-center">Pre-configured with the best tools for building modern Laravel applications</p>
		<div class="features__grid">
			{#each features as feature, i}
				<div class="feature-card card" style="animation-delay: {i * 0.05}s">
					<span class="feature-card__icon">{feature.icon}</span>
					<h3 class="feature-card__title">{feature.title}</h3>
					<p class="feature-card__desc">{feature.description}</p>
				</div>
			{/each}
		</div>
	</div>
</section>

<!-- Why Filamentum Section -->
<section class="why" id="why">
	<div class="section-decor">
		<div class="gradient-orb gradient-orb--why"></div>
	</div>
	<div class="container">
		<h2 class="section-title text-center">Why Filamentum?</h2>
		<p class="section-subtitle text-center">Skip the boring setup and focus on what matters</p>

		<div class="why__grid">
			<div class="why-card">
				<div class="why-card__icon">⏱️</div>
				<h3 class="why-card__title">Save Hours of Setup</h3>
				<p class="why-card__desc">No more manually installing and configuring packages. Get a fully configured Laravel + Filament project in seconds with a single command.</p>
			</div>

			<div class="why-card">
				<div class="why-card__icon">🔧</div>
				<h3 class="why-card__title">Production Ready</h3>
				<p class="why-card__desc">Pre-configured with best practices, authentication, role management, and essential tools. Ready for development and deployment from day one.</p>
			</div>

			<div class="why-card">
				<div class="why-card__icon">🎯</div>
				<h3 class="why-card__title">Opinionated but Flexible</h3>
				<p class="why-card__desc">We've made the hard decisions for you, but everything is still fully customizable. Tweak, extend, or replace any component as needed.</p>
			</div>
		</div>

		<div class="why__stats">
			<div class="stat">
				<div class="stat__number">8+</div>
				<div class="stat__label">Pre-installed Packages</div>
			</div>
			<div class="stat">
				<div class="stat__number">1</div>
				<div class="stat__label">Command to Start</div>
			</div>
			<div class="stat">
				<div class="stat__number">∞</div>
				<div class="stat__label">Possibilities</div>
			</div>
		</div>
	</div>
</section>

<!-- Installation Section -->
<section class="installation" id="installation">
	<div class="section-decor">
		<div class="gradient-orb gradient-orb--1"></div>
		<div class="gradient-orb gradient-orb--2"></div>
	</div>
	<div class="container">
		<h2 class="section-title text-center">Quick Installation</h2>
		<p class="section-subtitle text-center">Get started in seconds with Laravel's installer</p>

		<div class="install-methods">
			<div class="install-method">
				<div class="code-block">
					<div class="code-block__header">
						<div class="code-block__dots">
							<span class="code-block__dot code-block__dot--red"></span>
							<span class="code-block__dot code-block__dot--yellow"></span>
							<span class="code-block__dot code-block__dot--green"></span>
						</div>
						<button class="code-block__copy" onclick={(e) => copyToClipboard('laravel new my-app --using=kanekescom/filamentum', e)}>
							<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="9" y="9" width="13" height="13" rx="2" ry="2"></rect><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"></path></svg>
							<span>Copy</span>
						</button>
					</div>
					<div class="code-block__content">
						<code><span class="comment"># Create new project with Filamentum</span>laravel new my-app --using=kanekescom/filamentum</code>
					</div>
				</div>
			</div>
		</div>

		<!-- Steps indicator -->
		<div class="install-steps">
			<div class="install-step">
				<div class="install-step__number">1</div>
				<div class="install-step__text">Run the command</div>
			</div>
			<div class="install-step__arrow">→</div>
			<div class="install-step">
				<div class="install-step__number">2</div>
				<div class="install-step__text">Configure database</div>
			</div>
			<div class="install-step__arrow">→</div>
			<div class="install-step">
				<div class="install-step__number">3</div>
				<div class="install-step__text">Start building</div>
			</div>
		</div>
	</div>
</section>

<!-- Donation Section -->
<section class="donation" id="donate">
	<div class="section-decor">
		<div class="gradient-orb gradient-orb--3"></div>
	</div>
	<div class="container">
		<div class="donation__icon">❤️</div>
		<h2 class="section-title text-center">Support This Project</h2>
		<p class="section-subtitle text-center">Help us keep Filamentum free and maintained</p>
		<div class="donation__content">
			<div class="donation__buttons">
				<a href="https://buymeacoffee.com/achmadhadikurnia" target="_blank" rel="noopener" class="btn btn-donation btn-donation--coffee">
					<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" width="20" height="20">
						<path d="M20.216 6.415l-.132-.666c-.119-.598-.388-1.163-1.001-1.379-.197-.069-.42-.098-.57-.241-.152-.143-.196-.366-.231-.572-.065-.378-.125-.756-.192-1.133-.057-.325-.102-.69-.25-.987-.195-.4-.597-.634-.996-.788a5.723 5.723 0 00-.626-.194c-1-.263-2.05-.36-3.077-.416a25.834 25.834 0 00-3.7.062c-.915.083-1.88.184-2.75.5-.318.116-.646.256-.888.501-.297.302-.393.77-.177 1.146.154.267.415.456.692.58.36.162.737.284 1.123.366 1.075.238 2.189.331 3.287.37 1.218.05 2.437.01 3.65-.118.299-.033.598-.073.896-.119.352-.054.578-.513.474-.834-.124-.383-.457-.531-.834-.473-.466.074-.96.108-1.382.146-1.177.08-2.358.082-3.536.006a22.228 22.228 0 01-1.157-.107c-.086-.01-.18-.025-.258-.036-.243-.036-.484-.08-.724-.13-.111-.027-.111-.185 0-.212h.005c.277-.06.557-.108.838-.147h.002c.131-.009.263-.032.394-.048a25.076 25.076 0 013.426-.12c.674.019 1.347.067 2.017.144l.228.031c.267.04.533.088.798.145.392.085.895.113 1.07.542.055.137.08.288.111.431l.319 1.484a.237.237 0 01-.199.284h-.003c-.037.006-.075.01-.112.015a36.704 36.704 0 01-4.743.295 37.059 37.059 0 01-4.699-.304c-.14-.017-.293-.042-.417-.06-.326-.048-.649-.108-.973-.161-.393-.065-.768-.032-1.123.161-.29.16-.527.404-.675.701-.154.316-.199.66-.267 1-.069.34-.176.707-.135 1.056.087.753.613 1.365 1.37 1.502a39.69 39.69 0 0011.343.376.483.483 0 01.535.53l-.071.697-1.018 9.907c-.041.41-.047.832-.125 1.237-.122.637-.553 1.028-1.182 1.171-.577.131-1.165.2-1.756.205-.656.004-1.31-.025-1.966-.022-.699.004-1.556-.06-2.095-.58-.475-.458-.54-1.174-.605-1.793l-.731-7.013-.322-3.094c-.037-.351-.286-.695-.678-.678-.336.015-.718.3-.678.679l.228 2.185.949 9.112c.147 1.344 1.174 2.068 2.446 2.272.742.12 1.503.144 2.257.156.966.016 1.942.053 2.892-.122 1.408-.258 2.465-1.198 2.616-2.657.34-3.332.683-6.663 1.024-9.995l.215-2.087a.484.484 0 01.39-.426c.402-.078.787-.212 1.074-.518.455-.488.546-1.124.385-1.766zm-1.478.772c-.145.137-.363.201-.578.233-2.416.359-4.866.54-7.308.46-1.748-.06-3.477-.254-5.207-.498-.17-.024-.353-.055-.47-.18-.22-.236-.111-.71-.054-.995.052-.26.152-.609.463-.646.484-.057 1.046.148 1.526.22.577.088 1.156.159 1.737.212 2.48.226 5.002.19 7.472-.14.45-.06.899-.13 1.345-.21.399-.072.84-.206 1.08.206.166.281.188.657.162.974a.544.544 0 01-.169.364z"/>
					</svg>
					Buy Me a Coffee
				</a>
				<a href="https://saweria.co/achmadhadikurnia" target="_blank" rel="noopener" class="btn btn-donation btn-donation--saweria">
					<svg xmlns="http://www.w3.org/2000/svg" viewBox="200 250 624 600" fill="currentColor" width="20" height="20">
						<path d="M346.61 726.33c-4.66-16.5.59-39.25 12.47-54.07 4-5 12.16-13.14 22.83-13.14h1.17c7.77.43 13.48 2.67 17 6.64 4.51 5.15 4.11 11.94 4.09 12.17a6.38 6.38 0 0 0 12.16 3.2c.08-.17 8.28-17.54 21-16.17 11.52 1.27 11.93 23.74 11.93 24a6.38 6.38 0 0 0 12 3c3.6-6.67 12.19-2.74 13.88-1.88 9.46 4.8 20.17 19 10.91 38.46-16.19 34-63.82 40-80.82 39.41-19.09-.62-50.9-14.3-58.62-41.62ZM641 653.69c-7.83.44-13.57 2.71-17 6.75-4.44 5.16-4 12-4 12a6.38 6.38 0 0 1-12.16 3.24c-.13-.27-8.27-17.58-21-16.19-11.43 1.28-11.94 23.73-11.94 24a6.38 6.38 0 0 1-12 3 7 7 0 0 0-6.58-3.78 17.59 17.59 0 0 0-7.3 1.94c-9.45 4.8-20.15 19-10.9 38.43 16.18 34 63.82 39.94 80.82 39.38 19.1-.64 50.93-14.31 58.6-41.63 4.64-16.52-.64-39.27-12.54-54.1-4.13-5.11-12.75-13.67-24-13.04ZM514.56 642h.26c12.46-.37 21.86-23.23 25.75-36.23-9.94-4.43-19.92-11.29-26-19.78-6.27 7.12-15.93 13.92-25.24 18.53C493.41 619.27 503 642 514.56 642Zm19.74-87.85c-.74-7.17-10.45-13-21.64-13S491.79 547 491 554.1c0 .34-.07.69-.07.91 0 6.48 7.57 12.33 17.61 13.6l1 .11c1.19.11 2.16.16 3.08.16a31.77 31.77 0 0 0 7.44-.88l.34-.09.2-.05c8.22-2.15 13.73-7.31 13.73-12.85 0-.18 0-.47-.06-.79Zm-84.9-44.26a75.82 75.82 0 0 0 5.24-13.51c7.85-27.87-1.21-55.81-20.51-68.87a17 17 0 0 0-2-.13c-15.35 0-27.8 20.72-27.8 46.28s12.45 46.28 27.8 46.28c6.52 0 12.52-3.77 17.27-10.05Zm317.52 85c-1.72 2.32-8.68 2.78-23.06-2.85a6.38 6.38 0 0 0-8.19 8.46c.15.34 14.57 34.06 19.5 58.67a23 23 0 0 1-7 21.54c-21.44 19.23-41.57 31-56.46 33.08 1.66-18.58-4.58-39.91-16.72-55.05-9.79-12.2-22.1-18.54-34.64-17.84-11.43.64-20.18 4.39-26 11.16a27.9 27.9 0 0 0-3.65 5.41c-5.7-6.15-14.14-11.92-25.25-10.68-13.23 1.53-19.45 13.21-21.96 24.43-5.92-2.12-13.13-1.52-20.25 2.1-16.77 8.53-28.3 30.8-16.64 55.29.67 1.4 1.39 2.75 2.14 4.08l-31 .95c11.35-24.35-.14-46.44-16.83-54.91-7.13-3.62-14.34-4.21-20.26-2.07-2.48-11.18-8.74-22.89-21.93-24.34-11.11-1.24-19.55 4.54-25.26 10.68a27.8 27.8 0 0 0-3.65-5.42c-5.83-6.77-14.58-10.53-26-11.16-12.55-.69-24.87 5.65-34.66 17.86-11 13.66-17.09 32.37-17 49.55-15-2.12-35.08-13.84-56.32-33a23 23 0 0 1-7-21.6c4.94-24.5 19.35-58.32 19.5-58.66a6.38 6.38 0 0 0-8.19-8.45c-14.38 5.63-21.34 5.16-23.06 2.84-1.93-2.6-8.33-20.32 55-114.1 34-50.38 71.29-97.68 71.67-98.15a6.38 6.38 0 0 0-5.14-10.34c-29.1.66-60.17-28.14-73.21-56.27-10.37-22.36-11.78-63.81 1.94-83.75 6-8.68 14.07-12.55 24.81-11.81 28.84 2 32.74 25.53 35.72 64.08.79 10.23 1.61 20.81 3.42 30.45 8.32 44.22 39.52 46.21 40.84 46.27a6.45 6.45 0 0 0 2.41-.35c98.09-34.32 193.69-.38 194.64 0a6.37 6.37 0 0 0 2.49.38c1.32-.06 32.49-2.08 40.83-46.26 1.82-9.62 2.64-20.19 3.45-30.4 3-38.63 7-62.22 35.84-64.17 10.75-.72 18.89 3.16 24.88 11.89 13.72 20 12.3 61.41 1.93 83.71-13.09 28.13-44.09 56.85-73.22 56.27a6.38 6.38 0 0 0-5.14 10.34c.37.47 37.66 47.77 71.66 98.16 63.35 93.72 56.95 111.43 55.02 114.03Zm-204-216.57a6.38 6.38 0 0 0 7.1 5.57c13.18-1.61 32.19 12.22 38.41 17.68a6.38 6.38 0 0 0 8.43-9.58c-2.72-2.4-27.18-23.32-48.38-20.77a6.38 6.38 0 0 0-5.57 7.14Zm-30.6 63.21a6.38 6.38 0 1 0 11.37-5.79C536.37 421.41 537 412 537 411.72a6.38 6.38 0 0 0-12.69-1.34c-.12 1.31-1.12 13.27 8.01 31.2Zm-26.91-1.44a6.38 6.38 0 1 0 12.76 0v-30.41a6.38 6.38 0 1 0-12.76 0Zm-22.68 4.23a6.38 6.38 0 0 0 8.58-2.79c9.13-17.93 8.13-29.89 8-31.19a6.33 6.33 0 0 0-7-5.61 6.41 6.41 0 0 0-5.73 6.94c0 .09.73 9.54-6.66 24.07a6.38 6.38 0 0 0 2.81 8.63Zm-88.33-39.61a6.38 6.38 0 0 0 9 .58c6.22-5.46 25.24-19.29 38.42-17.68a6.38 6.38 0 0 0 1.53-12.61c-21.15-2.55-45.66 18.37-48.38 20.77a6.38 6.38 0 0 0-.58 8.98Zm-74.54 238.6 12.38-25.09a10.21 10.21 0 1 0-18.31-9l-12.38 25.09a10.21 10.21 0 1 0 18.31 9Zm36.38-33.66a10.21 10.21 0 0 0-13.67 4.64l-12.38 25.09a10.21 10.21 0 1 0 18.32 9l12.38-25.09a10.21 10.21 0 0 0-4.64-13.64ZM434.52 546c15.47-10.45 27-26.83 32.41-46.12 11.33-40.21-7.55-80.84-42.07-90.56s-71.86 15.04-83.15 55.25c-5.43 19.29-4.17 39.27 3.57 56.26 7.9 17.36 21.57 29.54 38.5 34.3a56.88 56.88 0 0 0 15.46 2.14c12.09.01 24.23-3.83 35.28-11.27Zm166.36 29.18a6.39 6.39 0 0 0-7.51-5c-2.38.48-6.07-.43-9.92-1.9a68.41 68.41 0 0 1-11.63-5.87 6.38 6.38 0 0 0-6.91 10.73 82.75 82.75 0 0 0 9.52 5.2c-1.73 8.72-5.81 20.06-11.43 20.27a35 35 0 0 1-11.75-2.15 6.32 6.32 0 0 0-1.58-.62h-.28C537.7 591.37 525 582.43 522 573c10.34-2.7 17.73-9.74 17.73-18a13.77 13.77 0 0 0-.1-1.43c15.37-4.17 25.76-11.8 25.76-20.57 0-13.22-23.61-23.94-52.74-23.94s-52.74 10.72-52.74 23.94c0 7.38 7.35 14 18.89 18.38 2.27.8 4.58 1.5 6.9 2.14a13.8 13.8 0 0 0-.11 1.49c0 9.46 9.62 17.3 22.28 18.9-3.4 6-16.65 16-27.71 20.9a6.32 6.32 0 0 0-1.57.66 25.79 25.79 0 0 1-8.76 2.18c-4.3 0-9.94-9.65-13.2-19.63a51.15 51.15 0 0 0 6.23-6.17 6.38 6.38 0 1 0-9.7-8.29 34.58 34.58 0 0 1-7.6 6.77l-.2.13c-5.33 3.35-9.3 3.27-9.67 3.26a6.38 6.38 0 0 0-1.12 12.71c.21 0 .66.05 1.31.05a28.07 28.07 0 0 0 9.52-1.86c3.65 10.15 11.39 25.78 24.42 25.78h.18a29.83 29.83 0 0 0 7.34-1.22c4.16 14.55 15.57 45.54 37.17 45.54h.67c21.76-.64 33.28-30.79 37.46-44.78a42.23 42.23 0 0 0 9.86 1.37h.92c14.85-.55 20.87-18.28 23.15-28.88a28.88 28.88 0 0 0 5.47.58 19.46 19.46 0 0 0 3.82-.36 6.38 6.38 0 0 0 5.02-7.5ZM676 517.76c7.72-16.94 9-36.87 3.58-56.11s-16.89-35.59-32.31-46c-15.76-10.66-33.73-13.91-50.61-9.17s-30.52 16.89-38.41 34.21c-7.72 16.94-9 36.87-3.58 56.11 9.63 34.24 38.13 57.29 67.69 57.28a56.13 56.13 0 0 0 15.23-2.1c16.91-4.76 30.56-16.91 38.41-34.22Zm16.37 125-18.25-37a10.21 10.21 0 1 0-18.31 9l18.25 37a10.21 10.21 0 0 0 18.31-9Zm31-7-18.25-37a10.21 10.21 0 0 0-18.31 9l18.25 37a10.21 10.21 0 0 0 18.31-9ZM591 427.37a19 19 0 0 0-11.56 4.19c-9.58 7.31-16.24 23.4-16.24 42.09 0 15.22 4.41 28.72 11.22 37.15 4.63 5.73 10.36 9.13 16.58 9.13 15.35 0 27.8-20.72 27.8-46.28s-12.47-46.28-27.8-46.28Z"/>
					</svg>
					Saweria
				</a>
			</div>
		</div>
		<p class="donation__note">Every contribution helps! ☕</p>
		<p class="donation__thanks">Your support helps us maintain the project, fix bugs, add new features, and keep Filamentum free for everyone.</p>
	</div>
</section>

<!-- CTA Section -->
<section class="cta">
	<div class="section-decor">
		<div class="gradient-orb gradient-orb--4"></div>
		<div class="gradient-orb gradient-orb--5"></div>
	</div>
	<div class="container">
		<div class="cta__content">
			<div class="cta__icon">🚀</div>
			<h2 class="cta__title">Ready to Get Started?</h2>
			<p class="cta__subtitle">Build your next Laravel application with Filamentum</p>
			<div class="cta__actions">
				<a href="/docs" class="btn btn-primary">
					Start Building Now
				</a>
				<a href="https://github.com/kanekescom/filamentum" target="_blank" rel="noopener" class="btn btn-secondary">
					View Documentation
				</a>
			</div>
		</div>
	</div>
</section>

<style>
	/* Hero */
	.hero {
		min-height: 100vh;
		display: flex;
		align-items: center;
		justify-content: center;
		padding: 6rem 0 4rem;
		background: var(--color-bg);
		position: relative;
	}

	.gradient-orb--hero-1 {
		width: 500px;
		height: 500px;
		background: linear-gradient(135deg, var(--color-primary), var(--color-accent-purple));
		top: -200px;
		right: -100px;
	}

	.gradient-orb--hero-2 {
		width: 300px;
		height: 300px;
		background: linear-gradient(135deg, var(--color-accent-pink), var(--color-primary));
		bottom: -100px;
		left: -50px;
	}

	/* Floating Orbs - Animated */
	.floating-orb {
		position: absolute;
		border-radius: 50%;
		filter: blur(2px);
		pointer-events: none;
	}

	.floating-orb--1 {
		width: 8px;
		height: 8px;
		background: rgba(139, 92, 246, 0.8);
		top: 20%;
		left: 15%;
		animation: floatOrb1 12s ease-in-out infinite;
	}

	.floating-orb--2 {
		width: 12px;
		height: 12px;
		background: rgba(236, 72, 153, 0.7);
		top: 35%;
		right: 20%;
		animation: floatOrb2 15s ease-in-out infinite;
	}

	.floating-orb--3 {
		width: 6px;
		height: 6px;
		background: rgba(99, 102, 241, 0.9);
		bottom: 30%;
		left: 25%;
		animation: floatOrb3 10s ease-in-out infinite;
	}

	.floating-orb--4 {
		width: 10px;
		height: 10px;
		background: rgba(168, 85, 247, 0.6);
		top: 60%;
		right: 30%;
		animation: floatOrb4 18s ease-in-out infinite;
	}

	.floating-orb--5 {
		width: 5px;
		height: 5px;
		background: rgba(192, 132, 252, 0.8);
		top: 75%;
		left: 60%;
		animation: floatOrb5 8s ease-in-out infinite;
	}

	@keyframes floatOrb1 {
		0%, 100% { transform: translate(0, 0) scale(1); opacity: 0.8; }
		25% { transform: translate(30px, -20px) scale(1.2); opacity: 1; }
		50% { transform: translate(-10px, -40px) scale(0.9); opacity: 0.6; }
		75% { transform: translate(-20px, 10px) scale(1.1); opacity: 0.9; }
	}

	@keyframes floatOrb2 {
		0%, 100% { transform: translate(0, 0) scale(1); opacity: 0.7; }
		33% { transform: translate(-40px, 30px) scale(1.3); opacity: 1; }
		66% { transform: translate(20px, -20px) scale(0.8); opacity: 0.5; }
	}

	@keyframes floatOrb3 {
		0%, 100% { transform: translate(0, 0); opacity: 0.9; }
		50% { transform: translate(25px, -35px); opacity: 0.5; }
	}

	@keyframes floatOrb4 {
		0%, 100% { transform: translate(0, 0) scale(1); opacity: 0.6; }
		25% { transform: translate(-15px, 40px) scale(1.2); opacity: 0.9; }
		75% { transform: translate(35px, -15px) scale(0.9); opacity: 0.4; }
	}

	@keyframes floatOrb5 {
		0%, 100% { transform: translate(0, 0); opacity: 0.8; }
		50% { transform: translate(-20px, 20px); opacity: 1; }
	}

	/* Shooting Stars */
	.shooting-star {
		position: absolute;
		width: 100px;
		height: 2px;
		background: linear-gradient(90deg, rgba(139, 92, 246, 0), rgba(139, 92, 246, 0.8), rgba(139, 92, 246, 0));
		border-radius: 2px;
		transform: rotate(-45deg);
		opacity: 0;
		pointer-events: none;
	}

	.shooting-star--1 {
		top: 15%;
		right: 10%;
		animation: shootingStar 6s ease-in-out infinite;
		animation-delay: 0s;
	}

	.shooting-star--2 {
		top: 40%;
		right: 25%;
		width: 80px;
		animation: shootingStar 8s ease-in-out infinite;
		animation-delay: 2s;
	}

	.shooting-star--3 {
		top: 25%;
		left: 20%;
		width: 60px;
		transform: rotate(-30deg);
		animation: shootingStar 7s ease-in-out infinite;
		animation-delay: 4s;
	}

	@keyframes shootingStar {
		0%, 90%, 100% { opacity: 0; transform: translateX(0) rotate(-45deg); }
		5% { opacity: 1; }
		15% { opacity: 0; transform: translateX(200px) rotate(-45deg); }
	}

	.hero__content {
		text-align: center;
		max-width: 700px;
		margin: 0 auto;
		position: relative;
		z-index: 1;
	}

	.hero__icon {
		width: 80px;
		height: 80px;
		margin: 0 auto 2rem;
		background: linear-gradient(135deg, var(--color-primary), var(--color-accent-purple));
		border-radius: 20px;
		display: flex;
		align-items: center;
		justify-content: center;
	}

	.hero__icon svg {
		width: 44px;
		height: 44px;
		color: white;
	}

	.hero__title {
		margin-bottom: 1.5rem;
	}

	.hero__tagline {
		font-size: 1.25rem;
		color: var(--color-text-muted);
		font-weight: 300;
		max-width: 500px;
		margin: 0 auto 2.5rem;
		line-height: 1.7;
	}

	.hero__tagline .highlight {
		color: var(--color-primary);
		font-weight: 500;
	}

	.hero__actions {
		display: flex;
		align-items: center;
		justify-content: center;
		gap: 1rem;
		flex-wrap: wrap;
	}

	/* Section common */
	.section-title {
		margin-bottom: 0.75rem;
	}

	.section-subtitle {
		color: var(--color-text-muted);
		max-width: 500px;
		margin: 0 auto 3rem;
	}

	/* Features */
	.features {
		background: var(--color-bg-secondary);
		position: relative;
	}

	.gradient-orb--features {
		width: 400px;
		height: 400px;
		background: linear-gradient(135deg, var(--color-accent-purple), var(--color-primary));
		bottom: -150px;
		left: -100px;
	}

	.features__grid {
		display: grid;
		grid-template-columns: repeat(4, 1fr);
		gap: 1.5rem;
	}

	.feature-card {
		text-align: center;
		opacity: 0;
		animation: fadeInUp 0.5s ease-out forwards;
	}

	.feature-card__icon {
		font-size: 2.5rem;
		display: block;
		margin-bottom: 1rem;
	}

	.feature-card__title {
		font-size: 1.125rem;
		margin-bottom: 0.5rem;
	}

	.feature-card__desc {
		font-size: 0.875rem;
	}

	@media (max-width: 1024px) {
		.features__grid {
			grid-template-columns: repeat(2, 1fr);
		}
	}

	@media (max-width: 640px) {
		.features__grid {
			grid-template-columns: 1fr;
		}
	}

	/* Why Filamentum */
	.why {
		background: var(--color-bg);
		position: relative;
	}

	.gradient-orb--why {
		width: 400px;
		height: 400px;
		background: linear-gradient(135deg, var(--color-primary), var(--color-accent-purple));
		top: 50%;
		right: -150px;
		transform: translateY(-50%);
	}

	.why__grid {
		display: grid;
		grid-template-columns: repeat(3, 1fr);
		gap: 2rem;
		margin-bottom: 4rem;
	}

	.why-card {
		text-align: center;
		padding: 2rem;
	}

	.why-card__icon {
		font-size: 3rem;
		margin-bottom: 1rem;
	}

	.why-card__title {
		font-size: 1.25rem;
		font-weight: 600;
		margin-bottom: 0.75rem;
		color: var(--color-text);
	}

	.why-card__desc {
		font-size: 0.9375rem;
		color: var(--color-text-muted);
		line-height: 1.6;
	}

	.why__stats {
		display: flex;
		justify-content: center;
		gap: 4rem;
		padding-top: 2rem;
		border-top: 1px solid var(--color-border);
	}

	.stat {
		text-align: center;
	}

	.stat__number {
		font-size: 2.5rem;
		font-weight: 700;
		background: linear-gradient(135deg, var(--color-primary), var(--color-accent-purple));
		-webkit-background-clip: text;
		-webkit-text-fill-color: transparent;
		background-clip: text;
	}

	.stat__label {
		font-size: 0.875rem;
		color: var(--color-text-muted);
		margin-top: 0.25rem;
	}

	@media (max-width: 1024px) {
		.why__grid {
			grid-template-columns: 1fr;
			gap: 1.5rem;
		}

		.why__stats {
			gap: 2rem;
			flex-wrap: wrap;
		}
	}

	@media (max-width: 640px) {
		.why__stats {
			flex-direction: column;
			gap: 1.5rem;
		}
	}

	/* Installation */
	.install-methods {
		display: flex;
		flex-direction: column;
		gap: 2rem;
		max-width: 700px;
		margin: 0 auto;
	}

	.install-method__title {
		font-size: 1rem;
		margin-bottom: 1rem;
		display: flex;
		align-items: center;
		gap: 0.75rem;
	}

	.install-method__badge {
		background: linear-gradient(135deg, var(--color-primary), var(--color-accent-purple));
		color: white;
		font-size: 0.75rem;
		padding: 0.25rem 0.75rem;
		border-radius: var(--radius-full);
		font-weight: 500;
	}

	.install-method__note {
		margin-top: 1rem;
		font-size: 0.875rem;
		color: var(--color-text-muted);
	}

	.install-method__note a {
		color: var(--color-primary);
		text-decoration: underline;
	}

	/* Packages */
	.packages {
		background: var(--color-bg-secondary);
	}

	.packages__grid {
		display: grid;
		grid-template-columns: repeat(4, 1fr);
		gap: 1rem;
	}

	.package-card {
		display: block;
		text-decoration: none;
		padding: 1.25rem;
	}

	.package-card__header {
		display: flex;
		align-items: center;
		justify-content: space-between;
		margin-bottom: 0.5rem;
	}

	.package-card__name {
		font-size: 0.875rem;
		font-weight: 600;
		color: var(--color-text);
	}

	.package-card__version {
		font-size: 0.75rem;
		color: var(--color-primary);
		background: rgba(99, 102, 241, 0.1);
		padding: 0.125rem 0.5rem;
		border-radius: var(--radius-full);
	}

	.package-card__desc {
		font-size: 0.8rem;
		margin: 0;
	}

	@media (max-width: 1024px) {
		.packages__grid {
			grid-template-columns: repeat(2, 1fr);
		}
	}

	@media (max-width: 640px) {
		.packages__grid {
			grid-template-columns: 1fr;
		}
	}

	/* Config */
	.config__content {
		max-width: 600px;
		margin: 0 auto;
	}

	/* Section Decorations */
	.section-decor {
		position: absolute;
		inset: -150px;
		pointer-events: none;
		z-index: 1;
	}

	.gradient-orb {
		position: absolute;
		border-radius: 50%;
		filter: blur(150px);
		opacity: 0.3;
		mix-blend-mode: screen;
	}

	.gradient-orb--1 {
		width: 300px;
		height: 300px;
		background: linear-gradient(135deg, var(--color-primary), var(--color-accent-purple));
		top: -100px;
		right: -50px;
	}

	.gradient-orb--2 {
		width: 200px;
		height: 200px;
		background: linear-gradient(135deg, var(--color-accent-pink), var(--color-primary));
		bottom: -50px;
		left: 10%;
	}

	.gradient-orb--3 {
		width: 250px;
		height: 250px;
		background: linear-gradient(135deg, #ec4899, #f97316);
		top: 50%;
		left: -100px;
		transform: translateY(-50%);
	}

	.gradient-orb--4 {
		width: 350px;
		height: 350px;
		background: linear-gradient(135deg, var(--color-primary), var(--color-accent-purple));
		top: -150px;
		left: 20%;
	}

	.gradient-orb--5 {
		width: 200px;
		height: 200px;
		background: linear-gradient(135deg, var(--color-accent-pink), var(--color-primary));
		bottom: -80px;
		right: 15%;
	}

	/* Installation Section */
	.installation {
		position: relative;
		background: var(--color-bg-secondary);
	}

	.install-steps {
		display: flex;
		align-items: center;
		justify-content: center;
		gap: 1rem;
		margin-top: 2.5rem;
		flex-wrap: wrap;
	}

	.install-step {
		display: flex;
		flex-direction: column;
		align-items: center;
		gap: 0.5rem;
	}

	.install-step__number {
		width: 40px;
		height: 40px;
		border-radius: 50%;
		background: linear-gradient(135deg, var(--color-primary), var(--color-accent-purple));
		color: white;
		display: flex;
		align-items: center;
		justify-content: center;
		font-weight: 600;
		font-size: 1rem;
	}

	.install-step__text {
		font-size: 0.875rem;
		color: var(--color-text-muted);
		text-align: center;
	}

	.install-step__arrow {
		color: var(--color-text-muted);
		font-size: 1.25rem;
		margin-bottom: 1.5rem;
	}

	@media (max-width: 640px) {
		.install-steps {
			flex-direction: column;
			gap: 0.75rem;
		}

		.install-step__arrow {
			transform: rotate(90deg);
			margin-bottom: 0;
		}
	}

	/* Donation */
	.donation {
		background: var(--color-bg);
		text-align: center;
		position: relative;
	}

	.donation__icon {
		font-size: 3rem;
		margin-bottom: 1rem;
		animation: pulse 2s ease-in-out infinite;
	}

	@keyframes pulse {
		0%, 100% { transform: scale(1); }
		50% { transform: scale(1.1); }
	}

	.donation__content {
		max-width: 600px;
		margin: 0 auto;
	}

	.donation__buttons {
		display: flex;
		align-items: center;
		justify-content: center;
		gap: 1rem;
		flex-wrap: wrap;
	}

	.donation__note {
		margin-top: 1.5rem;
		font-size: 0.875rem;
		color: var(--color-text-muted);
	}

	.donation__thanks {
		margin-top: 0.75rem;
		font-size: 0.8125rem;
		color: var(--color-text-muted);
		max-width: 400px;
		margin-left: auto;
		margin-right: auto;
		opacity: 0.8;
	}

	.install-note {
		margin-top: 2rem;
		font-size: 0.875rem;
		color: var(--color-text-muted);
	}

	.install-note a {
		color: var(--color-primary);
		text-decoration: underline;
	}

	.install-note a:hover {
		color: var(--color-primary-dark);
	}

	.btn-donation {
		padding: 0.875rem 1.5rem;
		font-size: 0.9375rem;
		font-weight: 600;
		border-radius: var(--radius-full);
		display: inline-flex;
		align-items: center;
		gap: 0.5rem;
		transition: all var(--transition-normal);
	}

	.btn-donation--coffee {
		background: linear-gradient(135deg, #FFDD00, #FBB034);
		color: #000;
	}

	.btn-donation--coffee:hover {
		transform: translateY(-2px);
		opacity: 0.9;
		color: #000;
	}

	.btn-donation--saweria {
		background: linear-gradient(135deg, #FF6B35, #F7931E);
		color: #fff;
	}

	.btn-donation--saweria:hover {
		transform: translateY(-2px);
		opacity: 0.9;
		color: #fff;
	}

	/* CTA */
	.cta {
		background: var(--color-bg-secondary);
		text-align: center;
		position: relative;
		/* Prevent section-decor from extending page height */
		overflow: clip;
	}

	.cta__icon {
		font-size: 3.5rem;
		margin-bottom: 1rem;
	}

	.cta__title {
		margin-bottom: 0.75rem;
	}

	.cta__subtitle {
		color: var(--color-text-muted);
		margin-bottom: 2rem;
	}

	.cta__actions {
		display: flex;
		align-items: center;
		justify-content: center;
		gap: 1rem;
		flex-wrap: wrap;
	}

	.cta__features {
		margin-top: 2rem;
		font-size: 0.875rem;
		color: var(--color-text-muted);
		display: flex;
		flex-wrap: wrap;
		justify-content: center;
		gap: 0.5rem 1.5rem;
	}
</style>
