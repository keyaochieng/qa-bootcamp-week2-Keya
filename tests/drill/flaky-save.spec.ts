import { expect, test } from "@playwright/test";
import { pathToFileURL } from "url";
import path from "path";

test('Save on html file', async ({ page }) => {
    const fileUrl = pathToFileURL(path.join(__dirname, 'index.html')).href;
    await page.goto(fileUrl);

    await page.locator('#save').click();

    await expect(page.locator('#status')).toHaveText('Saved');

});