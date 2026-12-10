import 'dotenv/config';

export type EnvironmentName =
  'sprint1' | 'sprint2' | 'sprint3' | 'sprint4' | 'sprint5' | 'buggy' | 'local';

interface EnvUrls {
  baseURL: string;
  apiURL: string;
}

export interface EnvConfig extends EnvUrls {
  customerEmail: string;
  customerPassword: string;
  adminEmail: string;
  adminPassword: string;
}

const DOMAIN = 'practicesoftwaretesting.com';

const ENVIRONMENTS: Record<EnvironmentName, EnvUrls> = {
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

function requireEnv(name: string): string {
  const value = process.env[name]?.trim();
  if (!value) {
    throw new Error(
      `Missing required environment variable: ${name}. Copy .env.example to .env and populate all credentials.`
    );
  }
  return value;
}

const currentEnv = (process.env.TEST_ENV as EnvironmentName) || 'sprint5';

if (!ENVIRONMENTS[currentEnv]) {
  throw new Error(
    `Invalid TEST_ENV="${currentEnv}". Valid options: ${Object.keys(ENVIRONMENTS).join(', ')}`
  );
}

export const ENV: EnvConfig = {
  ...ENVIRONMENTS[currentEnv],
  customerEmail: requireEnv('CUSTOMER_EMAIL'),
  customerPassword: requireEnv('CUSTOMER_PASSWORD'),
  adminEmail: requireEnv('ADMIN_EMAIL'),
  adminPassword: requireEnv('ADMIN_PASSWORD'),
};
