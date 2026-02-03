const LoginPage = require('../pageobjects/LoginPage');
const FormsPage = require('../pageobjects/FormsPage');
const SwipePage = require('../pageobjects/SwipePage');

describe('Navegação - Cenários de Teste', () => {
    
    beforeEach(async () => {
        await driver.reset();
    });

    it('CT08 - Deve navegar entre diferentes abas do aplicativo', async () => {
        await LoginPage.goToLoginTab();
        const loginTabDisplayed = await LoginPage.loginButton.isDisplayed();
        expect(loginTabDisplayed).toBe(true);

        await FormsPage.goToFormsTab();
        const formsInputDisplayed = await FormsPage.inputField.isDisplayed();
        expect(formsInputDisplayed).toBe(true);

        await SwipePage.goToSwipeTab();
        await driver.pause(1000);
        const swipeCardDisplayed = await SwipePage.isCardDisplayed();
        expect(swipeCardDisplayed).toBe(true);
    });
});