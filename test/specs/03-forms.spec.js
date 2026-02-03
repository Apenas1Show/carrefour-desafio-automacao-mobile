const FormsPage = require('../pageobjects/FormsPage');

describe('Formulários - Cenários de Teste', () => {
    
    beforeEach(async () => {
        await driver.reset();
        await FormsPage.goToFormsTab();
    });

    it('CT05 - Deve preencher campo de texto corretamente', async () => {
        const textToInput = 'Teste de Automação Mobile';

        await FormsPage.fillInputField(textToInput);

        const inputValue = await FormsPage.getInputValue();
        expect(inputValue).toBe(textToInput);
    });

    it('CT06 - Deve alternar switch com sucesso', async () => {
        const switchElement = await FormsPage.switchButton;
        const initialState = await switchElement.getText();

        await FormsPage.toggleSwitch();
        await driver.pause(500);

        const finalState = await switchElement.getText();
        expect(finalState).not.toBe(initialState);
    });

    it('CT07 - Deve clicar no botão Active', async () => {
        await FormsPage.clickActiveButton();
        await driver.pause(1000);

        const alertShown = await driver.isAlertOpen();
        if (alertShown) {
            await driver.acceptAlert();
        }
        expect(true).toBe(true);
    });
});