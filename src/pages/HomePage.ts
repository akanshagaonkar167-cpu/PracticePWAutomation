import { Locator, Page, expect } from "@playwright/test";



export class HomePage {
    readonly page: Page;
    readonly searchTextBox: Locator;
    constructor(page: Page) {
        this.page = page;
        this.searchTextBox = this.page.getByRole('combobox', { name: 'Search' });
    }

    async goTo(url: string) {
        await this.page.goto(url);
    }

    async validateUrl(expectedUrl: string) {
        expect(this.page).toHaveTitle(expectedUrl);
    }
    async searchVideo(keyword: string) {
        await this.searchTextBox.click();
        await this.searchTextBox.fill(keyword);
        await this.page.keyboard.press('Enter');
    }
}
