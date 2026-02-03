const BasePage = require('./BasePage');

class FormsPage {
    get formsTab() { return $('~Forms'); }
    get inputField() { return $('~text-input'); }
    get switchButton() { return $('~switch'); }
    get dropdownButton() { return $('~Dropdown'); }
    get activeButton() { return $('~button-Active'); }

    async goToFormsTab() {
        await BasePage.click(this.formsTab);
    }

    async fillInputField(text) {
        await BasePage.setValue(this.inputField, text);
    }

    async toggleSwitch() {
        await BasePage.click(this.switchButton);
    }

    async clickActiveButton() {
        await BasePage.click(this.activeButton);
    }

    async getInputValue() {
        return await this.inputField.getText();
    }
}

module.exports = new FormsPage();