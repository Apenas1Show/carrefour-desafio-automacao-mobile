const BasePage = require('./BasePage');

class LoginPage {
    get loginTab() { return $('~Login'); }
    get emailInput() { return $('~input-email'); }
    get passwordInput() { return $('~input-password'); }
    get loginButton() { return $('~button-LOGIN'); }
    get signUpTab() { return $('~Sign up'); }
    get errorMessage() { return $('//*[@text="Please enter a valid email address"]'); }
    get successMessage() { return $('android=new UiSelector().textContains("You are logged in")'); }

    async goToLoginTab() {
        await BasePage.click(this.loginTab);
    }

    async login(email, password) {
        await this.goToLoginTab();
        await BasePage.setValue(this.emailInput, email);
        await BasePage.setValue(this.passwordInput, password);
        await BasePage.click(this.loginButton);
    }

    async isErrorMessageDisplayed() {
        return await BasePage.isDisplayed(this.errorMessage);
    }

    async isSuccessMessageDisplayed() {
        return await BasePage.isDisplayed(this.successMessage);
    }

    async getErrorMessageText() {
        return await BasePage.getText(this.errorMessage);
    }
}

module.exports = new LoginPage();