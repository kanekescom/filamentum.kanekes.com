<script lang="ts">
	const installedPackages = [
		{
			name: 'laravel/framework',
			version: 'v12',
			description: 'The core Laravel framework',
			url: 'https://github.com/laravel/framework'
		},
		{
			name: 'laravel/octane',
			version: 'v2',
			description: 'High-performance Laravel application server',
			url: 'https://github.com/laravel/octane'
		},
		{
			name: 'laravel/sail',
			version: 'v1',
			description: 'Docker setup for Laravel applications',
			url: 'https://github.com/laravel/sail'
		},
		{
			name: 'laravel/telescope',
			version: 'v5',
			description: 'Debug assistant for Laravel',
			url: 'https://github.com/laravel/telescope'
		},
		{
			name: 'filament/filament',
			version: 'v4',
			description: 'Admin panel & app UI framework',
			url: 'https://github.com/filamentphp/filament'
		},
		{
			name: 'bezhansalleh/filament-shield',
			version: 'v4',
			description: 'Role & permission management for Filament',
			url: 'https://github.com/bezhanSalleh/filament-shield'
		},
		{
			name: 'spatie/laravel-permission',
			version: 'v6',
			description: 'Roles and permissions management',
			url: 'https://github.com/spatie/laravel-permission'
		},
		{
			name: 'barryvdh/laravel-debugbar',
			version: 'v3',
			description: 'Debug bar for Laravel development',
			url: 'https://github.com/barryvdh/laravel-debugbar'
		}
	];

	const recommendedPackages = [
		{
			name: 'laravel/horizon',
			description: 'Dashboard for Laravel queues',
			url: 'https://github.com/laravel/horizon'
		},
		{
			name: 'laravel/nightwatch',
			description: 'Application monitoring tool',
			url: 'https://github.com/laravel/nightwatch'
		},
		{
			name: 'laravel/passport',
			description: 'OAuth2 server for API authentication',
			url: 'https://github.com/laravel/passport'
		},
		{
			name: 'laravel/sanctum',
			description: 'Authentication for SPAs and APIs',
			url: 'https://github.com/laravel/sanctum'
		},
		{
			name: 'laravel/socialite',
			description: 'OAuth authentication with social networks',
			url: 'https://github.com/laravel/socialite'
		},
		{
			name: 'barryvdh/laravel-ide-helper',
			description: 'IDE helper files for Laravel',
			url: 'https://github.com/barryvdh/laravel-ide-helper'
		}
	];

	// Table of Contents items
	const tocItems = [
		{ id: 'pre-installed', title: 'Pre-installed Packages' },
		{ id: 'recommended', title: 'Recommended Additional Packages' }
	];
</script>

<svelte:head>
	<title>Packages - Filamentum Documentation</title>
</svelte:head>

<div class="docs-page">
	<div class="container">
		<nav class="breadcrumb">
			<a href="/docs">Documentation</a>
			<span>/</span>
			<span>Packages</span>
		</nav>

		<div class="docs-layout">
			<div class="docs-content">
				<h1>Packages</h1>

				<p class="intro">
					Filamentum comes with several pre-installed packages to help you build your application quickly.
				</p>

				<section class="doc-section" id="pre-installed">
					<h2>Pre-installed Packages</h2>
					<p>These packages are included and configured out of the box:</p>

					<div class="packages-list">
						{#each installedPackages as pkg}
							<a href={pkg.url} target="_blank" rel="noopener" class="package-item">
								<div class="package-item__header">
									<span class="package-item__name">{pkg.name}</span>
									<span class="package-item__version">{pkg.version}</span>
								</div>
								<p class="package-item__desc">{pkg.description}</p>
							</a>
						{/each}
					</div>
				</section>

				<section class="doc-section" id="recommended">
					<h2>Recommended Additional Packages</h2>
					<p>Consider adding these packages to further enhance your application:</p>

					<div class="packages-list packages-list--recommended">
						{#each recommendedPackages as pkg}
							<a href={pkg.url} target="_blank" rel="noopener" class="package-item package-item--recommended">
								<div class="package-item__header">
									<span class="package-item__name">{pkg.name}</span>
								</div>
								<p class="package-item__desc">{pkg.description}</p>
							</a>
						{/each}
					</div>

					<p class="note">
						Refer to each package's documentation for specific installation and configuration instructions.
					</p>
				</section>

				<div class="doc-nav">
					<a href="/docs/configuration" class="btn btn-secondary">← Configuration</a>
					<a href="/docs" class="btn btn-primary">Documentation Home</a>
				</div>
			</div>

			<!-- Table of Contents -->
			<aside class="toc">
				<div class="toc__container">
					<h4 class="toc__title">On this page</h4>
					<nav class="toc__nav">
						{#each tocItems as item}
							<a href="#{item.id}" class="toc__link">{item.title}</a>
						{/each}
					</nav>
				</div>
			</aside>
		</div>
	</div>
</div>

<style>
	.docs-page {
		padding: 2rem 0 4rem;
	}

	.breadcrumb {
		display: flex;
		align-items: center;
		gap: 0.5rem;
		font-size: 0.875rem;
		color: var(--color-text-muted);
		margin-bottom: 2rem;
	}

	.breadcrumb a {
		color: var(--color-primary);
	}

	h1 {
		margin-bottom: 1rem;
	}

	.intro {
		font-size: 1.125rem;
		color: var(--color-text-muted);
		margin-bottom: 2rem;
		max-width: 700px;
	}

	.doc-section {
		margin-bottom: 1.5rem;
	}

	.doc-section h2 {
		font-size: 1.5rem;
		margin-bottom: 0.75rem;
		padding-top: 0.75rem;
		border-top: 1px solid var(--color-border);
	}

	.doc-section > p {
		margin-bottom: 0.75rem;
		color: var(--color-text-muted);
	}

	.doc-section > *:last-child {
		margin-bottom: 0;
	}

	.packages-list {
		display: grid;
		grid-template-columns: repeat(2, 1fr);
		gap: 1rem;
	}

	.package-item {
		display: block;
		padding: 1.25rem;
		background: var(--color-bg-secondary);
		border: 1px solid var(--color-border);
		border-radius: var(--radius-md);
		text-decoration: none;
		transition: all var(--transition-normal);
	}

	.package-item:hover {
		border-color: var(--color-primary);
		transform: translateY(-2px);
		box-shadow: var(--shadow-md);
	}

	.package-item__header {
		display: flex;
		align-items: center;
		justify-content: space-between;
		margin-bottom: 0.5rem;
	}

	.package-item__name {
		font-weight: 600;
		color: var(--color-text);
		font-size: 0.9rem;
	}

	.package-item__version {
		font-size: 0.75rem;
		color: var(--color-primary);
		background: rgba(99, 102, 241, 0.1);
		padding: 0.125rem 0.5rem;
		border-radius: var(--radius-full);
	}

	.package-item__desc {
		font-size: 0.875rem;
		color: var(--color-text-muted);
		margin: 0;
	}

	.packages-list--recommended {
		grid-template-columns: repeat(3, 1fr);
	}

	.package-item--recommended {
		background: transparent;
	}

	.note {
		margin-top: 1.5rem;
		background: rgba(99, 102, 241, 0.1);
		border-left: 3px solid var(--color-primary);
		padding: 1rem;
		border-radius: 0 var(--radius-sm) var(--radius-sm) 0;
		font-size: 0.875rem;
	}

	.doc-nav {
		display: flex;
		justify-content: space-between;
		margin-top: 3rem;
		padding-top: 2rem;
		border-top: 1px solid var(--color-border);
	}

	/* Two-column Layout */
	.docs-layout {
		display: grid;
		grid-template-columns: 1fr 250px;
		gap: 3rem;
		align-items: start;
	}

	.docs-content {
		min-width: 0;
	}

	/* Table of Contents */
	.toc {
		position: sticky;
		top: 6rem;
	}

	.toc__container {
		padding: 1rem;
		background: var(--color-bg-secondary);
		border: 1px solid var(--color-border);
		border-radius: var(--radius-md);
	}

	.toc__title {
		font-size: 0.75rem;
		font-weight: 600;
		text-transform: uppercase;
		letter-spacing: 0.05em;
		color: var(--color-text-muted);
		margin-bottom: 0.75rem;
	}

	.toc__nav {
		display: flex;
		flex-direction: column;
		gap: 0.5rem;
	}

	.toc__link {
		font-size: 0.875rem;
		color: var(--color-text-muted);
		text-decoration: none;
		padding: 0.25rem 0;
		border-left: 2px solid transparent;
		padding-left: 0.75rem;
		transition: all var(--transition-fast);
	}

	.toc__link:hover {
		color: var(--color-primary);
		border-left-color: var(--color-primary);
	}

	/* Responsive */
	@media (max-width: 900px) {
		.docs-layout {
			grid-template-columns: 1fr;
		}

		.toc {
			display: none;
		}
	}

	@media (max-width: 768px) {
		.packages-list,
		.packages-list--recommended {
			grid-template-columns: 1fr;
		}
	}
</style>
