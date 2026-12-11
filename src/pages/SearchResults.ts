import { Locator, Page, expect } from "@playwright/test";



export class SearchResults {
    readonly page: Page;
    constructor(page: Page) {
        this.page = page;
    }

    async clickOnPlaylist(link: string) {
        await this.page.getByRole('link', { name: link }).first().click();
    }

    async validatePageUrl(url: string) {
        expect(this.page, "The redirect url does not match the actual url").toHaveURL(url);
    }
}
