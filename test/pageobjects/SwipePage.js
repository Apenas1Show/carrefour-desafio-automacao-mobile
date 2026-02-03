const BasePage = require('./BasePage');

class SwipePage {
    get swipeTab() { return $('~Swipe'); }
    get cardTitle() { return $('android=new UiSelector().textContains("FULLY OPEN SOURCE")'); }

    async goToSwipeTab() {
        await BasePage.click(this.swipeTab);
    }

    async swipeLeft() {
        const { width, height } = await driver.getWindowSize();
        await driver.touchPerform([
            { action: 'press', options: { x: width * 0.9, y: height / 2 } },
            { action: 'wait', options: { ms: 500 } },
            { action: 'moveTo', options: { x: width * 0.1, y: height / 2 } },
            { action: 'release' }
        ]);
    }

    async isCardDisplayed() {
        return await BasePage.isDisplayed(this.cardTitle);
    }
}

module.exports = new SwipePage();