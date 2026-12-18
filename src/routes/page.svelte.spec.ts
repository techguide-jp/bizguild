import { page } from 'vitest/browser';
import { describe, expect, it, vi } from 'vitest';
import { render } from 'vitest-browser-svelte';
import Page from './+page.svelte';

// Components run outside the SvelteKit router in isolated browser tests.
vi.mock('$app/env/public', () => ({
	PUBLIC_FEEDBACK_URL: 'https://example.invalid/feedback',
	PUBLIC_WAITLIST_FORM_URL: 'https://example.invalid/waitlist'
}));
vi.mock('$app/state', () => ({ page: { url: new URL('http://localhost/') } }));
vi.mock('$app/paths', () => ({ resolve: (route: string) => route }));

describe('/+page.svelte', () => {
	it('should render h1', async () => {
		render(Page);

		const heading = page.getByRole('heading', { level: 1 });
		await expect.element(heading).toBeInTheDocument();
	});
});
