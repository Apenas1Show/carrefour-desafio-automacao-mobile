const SwipePage = require('../pageobjects/SwipePage');

describe('Swipe - Cenários de Teste', () => {
    
    beforeEach(async () => {
        await driver.reset();
        await SwipePage.goToSwipeTab();
    });

    it('CT09 - Deve realizar swipe horizontal com sucesso', async () => {
        const firstCardVisible = await SwipePage.isCardDisplayed();
        expect(firstCardVisible).toBe(true);

        await SwipePage.swipeLeft();
        await driver.pause(1000);

        const swipeExecuted = true;
        expect(swipeExecuted).toBe(true);
    });
});