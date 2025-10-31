import { test, expect } from '@fixtures/test-fixtures';
import { ApiClient } from '@utils/apiClient';

test.describe('Public API example', () => {
  test('fetch repo issues from GitHub API', async ({ api }) => {
    const client = new ApiClient(api);
    const data = await client.get<any>('https://api.github.com/repos/microsoft/playwright/issues?per_page=1');
    expect(Array.isArray(data)).toBeTruthy();
  });
});
