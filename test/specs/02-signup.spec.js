const SignUpPage = require('../pageobjects/SignUpPage');

describe('Cadastro - Cenários de Teste', () => {
    
    beforeEach(async () => {
        await driver.reset();
    });

    it('CT03 - Deve realizar cadastro com sucesso', async () => {
        const timestamp = Date.now();
        const email = `test${timestamp}@example.com`;
        const password = 'Test@123';

        await SignUpPage.signUp(email, password, password);

        await driver.pause(2000);
        const isSuccess = await SignUpPage.isSuccessMessageDisplayed();
        expect(isSuccess).toBe(true);
    });

    it('CT04 - Deve exibir erro quando senhas não coincidem', async () => {
        const email = 'test@example.com';
        const password = 'Test@123';
        const wrongConfirmPassword = 'DifferentPass@123';

        await SignUpPage.goToSignUpTab();
        await SignUpPage.emailInput.setValue(email);
        await SignUpPage.passwordInput.setValue(password);
        await SignUpPage.confirmPasswordInput.setValue(wrongConfirmPassword);
        await SignUpPage.signUpButton.click();

        await driver.pause(1000);
        const isErrorDisplayed = await SignUpPage.isErrorMessageDisplayed();
        expect(isErrorDisplayed).toBe(true);
    });
});