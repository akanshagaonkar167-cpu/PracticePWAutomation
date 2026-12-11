import { expect, test } from '@playwright/test';
import { GitHubLoginPage } from '../../src/pages/GitHubLoginPage';
import { GitHubLandingPage } from '../../src/pages/GitHubLandingPage';
import ExcelJS from 'exceljs';
import { XMLParser } from 'fast-xml-parser';
import fs from 'fs';

test('File Actions on GitHub - Upload File',{tag:['@PlaywrightWithJenkins']}, async ({ page }) => {
    console.log('Upload file test');
    const gitHubLoginPage = new GitHubLoginPage(page);
    await gitHubLoginPage.login('TestersTalk', 'TestersTalk', 'Default');
    const gitHubLandingPage = new GitHubLandingPage(page);
    await gitHubLandingPage.validateWelcomeMsg();
    await gitHubLandingPage.uploadFiles('./docs/screenshot.png');
    await gitHubLandingPage.validateFileUpload("Selected: screenshot.png");
})

test('File Actions on GitHub - Download Excel File',{tag:['@PlaywrightWithJenkins']}, async ({ page }) => {
    const gitHubLoginPage = new GitHubLoginPage(page);
    await gitHubLoginPage.login('TestersTalk', 'TestersTalk', 'Default');
    const gitHubLandingPage = new GitHubLandingPage(page);
    await gitHubLandingPage.validateWelcomeMsg();
    await gitHubLandingPage.clickDownloadExcel("TestersTalk.xlsx");
    const FILE_DOWNLOADED = "./downloads/TestersTalk.xlsx";
    const workbook = new ExcelJS.Workbook();
    await workbook.xlsx.readFile(FILE_DOWNLOADED);
    const sheet = workbook.getWorksheet('TesterTalk');
    const row = await sheet?.getRow(2);
    const column = await row?.getCell(3);
    console.log(`Row 2 Column 3 Value: ${column}`);

})

test('File Actions on GitHub - Download Word File',{tag:['@PlaywrightWithJenkins']}, async ({ page }) => {
    const gitHubLoginPage = new GitHubLoginPage(page);
    await gitHubLoginPage.login('TestersTalk', 'TestersTalk', 'Default');
    const gitHubLandingPage = new GitHubLandingPage(page);
    await gitHubLandingPage.validateWelcomeMsg();
    await gitHubLandingPage.clickDownloadWord("TestersTalk.docx");
})

test.skip('File Actions on GitHub - Download XML File',{tag:['@PlaywrightWithJenkins']}, async ({ page }) => {
    const gitHubLoginPage = new GitHubLoginPage(page);
    await gitHubLoginPage.login('TestersTalk', 'TestersTalk', 'Default');
    const gitHubLandingPage = new GitHubLandingPage(page);
    await gitHubLandingPage.validateWelcomeMsg();
    await gitHubLandingPage.clickDownloadXML("TestersTalk.xml");
    const FILE_DOWNLOADED = "./downloads/TestersTalk.xml";
    const data = fs.readFileSync(FILE_DOWNLOADED, 'utf-8');
    const parser = new XMLParser({ ignoreAttributes: false });
    const xmlFile = parser.parse(data);
    console.log(JSON.stringify(xmlFile,null,2));
    const playlist = xmlFile.testersTalk.channel.playlists.playlist;
    const cypressPlayList = playlist.find((p: any) => p.title === 'Cypress by Testers Talk');
    console.log(JSON.stringify(cypressPlayList, null, 2));
    expect(cypressPlayList).toBeDefined();
    expect(cypressPlayList.url).toBe('https://youtube.com/playlist?list=PLUeDIlio4THEbdE2jWyBBxkWqjk4JmHHq&feature=shared');

})

test('File Actions on GitHub - Download PDF File', async ({ page }) => {
    const gitHubLoginPage = new GitHubLoginPage(page);
    await gitHubLoginPage.login('TestersTalk', 'TestersTalk', 'Default');
    const gitHubLandingPage = new GitHubLandingPage(page);
    await gitHubLandingPage.validateWelcomeMsg();
    await gitHubLandingPage.clickDownloadPDF("TestersTalk.pdf");
})