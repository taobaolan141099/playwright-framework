import { Page, expect } from '@playwright/test';
import { BasePage } from './base.page';

export class HomePage extends BasePage {
    constructor(page: Page) {
        super(page);
    }

    postTitle(title: string) {
        return this.page.getByRole('link', { name: title });
    }

    async clickPost(title: string) {
        await this.postTitle(title).click();
    }

    searchInput() {
        return this.page.locator('input[type="search"]');
    }

    async search(keyword: string) {
        await this.searchInput().fill(keyword);
        await this.page.getByRole('button', { name: 'Search' }).click();
    }
}