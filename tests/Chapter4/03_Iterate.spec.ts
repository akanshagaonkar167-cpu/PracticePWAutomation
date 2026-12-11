import { test, expect } from '@playwright/test';
test('Iterate test', async ({ page }) => {
    await page.goto('https://github.com/BakkappaN');
    const repos = await page.$$('.repo');
    console.log(`The total number of links: ${repos.length}`);
    for (const repo of repos) {
        const repoName = (await repo.innerText());
        console.log(`The repo name in for of loop: ${repoName}`);
    }
    console.log("---------------------------------------------")
    for (let index = 0; index < repos.length; index++) {
        const repoName = await repos[index].textContent();
        console.log(`The repo name in for loop: ${repoName}`)
    }
    console.log("---------------------------------------------")
    const repolinks = await page.locator('.repo');
    const count = await repolinks.count();
    for (let index = 0; index < count; index++) {
        const repoName = await repolinks.nth(index).textContent();
        console.log(`The repo name in for loop: ${repoName}`)
    }
})