import { test as base, APIRequestContext, request } from '@playwright/test';
import { HomePage } from '@pages/HomePage';

type Pages = {
  home: HomePage;
};

type Fixtures = {
  pages: Pages;
  api: APIRequestContext;
};

export const test = base.extend<Fixtures>({
  api: async ({ playwright, baseURL }, use) => {
    const ctx = await request.newContext({ baseURL });
    await use(ctx);
    await ctx.dispose();
  },

  pages: async ({ page }, use) => {
    const pages: Pages = {
      home: new HomePage(page),
    };
    await use(pages);
  },
});

export { expect } from '@playwright/test';
