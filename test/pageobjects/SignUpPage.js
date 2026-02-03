const BasePage = require('./BasePage');

class SignUpPage {
    // Seletores
    get signUpTab() { return $('~Sign up'); }
    get emailInput() { return $('~input-email'); }
    get passwordInput() { return $('~input-password'); }
    get confirmPasswordInput() { return $('~input-repeat-password'); }
    get signUpButton() { return $('~button-SIGN UP'); }
    get successMessage() { return $('android=new UiSelector().textContains("You successfully signed up")'); }
    get errorMessage() { return $('android=new UiSelector().textContains("Please enter")'); }

    async goToSignUpTab() {
        await BasePage.click(this.signUpTab);
    }

    async signUp(email, password, confirmPassword) {
        await this.goToSignUpTab();
        await BasePage.setValue(this.emailInput, email);
        await BasePage.setValue(this.passwordInput, password);
        await BasePage.setValue(this.confirmPasswordInput, confirmPassword);
        await BasePage.click(this.signUpButton);
    }

    async isSuccessMessageDisplayed() {
        return await BasePage.isDisplayed(this.successMessage);
    }

    async isErrorMessageDisplayed() {
        return await BasePage.isDisplayed(this.errorMessage);
    }
}

module.exports = new SignUpPage();