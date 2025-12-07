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

		<h1>Configuration</h1>

		<p class="intro">
			Filamentum provides several configuration options through environment variables in your <code>.env</code> file.
		</p>

		<section class="doc-section">
			<h2>Configuration File</h2>
			<p>
				All Filamentum settings are defined in <code>config/filamentum.php</code>. These settings can be overridden using environment variables.
			</p>
		</section>

		<section class="doc-section">
			<h2>Panel Path Configuration</h2>
			<p>
				You can change the URL path for the Filament admin panel:
			</p>
			<div class="code-block">
				<code>FILAMENTUM_PATH=app</code>
			</div>
			<p>
				The default path is <code>app</code>, making the admin panel accessible at <code>/app</code>.
				You can change this to any path like <code>admin</code> or <code>dashboard</code>.
			</p>
		</section>

		<section class="doc-section">
			<h2>Feature Toggles</h2>
			<p>
				Filamentum allows you to enable or disable various authentication features:
			</p>
			<div class="code-block">
				<code><span class="comment"># Registration</span>
FILAMENTUM_REGISTRATION=true

<span class="comment"># Password reset functionality</span>
FILAMENTUM_PASSWORD_RESET=true

<span class="comment"># Email verification</span>
FILAMENTUM_EMAIL_VERIFICATION=true

<span class="comment"># Email change verification</span>
FILAMENTUM_EMAIL_CHANGE_VERIFICATION=true

<span class="comment"># User profile management</span>
FILAMENTUM_PROFILE=true</code>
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

		<section class="doc-section">
			<h2>Laravel Sail</h2>
			<p>
				Filamentum comes with Laravel Sail pre-installed for Docker-based development. To start:
			</p>
			<div class="code-block">
				<code>./vendor/bin/sail up</code>
			</div>
			<p>
				Access your application at <a href="http://localhost" target="_blank" rel="noopener">http://localhost</a>.
			</p>
		</section>

		<section class="doc-section">
			<h2>Laravel Octane</h2>
			<p>
				For high-performance serving, install and start Octane:
			</p>
			<div class="code-block">
				<code><span class="comment"># Install Octane with FrankenPHP</span>
php artisan octane:install

<span class="comment"># Start Octane server</span>
php artisan octane:start</code>
			</div>
		</section>

		<div class="doc-nav">
			<a href="/docs/installation" class="btn btn-secondary">← Installation</a>
			<a href="/docs/packages" class="btn btn-primary">Packages →</a>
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

	.intro code {
		background: var(--color-bg-secondary);
		padding: 0.125rem 0.375rem;
		border-radius: var(--radius-sm);
		font-size: 0.9em;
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

	.doc-section p {
		margin-bottom: 1rem;
		line-height: 1.7;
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
</style>
