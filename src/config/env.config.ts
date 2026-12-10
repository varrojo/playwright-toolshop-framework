export type EnvironmentName =
  'sprint1' | 'sprint2' | 'sprint3' | 'sprint4' | 'sprint5' | 'buggy' | 'local';

interface EnvConfig {
  baseURL: string;
  apiURL: string;
}

const DOMAIN = 'practicesoftwaretesting.com';

const ENVIRONMENTS: Record<EnvironmentName, EnvConfig> = {
  sprint1: {
    baseURL: `https://v1.${DOMAIN}`,
    apiURL: `https://api-v1.${DOMAIN}`,
  },
  sprint2: {
    baseURL: `https://v2.${DOMAIN}`,
    apiURL: `https://api-v2.${DOMAIN}`,
  },
  sprint3: {
    baseURL: `https://v3.${DOMAIN}`,
    apiURL: `https://api-v3.${DOMAIN}`,
  },
  sprint4: {
    baseURL: `https://v4.${DOMAIN}`,
    apiURL: `https://api-v4.${DOMAIN}`,
  },
  sprint5: {
    baseURL: `https://${DOMAIN}`,
    apiURL: `https://api.${DOMAIN}`,
  },
  buggy: {
    baseURL: `https://with-bugs.${DOMAIN}`,
    apiURL: `https://api-with-bugs.${DOMAIN}`,
  },
  local: {
    baseURL: 'http://localhost:4200',
    apiURL: 'http://localhost:8091',
  },
};

const currentEnv = (process.env.TEST_ENV as EnvironmentName) || 'sprint5';

if (!ENVIRONMENTS[currentEnv]) {
  throw new Error(
    `Invalid TEST_ENV="${currentEnv}". Valid options: ${Object.keys(ENVIRONMENTS).join(', ')}`
  );
}

export const ENV = ENVIRONMENTS[currentEnv];
