import BaseLocator from "../../../../base/base-locator";

export default class LoginLocator extends BaseLocator {
    // TODO: ganti dengan selector yang sesuai aplikasi Anda
    static inputEmail: string = '#email';
    static inputPassword: string = '#password';
    static buttonLogin: string = `button[type="submit"]`;
    static errorMessage: string = '.error-message';
}
