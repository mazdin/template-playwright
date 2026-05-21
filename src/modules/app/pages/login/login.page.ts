import LoginLocator from "./login.locator";
import Element from "../../../../base/objects/Element";
import LoginScenario from "./login.scenario";
import BaseAppPage from "../../base/base-app-page";

export default class LoginPage extends BaseAppPage implements LoginScenario {
    private email = process.env.USEREMAIL ?? "";
    private password = process.env.PASSWORD ?? "";

    pageUrl = (): string => this.urls.get.login.loginUrl;

    shouldHave(): Element[] {
        return [
            // TODO: definisikan elemen awal yang harus ada di halaman login
            Element.of(LoginLocator.inputEmail, ''),
            Element.of(LoginLocator.inputPassword, ''),
            Element.ofButton("Login", false),
        ];
    }

    async performLogin(): Promise<void> {
        await this.fill(LoginLocator.inputEmail, this.email);
        await this.fill(LoginLocator.inputPassword, this.password);
        await this.expectEnabled(LoginLocator.buttonLogin);
        await this.click(LoginLocator.buttonLogin);
        await this.waitForUrl(this.urls.get.dashboard.dashboardUrl);
    }

    async performWrongLogin(): Promise<void> {
        await this.fill(LoginLocator.inputEmail, "wrong@example.com");
        await this.fill(LoginLocator.inputPassword, "wrongpassword");
        await this.click(LoginLocator.buttonLogin);
        await this.expectVisible(LoginLocator.errorMessage);
    }
}
