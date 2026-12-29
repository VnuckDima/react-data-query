import { test, expect } from '@playwright/test';

const repoSearchPage1 = {
  total_count: 25,
  items: Array.from({ length: 10 }, (_, i) => ({
    id: i + 1,
    name: `repo-${i + 1}`,
    full_name: `org/repo-${i + 1}`,
    html_url: `https://github.com/org/repo-${i + 1}`,
    description: `Description ${i + 1}`,
    stargazers_count: 100 - i,
    language: 'TypeScript',
    owner: { login: 'org', avatar_url: 'https://example.com/org.png' },
  })),
};

const repoSearchPage2 = {
  total_count: 25,
  items: Array.from({ length: 10 }, (_, i) => ({
    id: i + 11,
    name: `repo-${i + 11}`,
    full_name: `org/repo-${i + 11}`,
    html_url: `https://github.com/org/repo-${i + 11}`,
    description: `Description ${i + 11}`,
    stargazers_count: 90 - i,
    language: 'TypeScript',
    owner: { login: 'org', avatar_url: 'https://example.com/org.png' },
  })),
};

const repoDetail = {
  id: 1,
  name: 'repo-1',
  full_name: 'org/repo-1',
  description: 'Description 1',
  stargazers_count: 100,
  forks_count: 10,
  open_issues_count: 2,
  language: 'TypeScript',
  html_url: 'https://github.com/org/repo-1',
  owner: { login: 'org', avatar_url: 'https://example.com/org.png' },
};

test('search and paginate', async ({ page }) => {
  await page.route('**/search/repositories**', async (route) => {
    const url = new URL(route.request().url());
    const pageNum = url.searchParams.get('page');
    await route.fulfill({
      status: 200,
      contentType: 'application/json',
      body: JSON.stringify(pageNum === '2' ? repoSearchPage2 : repoSearchPage1),
    });
  });

  await page.goto('/');
  await expect(page.getByText('org/repo-1', { exact: true })).toBeVisible();
  await expect(page.getByText('Page 1 of 3')).toBeVisible();

  await page.getByRole('button', { name: 'Next' }).click();
  await expect(page.getByText('org/repo-11', { exact: true })).toBeVisible();
  await expect(page.getByText('Page 2 of 3')).toBeVisible();
});

test('opens detail and serves it from cache on reopen', async ({ page }) => {
  let detailCalls = 0;
  await page.route('**/search/repositories**', async (route) => {
    await route.fulfill({
      status: 200,
      contentType: 'application/json',
      body: JSON.stringify(repoSearchPage1),
    });
  });
  await page.route('**/repos/org/repo-1', async (route) => {
    detailCalls += 1;
    await route.fulfill({
      status: 200,
      contentType: 'application/json',
      body: JSON.stringify(repoDetail),
    });
  });

  await page.goto('/');
  await page.getByRole('button', { name: /org\/repo-1/ }).click();
  await expect(page.getByText('Forks')).toBeVisible();
  await expect(page.getByText('10', { exact: true })).toBeVisible();
  expect(detailCalls).toBe(1);

  await page.getByRole('button', { name: 'Close' }).click();
  await page.getByRole('button', { name: /org\/repo-1/ }).click();
  await expect(page.getByText('Forks')).toBeVisible();
  expect(detailCalls).toBe(1);
});

test('manual refresh triggers refetch', async ({ page }) => {
  let searchCalls = 0;
  await page.route('**/search/repositories**', async (route) => {
    searchCalls += 1;
    await route.fulfill({
      status: 200,
      contentType: 'application/json',
      body: JSON.stringify(repoSearchPage1),
    });
  });

  await page.goto('/');
  await expect(page.getByText('org/repo-1', { exact: true })).toBeVisible();
  const before = searchCalls;

  await page.getByRole('button', { name: 'Refresh data' }).click();
  await expect.poll(() => searchCalls).toBeGreaterThan(before);
});

test('shows loading and error states', async ({ page }) => {
  let releaseResponse: (() => void) | undefined;
  const responseGate = new Promise<void>((resolve) => {
    releaseResponse = resolve;
  });

  await page.route('**/search/repositories**', async (route) => {
    await responseGate;
    await route.fulfill({
      status: 403,
      contentType: 'application/json',
      body: JSON.stringify({ message: 'API rate limit exceeded' }),
    });
  });

  await page.goto('/');
  await expect(page.getByText('Loading results...')).toBeVisible();
  releaseResponse?.();

  await expect(page.getByRole('alert')).toContainText('Failed to load results');
  await expect(page.getByRole('alert')).toContainText('API rate limit exceeded');
});
