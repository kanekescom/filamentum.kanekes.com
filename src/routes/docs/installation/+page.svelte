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

		<h1>Installation</h1>

		<p class="intro">
			Filamentum can be installed in several ways. Choose the method that works best for your workflow.
		</p>

		<section class="doc-section">
			<h2>1. Via Laravel Installer (Recommended)</h2>
			<p>
				The easiest way to get started with Filamentum is using the Laravel installer with the <code>--using</code> flag:
			</p>
			<div class="code-block">
				<code>laravel new my-app --using=kanekescom/filamentum</code>
			</div>
			<p class="note">
				<strong>Note:</strong> Make sure you have the latest version of Laravel Installer. For more information, see the
				<a href="https://laravel.com/docs/installation#the-laravel-installer" target="_blank" rel="noopener">official Laravel Installer documentation</a>.
			</p>
		</section>

		<section class="doc-section">
			<h2>2. Via Composer Create-Project</h2>
			<p>
				Alternatively, you can use Composer's <code>create-project</code> command:
			</p>
			<div class="code-block">
				<code>composer create-project kanekescom/filamentum my-app</code>
			</div>
		</section>

		<section class="doc-section">
			<h2>3. Clone from GitHub</h2>
			<p>
				For more control, you can clone the repository directly:
			</p>
			<div class="code-block">
				<code><span class="comment"># Clone the repository</span>
git clone https://github.com/kanekescom/filamentum.git my-app

<span class="comment"># Navigate to the project</span>
cd my-app

<span class="comment"># Install dependencies</span>
composer install

<span class="comment"># Setup environment</span>
cp .env.example .env
php artisan key:generate

<span class="comment"># Run migrations</span>
php artisan migrate</code>
			</div>
		</section>

		<section class="doc-section">
			<h2>Creating Users</h2>
			<p>
				To access the Filament admin panel, you'll need to create user accounts.
			</p>

			<h3>Database Seeding (Recommended)</h3>
			<p>Run the database seeder to create predefined users with specific roles:</p>
			<div class="code-block">
				<code>php artisan db:seed</code>
			</div>

			<h3>Interactive Command (Alternative)</h3>
			<p>Create users interactively using the Filament command:</p>
			<div class="code-block">
				<code>php artisan make:filament-user</code>
			</div>
		</section>

		<div class="doc-nav">
			<a href="/docs" class="btn btn-secondary">← Back to Documentation</a>
			<a href="/docs/configuration" class="btn btn-primary">Configuration →</a>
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
		margin-bottom: 3rem;
		max-width: 700px;
	}

	.doc-section {
		margin-bottom: 3rem;
		max-width: 700px;
	}

	.doc-section h2 {
		font-size: 1.5rem;
		margin-bottom: 1rem;
		padding-top: 1rem;
		border-top: 1px solid var(--color-border);
	}

	.doc-section h3 {
		font-size: 1.125rem;
		margin: 1.5rem 0 0.75rem;
	}

	.doc-section p {
		margin-bottom: 1rem;
		line-height: 1.7;
	}

	.doc-section code {
		background: var(--color-bg-secondary);
		padding: 0.125rem 0.375rem;
		border-radius: var(--radius-sm);
		font-size: 0.9em;
	}

	.note {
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
</style>
