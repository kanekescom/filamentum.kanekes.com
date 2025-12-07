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
		{ id: 'config-file', title: 'Configuration File' },
		{ id: 'panel-path', title: 'Panel Path Configuration' },
		{ id: 'feature-toggles', title: 'Feature Toggles' },
		{ id: 'laravel-sail', title: 'Laravel Sail' },
		{ id: 'laravel-octane', title: 'Laravel Octane' }
	];
</script>

<svelte:head>
	<title>Configuration - Filamentum Documentation</title>
</svelte:head>

<div class="docs-page">
	<div class="container">
		<nav class="breadcrumb">
			<a href="/docs">Documentation</a>
			<span>/</span>
			<span>Configuration</span>
		</nav>

		<div class="docs-layout">
			<div class="docs-content">
				<h1>Configuration</h1>

				<p class="intro">
					Filamentum provides several configuration options through environment variables in your <code>.env</code> file.
				</p>

				<section class="doc-section" id="config-file">
					<h2>Configuration File</h2>
					<p>
						All Filamentum settings are defined in <code>config/filamentum.php</code>. These settings can be overridden using environment variables.
					</p>
				</section>

				<section class="doc-section" id="panel-path">
					<h2>Panel Path Configuration</h2>
			<p>
				You can change the URL path for the Filament admin panel:
			</p>
			<div class="code-block">
				<div class="code-block__header">
					<div class="code-block__dots">
						<span class="code-block__dot code-block__dot--red"></span>
						<span class="code-block__dot code-block__dot--yellow"></span>
						<span class="code-block__dot code-block__dot--green"></span>
					</div>
					<button class="code-block__copy" onclick={(e) => copyToClipboard('FILAMENTUM_PATH=app', e)}>
						<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="9" y="9" width="13" height="13" rx="2" ry="2"></rect><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"></path></svg>
						<span>Copy</span>
					</button>
				</div>
				<div class="code-block__content">
					<code>FILAMENTUM_PATH=app</code>
				</div>
			</div>
			<p>
				The default path is <code>app</code>, making the admin panel accessible at <code>/app</code>.
				You can change this to any path like <code>admin</code> or <code>dashboard</code>.
			</p>
				</section>

				<section class="doc-section" id="feature-toggles">
					<h2>Feature Toggles</h2>
			<p>
				Filamentum allows you to enable or disable various authentication features:
			</p>
			<div class="code-block">
				<div class="code-block__header">
					<div class="code-block__dots">
						<span class="code-block__dot code-block__dot--red"></span>
						<span class="code-block__dot code-block__dot--yellow"></span>
						<span class="code-block__dot code-block__dot--green"></span>
					</div>
					<button class="code-block__copy" onclick={(e) => copyToClipboard('FILAMENTUM_REGISTRATION=true\nFILAMENTUM_PASSWORD_RESET=true\nFILAMENTUM_EMAIL_VERIFICATION=true\nFILAMENTUM_EMAIL_CHANGE_VERIFICATION=true\nFILAMENTUM_PROFILE=true', e)}>
						<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="9" y="9" width="13" height="13" rx="2" ry="2"></rect><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"></path></svg>
						<span>Copy</span>
					</button>
				</div>
				<div class="code-block__content">
					<code><span class="comment"># Registration</span>FILAMENTUM_REGISTRATION=true

<span class="comment"># Password reset functionality</span>FILAMENTUM_PASSWORD_RESET=true

<span class="comment"># Email verification</span>FILAMENTUM_EMAIL_VERIFICATION=true

<span class="comment"># Email change verification</span>FILAMENTUM_EMAIL_CHANGE_VERIFICATION=true

<span class="comment"># User profile management</span>FILAMENTUM_PROFILE=true</code>
				</div>
			</div>

			<div class="config-table">
				<table>
					<thead>
						<tr>
							<th>Variable</th>
							<th>Default</th>
							<th>Description</th>
						</tr>
					</thead>
					<tbody>
						<tr>
							<td><code>FILAMENTUM_REGISTRATION</code></td>
							<td>false</td>
							<td>Enable/disable user registration</td>
						</tr>
						<tr>
							<td><code>FILAMENTUM_PASSWORD_RESET</code></td>
							<td>false</td>
							<td>Enable/disable password reset</td>
						</tr>
						<tr>
							<td><code>FILAMENTUM_EMAIL_VERIFICATION</code></td>
							<td>false</td>
							<td>Enable/disable email verification</td>
						</tr>
						<tr>
							<td><code>FILAMENTUM_EMAIL_CHANGE_VERIFICATION</code></td>
							<td>false</td>
							<td>Enable/disable email change verification</td>
						</tr>
						<tr>
							<td><code>FILAMENTUM_PROFILE</code></td>
							<td>true</td>
							<td>Enable/disable user profile management</td>
						</tr>
					</tbody>
				</table>
			</div>
				</section>

				<section class="doc-section" id="laravel-sail">
					<h2>Laravel Sail</h2>
			<p>
				Filamentum comes with Laravel Sail pre-installed for Docker-based development. To start:
			</p>
			<div class="code-block">
				<div class="code-block__header">
					<div class="code-block__dots">
						<span class="code-block__dot code-block__dot--red"></span>
						<span class="code-block__dot code-block__dot--yellow"></span>
						<span class="code-block__dot code-block__dot--green"></span>
					</div>
					<button class="code-block__copy" onclick={(e) => copyToClipboard('./vendor/bin/sail up', e)}>
						<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="9" y="9" width="13" height="13" rx="2" ry="2"></rect><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"></path></svg>
						<span>Copy</span>
					</button>
				</div>
				<div class="code-block__content">
					<code>./vendor/bin/sail up</code>
				</div>
			</div>
			<p>
				Access your application at <a href="http://localhost" target="_blank" rel="noopener">http://localhost</a>.
			</p>
				</section>

				<section class="doc-section" id="laravel-octane">
					<h2>Laravel Octane</h2>
			<p>
				For high-performance serving, install and start Octane:
			</p>
			<div class="code-block">
				<div class="code-block__header">
					<div class="code-block__dots">
						<span class="code-block__dot code-block__dot--red"></span>
						<span class="code-block__dot code-block__dot--yellow"></span>
						<span class="code-block__dot code-block__dot--green"></span>
					</div>
					<button class="code-block__copy" onclick={(e) => copyToClipboard('php artisan octane:install\nphp artisan octane:start', e)}>
						<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="9" y="9" width="13" height="13" rx="2" ry="2"></rect><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"></path></svg>
						<span>Copy</span>
					</button>
				</div>
				<div class="code-block__content">
					<code><span class="comment"># Install Octane with FrankenPHP</span>php artisan octane:install

<span class="comment"># Start Octane server</span>php artisan octane:start</code>
				</div>
			</div>
				</section>

				<div class="doc-nav">
					<a href="/docs/installation" class="btn btn-secondary">← Installation</a>
					<a href="/docs/packages" class="btn btn-primary">Packages →</a>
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

	.intro code {
		background: var(--color-bg-secondary);
		padding: 0.125rem 0.375rem;
		border-radius: var(--radius-sm);
		font-size: 0.9em;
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

	.doc-section p {
		margin-bottom: 0.75rem;
		line-height: 1.7;
	}

	.doc-section > *:last-child {
		margin-bottom: 0;
	}

	.doc-section p code {
		background: var(--color-bg-secondary);
		padding: 0.125rem 0.375rem;
		border-radius: var(--radius-sm);
		font-size: 0.9em;
	}

	.config-table {
		margin-top: 1.5rem;
		overflow-x: auto;
	}

	table {
		width: 100%;
		border-collapse: collapse;
	}

	th, td {
		padding: 0.75rem;
		text-align: left;
		border-bottom: 1px solid var(--color-border);
	}

	th {
		background: var(--color-bg-secondary);
		font-weight: 600;
		font-size: 0.875rem;
	}

	td {
		font-size: 0.875rem;
	}

	td code {
		background: var(--color-bg-secondary);
		padding: 0.125rem 0.375rem;
		border-radius: var(--radius-sm);
		font-size: 0.85em;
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
