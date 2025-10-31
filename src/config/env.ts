export type Env = {
  baseURL: string;
  allureOwner?: string;
  allureSuite?: string;
};

export const env: Env = {
  baseURL: process.env.BASE_URL || 'http://localhost:3000',
  allureOwner: process.env.ALLURE_OWNER,
  allureSuite: process.env.ALLURE_SUITE,
};
