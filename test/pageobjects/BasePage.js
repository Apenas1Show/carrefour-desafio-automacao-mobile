class BasePage {
    
    async waitForElement(element) {
        await element.waitForDisplayed({ timeout: 10000 });
    }

    async click(element) {
        await this.waitForElement(element);
        await element.click();
    }

    async setValue(element, value) {
        await this.waitForElement(element);
        await element.setValue(value);
    }

    async getText(element) {
        await this.waitForElement(element);
        return await element.getText();
    }

    async isDisplayed(element) {
        try {
            return await element.isDisplayed();
        } catch (error) {
            return false;
        }
    }

    async scrollToElement(element) {
        await element.scrollIntoView();
    }

    async waitAndClick(selector) {
        const element = await $(selector);
        await this.click(element);
    }

    async takeScreenshot(name) {
        await driver.saveScreenshot(`./screenshots/${name}.png`);
    }
}

module.exports = new BasePage();