<script lang="ts">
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

	// Table of Contents items
	const tocItems = [
		{ id: 'laravel-installer', title: 'Via Laravel Installer' },
		{ id: 'composer-create-project', title: 'Via Composer Create-Project' },
		{ id: 'clone-github', title: 'Clone from GitHub' },
		{ id: 'creating-users', title: 'Creating Users' }
	];
</script>

<svelte:head>
	<title>Installation - Filamentum Documentation</title>
</svelte:head>

<div class="docs-page">
	<div class="container">
		<nav class="breadcrumb">
			<a href="/docs">Documentation</a>
			<span>/</span>
			<span>Installation</span>
		</nav>

		<div class="docs-layout">
			<div class="docs-content">
				<h1>Installation</h1>

				<p class="intro">
					Filamentum can be installed in several ways. Choose the method that works best for your workflow.
				</p>

				<section class="doc-section" id="laravel-installer">
					<h2>1. Via Laravel Installer (Recommended)</h2>
			<p>
				The easiest way to get started with Filamentum is using the Laravel installer with the <code>--using</code> flag:
			</p>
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
					<code>laravel new my-app --using=kanekescom/filamentum</code>
				</div>
			</div>
			<p class="note">
				<strong>Note:</strong> Make sure you have the latest version of Laravel Installer. For more information, see the
				<a href="https://laravel.com/docs/installation#the-laravel-installer" target="_blank" rel="noopener">official Laravel Installer documentation</a>.
			</p>
				</section>

				<section class="doc-section" id="composer-create-project">
					<h2>2. Via Composer Create-Project</h2>
			<p>
				Alternatively, you can use Composer's <code>create-project</code> command:
			</p>
			<div class="code-block">
				<div class="code-block__header">
					<div class="code-block__dots">
						<span class="code-block__dot code-block__dot--red"></span>
						<span class="code-block__dot code-block__dot--yellow"></span>
						<span class="code-block__dot code-block__dot--green"></span>
					</div>
					<button class="code-block__copy" onclick={(e) => copyToClipboard('composer create-project kanekescom/filamentum my-app', e)}>
						<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="9" y="9" width="13" height="13" rx="2" ry="2"></rect><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"></path></svg>
						<span>Copy</span>
					</button>
				</div>
				<div class="code-block__content">
					<code>composer create-project kanekescom/filamentum my-app</code>
				</div>
			</div>
				</section>

				<section class="doc-section" id="clone-github">
					<h2>3. Clone from GitHub</h2>
			<p>
				For more control, you can clone the repository directly:
			</p>
			<div class="code-block">
				<div class="code-block__header">
					<div class="code-block__dots">
						<span class="code-block__dot code-block__dot--red"></span>
						<span class="code-block__dot code-block__dot--yellow"></span>
						<span class="code-block__dot code-block__dot--green"></span>
					</div>
					<button class="code-block__copy" onclick={(e) => copyToClipboard('git clone https://github.com/kanekescom/filamentum.git my-app\ncd my-app\ncomposer install\ncp .env.example .env\nphp artisan key:generate\nphp artisan migrate', e)}>
						<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="9" y="9" width="13" height="13" rx="2" ry="2"></rect><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"></path></svg>
						<span>Copy</span>
					</button>
				</div>
				<div class="code-block__content">
					<code><span class="comment"># Clone the repository</span>git clone https://github.com/kanekescom/filamentum.git my-app

<span class="comment"># Navigate to the project</span>cd my-app

<span class="comment"># Install dependencies</span>composer install

<span class="comment"># Setup environment</span>cp .env.example .env
php artisan key:generate

<span class="comment"># Run migrations</span>php artisan migrate</code>
				</div>
			</div>
				</section>

				<section class="doc-section" id="creating-users">
					<h2>Creating Users</h2>
			<p>
				To access the Filament admin panel, you'll need to create user accounts.
			</p>

			<h3>Database Seeding (Recommended)</h3>
			<p>Run the database seeder to create predefined users with specific roles:</p>
			<div class="code-block">
				<div class="code-block__header">
					<div class="code-block__dots">
						<span class="code-block__dot code-block__dot--red"></span>
						<span class="code-block__dot code-block__dot--yellow"></span>
						<span class="code-block__dot code-block__dot--green"></span>
					</div>
					<button class="code-block__copy" onclick={(e) => copyToClipboard('php artisan db:seed', e)}>
						<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="9" y="9" width="13" height="13" rx="2" ry="2"></rect><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"></path></svg>
						<span>Copy</span>
					</button>
				</div>
				<div class="code-block__content">
					<code>php artisan db:seed</code>
				</div>
			</div>

			<h3>Interactive Command (Alternative)</h3>
			<p>Create users interactively using the Filament command:</p>
			<div class="code-block">
				<div class="code-block__header">
					<div class="code-block__dots">
						<span class="code-block__dot code-block__dot--red"></span>
						<span class="code-block__dot code-block__dot--yellow"></span>
						<span class="code-block__dot code-block__dot--green"></span>
					</div>
					<button class="code-block__copy" onclick={(e) => copyToClipboard('php artisan make:filament-user', e)}>
						<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="9" y="9" width="13" height="13" rx="2" ry="2"></rect><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"></path></svg>
						<span>Copy</span>
					</button>
				</div>
				<div class="code-block__content">
					<code>php artisan make:filament-user</code>
				</div>
			</div>
				</section>

				<div class="doc-nav">
					<a href="/docs" class="btn btn-secondary">← Back to Documentation</a>
					<a href="/docs/configuration" class="btn btn-primary">Configuration →</a>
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
		max-width: 700px;
	}

	.doc-section h2 {
		font-size: 1.5rem;
		margin-bottom: 0.75rem;
		padding-top: 0.75rem;
		border-top: 1px solid var(--color-border);
	}

	.doc-section h3 {
		font-size: 1.125rem;
		margin: 1.5rem 0 0.75rem;
	}

	.doc-section p {
		margin-bottom: 0.75rem;
		line-height: 1.7;
	}

	.doc-section > *:last-child {
		margin-bottom: 0;
	}

	.doc-section > p > code {
		background: var(--color-bg-secondary);
		padding: 0.125rem 0.375rem;
		border-radius: var(--radius-sm);
		font-size: 0.9em;
	}

	.note {
		margin-top: 1rem;
		background: rgba(99, 102, 241, 0.1);
		border-left: 3px solid var(--color-primary);
		padding: 1rem;
		border-radius: 0 var(--radius-sm) var(--radius-sm) 0;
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
</style>
