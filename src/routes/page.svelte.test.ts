import { describe, test, expect } from 'vitest';
import '@testing-library/jest-dom/vitest';
import { render, screen } from '@testing-library/svelte';
import type { News } from '$lib/cms/types';
import Page from './+page.svelte';

const news: News = {
	id: 'news-1',
	createdAt: '2026-01-01T00:00:00.000Z',
	updatedAt: '2026-01-01T00:00:00.000Z',
	publishedAt: '2026-01-01T00:00:00.000Z',
	revisedAt: '2026-01-01T00:00:00.000Z',
	title: 'テストのお知らせ',
	content: '<p>本文</p>'
};

describe('/+page.svelte', () => {
	test('should show the empty message when there is no news', () => {
		render(Page, { props: { data: { newsList: [] } } });
		expect(screen.getByText('お知らせはまだありません。')).toBeInTheDocument();
	});

	test('should render each news title as a heading', () => {
		render(Page, { props: { data: { newsList: [news] } } });
		expect(screen.getByRole('heading', { level: 2, name: 'テストのお知らせ' })).toBeInTheDocument();
		expect(screen.queryByText('お知らせはまだありません。')).not.toBeInTheDocument();
	});
});
