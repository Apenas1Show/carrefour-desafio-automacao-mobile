const LoginPage = require('../pageobjects/LoginPage');

describe('Login - Cenários de Teste', () => {
    
    beforeEach(async () => {
        await driver.reset();
    });

    it('CT01 - Deve realizar login com credenciais válidas', async () => {
        const validEmail = 'test@example.com';
        const validPassword = 'Test@123';

        await LoginPage.login(validEmail, validPassword);

        await driver.pause(2000);
        const isSuccess = await LoginPage.isSuccessMessageDisplayed();
        expect(isSuccess).toBe(true);
    });

    it('CT02 - Deve exibir erro ao fazer login com email inválido', async () => {
        const invalidEmail = 'emailinvalido';
        const password = 'Test@123';

        await LoginPage.goToLoginTab();
        await LoginPage.emailInput.setValue(invalidEmail);
        await LoginPage.passwordInput.setValue(password);
        await LoginPage.loginButton.click();

        const isErrorDisplayed = await LoginPage.isErrorMessageDisplayed();
        expect(isErrorDisplayed).toBe(true);
        
        const errorText = await LoginPage.getErrorMessageText();
        expect(errorText).toContain('valid email');
    });
});