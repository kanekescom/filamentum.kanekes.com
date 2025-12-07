<script lang="ts">
	const docSections = [
		{
			title: 'Installation',
			description: 'Learn how to install and set up Filamentum',
			href: '/docs/installation',
			icon: '📦'
		},
		{
			title: 'Configuration',
			description: 'Customize Filamentum through environment variables',
			href: '/docs/configuration',
			icon: '⚙️'
		},
		{
			title: 'Packages',
			description: 'Explore the pre-installed packages',
			href: '/docs/packages',
			icon: '📚'
		}
	];
</script>

<svelte:head>
	<title>Documentation - Filamentum</title>
</svelte:head>

<div class="docs-index">
	<div class="container">
		<div class="docs-header">
			<h1>Documentation</h1>
			<p class="docs-subtitle">Everything you need to know about Filamentum</p>
		</div>

		<div class="docs-grid">
			{#each docSections as section}
				<a href={section.href} class="doc-card card">
					<span class="doc-card__icon">{section.icon}</span>
					<h2 class="doc-card__title">{section.title}</h2>
					<p class="doc-card__desc">{section.description}</p>
					<span class="doc-card__link">
						Read more →
					</span>
				</a>
			{/each}
		</div>

		<div class="docs-resources">
			<h2>Additional Resources</h2>
			<div class="resources-grid">
				<a href="https://laravel.com/docs" target="_blank" rel="noopener" class="resource-link">
					<span>📖</span> Laravel Documentation
				</a>
				<a href="https://filamentphp.com/docs" target="_blank" rel="noopener" class="resource-link">
					<span>🎨</span> Filament Documentation
				</a>
				<a href="https://github.com/kanekescom/filamentum" target="_blank" rel="noopener" class="resource-link">
					<span>📁</span> GitHub Repository
				</a>
			</div>
		</div>
	</div>
</div>

<style>
	.docs-index {
		padding: 4rem 0;
	}

	.docs-header {
		text-align: center;
		margin-bottom: 3rem;
	}

	.docs-header h1 {
		margin-bottom: 0.75rem;
	}

	.docs-subtitle {
		color: var(--color-text-muted);
		font-size: 1.125rem;
	}

	.docs-grid {
		display: grid;
		grid-template-columns: repeat(3, 1fr);
		gap: 1.5rem;
		margin-bottom: 4rem;
	}

	.doc-card {
		display: block;
		text-decoration: none;
		text-align: center;
		padding: 2rem;
	}

	.doc-card__icon {
		font-size: 3rem;
		display: block;
		margin-bottom: 1rem;
	}

	.doc-card__title {
		font-size: 1.25rem;
		color: var(--color-text);
		margin-bottom: 0.5rem;
	}

	.doc-card__desc {
		font-size: 0.875rem;
		margin-bottom: 1rem;
	}

	.doc-card__link {
		font-size: 0.875rem;
		color: var(--color-primary);
		font-weight: 500;
	}

	.docs-resources {
		max-width: 600px;
		margin: 0 auto;
		text-align: center;
	}

	.docs-resources h2 {
		margin-bottom: 1.5rem;
		font-size: 1.5rem;
	}

	.resources-grid {
		display: flex;
		flex-direction: column;
		gap: 0.75rem;
	}

	.resource-link {
		display: flex;
		align-items: center;
		justify-content: center;
		gap: 0.5rem;
		padding: 1rem;
		background: var(--color-bg-secondary);
		border: 1px solid var(--color-border);
		border-radius: var(--radius-md);
		color: var(--color-text);
		text-decoration: none;
		transition: all var(--transition-normal);
	}

	.resource-link:hover {
		border-color: var(--color-primary);
		color: var(--color-primary);
	}

	@media (max-width: 768px) {
		.docs-grid {
			grid-template-columns: 1fr;
		}
	}
</style>
