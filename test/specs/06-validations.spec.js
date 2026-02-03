const LoginPage = require('../pageobjects/LoginPage');
const SignUpPage = require('../pageobjects/SignUpPage');

describe('Validações - Cenários de Teste', () => {
    
    beforeEach(async () => {
        await driver.reset();
    });

    it('CT10 - Deve validar campos obrigatórios vazios no login', async () => {
        await LoginPage.goToLoginTab();
        await LoginPage.loginButton.click();

        await driver.pause(1000);
        
        const stillOnLoginScreen = await LoginPage.loginButton.isDisplayed();
        expect(stillOnLoginScreen).toBe(true);
    });
});