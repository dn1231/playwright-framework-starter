import { test, expect } from '@fixtures/test-fixtures';

test.describe('Home page', () => {
  test('navigates to docs via Get started', async ({ pages }) => {
    await pages.home.goto();
    await pages.home.clickGetStarted();
    await pages.home.assertOnDocs();
  });
});
