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
				<a href="#installation" class="btn btn-primary">
					<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" width="18" height="18">
						<circle cx="12" cy="12" r="10"></circle>
						<polygon points="10 8 16 12 10 16 10 8"></polygon>
					</svg>
					Get Started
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

<!-- Installation Section -->
<section class="installation" id="installation">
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
				<p class="install-method__note">
					For other installation methods, see <a href="/docs/installation">Installation Guide</a>
				</p>
			</div>
		</div>
	</div>
</section>

<!-- Packages Section -->
<section class="packages" id="packages">
	<div class="container">
		<h2 class="section-title text-center">Pre-installed Packages</h2>
		<p class="section-subtitle text-center">Ready to use, fully configurable for any developer</p>
		<div class="packages__grid">
			{#each packages as pkg}
				<a href={pkg.url} target="_blank" rel="noopener" class="package-card card">
					<div class="package-card__header">
						<span class="package-card__name">{pkg.name}</span>
						<span class="package-card__version">{pkg.version}</span>
					</div>
					<p class="package-card__desc">{pkg.description}</p>
				</a>
			{/each}
		</div>
	</div>
</section>

<!-- Donation Section -->
<section class="donation" id="donate">
	<div class="container">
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
					<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" width="20" height="20">
						<path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/>
					</svg>
					Saweria
				</a>
			</div>
		</div>
	</div>
</section>

<!-- CTA Section -->
<section class="cta">
	<div class="container">
		<div class="cta__content">
			<h2 class="cta__title">Ready to Get Started?</h2>
			<p class="cta__subtitle">Build your next Laravel application with Filamentum</p>
			<div class="cta__actions">
				<a href="/docs" class="btn btn-primary">
					Start Building Now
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
		background: radial-gradient(ellipse at top, rgba(99, 102, 241, 0.1) 0%, transparent 60%);
	}

	.hero__content {
		text-align: center;
		max-width: 700px;
		margin: 0 auto;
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
		box-shadow: 0 12px 40px rgba(99, 102, 241, 0.3);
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

	/* Donation */
	.donation {
		background: var(--color-bg-secondary);
		text-align: center;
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
		box-shadow: 0 4px 14px rgba(251, 176, 52, 0.3);
	}

	.btn-donation--coffee:hover {
		transform: translateY(-2px);
		box-shadow: 0 6px 20px rgba(251, 176, 52, 0.4);
		color: #000;
	}

	.btn-donation--saweria {
		background: linear-gradient(135deg, #FF6B35, #F7931E);
		color: #fff;
		box-shadow: 0 4px 14px rgba(247, 147, 30, 0.3);
	}

	.btn-donation--saweria:hover {
		transform: translateY(-2px);
		box-shadow: 0 6px 20px rgba(247, 147, 30, 0.4);
		color: #fff;
	}

	/* CTA */
	.cta {
		background: linear-gradient(135deg, rgba(99, 102, 241, 0.1), rgba(139, 92, 246, 0.1));
		text-align: center;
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
</style>
