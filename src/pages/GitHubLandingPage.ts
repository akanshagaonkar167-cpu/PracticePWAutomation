import {Locator, Page,expect} from '@playwright/test'
import { match } from 'node:assert';

export class GitHubLandingPage{
    readonly page:Page;
    readonly welcomeMsg: Locator;
    readonly fileInputCTA: Locator;
    readonly uploadedFileLabel: Locator;
    readonly downloadExcelLink: Locator;
    readonly downloadWordLink:Locator;
    readonly downloadXMLLink: Locator;
    readonly downloadPDFLink:Locator;

    constructor(page:Page){
        this.page=page;
        this.welcomeMsg=this.page.locator("#welcomeMsg");
        this.fileInputCTA=this.page.locator("#fileInput");
        this.uploadedFileLabel=this.page.locator("#fileName");
        this.downloadExcelLink=this.page.getByRole('link',{name:'Download Excel'});
        this.downloadWordLink=this.page.getByRole('link',{name:'Download Word'});
        this.downloadXMLLink=this.page.getByRole('link',{name:'Download XML'});
        this.downloadPDFLink=this.page.getByRole('link',{name:'Download PDF'});

    }

    async validateWelcomeMsg(){
        await expect(this.welcomeMsg).toBeVisible();
    }

    async uploadFiles(fileName:string){
        await expect(this.fileInputCTA).toBeEnabled();
        await this.fileInputCTA.setInputFiles(fileName);
    }

    async validateFileUpload(fileName:string){
        await expect(this.uploadedFileLabel).toHaveText(fileName);
    }

    async clickDownloadExcel(filename:string){
        const [download]=await Promise.all([
            this.page.waitForEvent('download'),
            this.downloadExcelLink.click()
        ]);

        console.log('Files Downloaded: '+download.suggestedFilename());
        await expect(download.suggestedFilename()).toBe(filename);
        await download.saveAs("./downloads/"+download.suggestedFilename());
    }

    async clickDownloadWord(filename:string){
        const [download]=await Promise.all([
            this.page.waitForEvent('download'),
            this.downloadWordLink.click()
        ]);

        console.log('Files Downloaded: '+download.suggestedFilename());
        await expect(download.suggestedFilename()).toBe(filename);
        await download.saveAs("./downloads/"+download.suggestedFilename());

    }

    async clickDownloadXML(filename:string){
        const [download]=await Promise.all([
            this.page.waitForEvent('download'),
            this.downloadXMLLink.click()
        ]);

        console.log('Files Downloaded: '+download.suggestedFilename());
        await expect(download.suggestedFilename()).toBe(filename);
        await download.saveAs("./downloads/"+download.suggestedFilename());

    }

    async clickDownloadPDF(filename:string){
        const [download]=await Promise.all([
            this.page.waitForEvent('download'),
            this.downloadPDFLink.click()
        ]);

        console.log('Files Downloaded: '+download.suggestedFilename());
        await expect(download.suggestedFilename()).toBe(filename);
        await download.saveAs("./downloads/"+download.suggestedFilename());

    }
}