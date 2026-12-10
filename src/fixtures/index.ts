import { expect, mergeTests } from '@playwright/test';
import { test as apiTest } from './api.fixture';
import { test as webTest } from './web.fixture';

export const test = mergeTests(apiTest, webTest);
export { expect };
