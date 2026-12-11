import { Locator, Page} from '@playwright/test';

export class GitHubLoginPage{
    readonly page:Page;
    readonly enterUserNameTextBox: Locator;
    readonly enterPasswordTextBox: Locator;
    readonly selectAppNameComboBox: Locator;
    readonly loginButton:Locator;

    constructor(page:Page){
        this.page=page;
        this.enterUserNameTextBox=this.page.getByPlaceholder('Username');
        this.enterPasswordTextBox=this.page.getByPlaceholder('Password');
        this.selectAppNameComboBox=this.page.locator("select[id='appName']");
        this.loginButton=this.page.getByRole('button',{name:'Login'});
    }

    async goToUrl(){
        await this.page.goto(`${process.env.GITHUB_PRACTICE_URL}`);
    }
    async enterUserName(userName:string){
        await this.enterUserNameTextBox.click();
        await this.enterUserNameTextBox.fill(userName);
    }

    async enterPassword(password:string){
        await this.enterPasswordTextBox.click();
        await this.enterPasswordTextBox.fill(password);
    }

    async selectAppName(appName:string){
        await this.selectAppNameComboBox.first().click();
        await this.page.getByRole('option',{name:`'${appName}'`,exact:true}).click();
    }
    async clickLogin(){
        await this.loginButton.click();
    }

    async login(userName:string,password:string,appname:string){
        await this.goToUrl();
        await this.enterUserName(userName);
        await this.enterPassword(password);
        //await this.selectAppName(appname);
        await this.clickLogin();
    }
}