import { test, expect } from '../../src/fixtures/TestFixture';
import testData from '../../test-data/qa/testdata.json';
type TestDataSet = {
    playwright: {
        search_text: string,
        url_redirect: string
    },
    cypress: {
        search_text: string,
        url_redirect: string
    },
    api: {
        search_text: string,
        url_redirect: string
    }
}
const typedTestDataSet = testData as TestDataSet
for (const typedTestData in typedTestDataSet) {
    const testData = typedTestDataSet[typedTestData as keyof TestDataSet];
    test(`Data Driven Json Test - ${typedTestData}`, async ({ page,homePage,searchResults }) => {

        await test.step('Navigate to the URL', async () => {
            await homePage.goTo(`${process.env.YOUTUBE_URL}`);
            await homePage.validateUrl('YouTube');
        })

        await test.step('enter video link', async () => {
            await homePage.searchVideo(testData.search_text);
            await searchResults.clickOnPlaylist(testData.search_text);
            await searchResults.validatePageUrl(testData.url_redirect);
        })
    })
}

