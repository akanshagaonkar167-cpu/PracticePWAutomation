import { test as base } from '@playwright/test';
import fs from 'fs';
import { HomePage } from '../pages/HomePage';
import { SearchResults } from '../pages/SearchResults';

export const test = base.extend<{
    saveLogs: void;
    homePage: HomePage;
    searchResults: SearchResults;
}>({
    saveLogs: [async ({ page }, use, testInfo) => {
        const logs: string[] = [];
        console.log('Global Message Start');
        page.on('console', (msg) => logs.push(msg.text()));
        await use();
        if (testInfo.status !== testInfo.expectedStatus) {
            fs.writeFileSync(`logs-${testInfo.title}.txt`, logs.join('\n'));

        }
        console.log('Global Message End');

    }
        , { auto: true }],
    homePage: async ({ page }, use) => {
        const homePage = new HomePage(page);
        await use(homePage)
    },
    searchResults: async ({ page }, use) => {
        const searchResults = new SearchResults(page);
        await use(searchResults);
    }
},
);

export { expect } from '@playwright/test';