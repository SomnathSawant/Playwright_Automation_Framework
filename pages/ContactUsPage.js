
class ContactUsPage {
    constructor(page) {
        this.page = page;

        this.nameInput = page.locator('[data-qa="name"]');
        this.emailInput = page.locator('[data-qa="email"]');
        this.subjectInput = page.locator('[data-qa="subject"]');
        this.messageInput = page.locator('[data-qa="message"]');
        this.uploadFile = page.locator('[name="upload_file"]');
        this.submitButton = page.locator('[data-qa="submit-button"]');

        this.successMessage = page.locator('.status.alert-success');
        this.homeButton = page.locator('a.btn.btn-success');
    }

    async navigateToContactUs() {
        await this.page.goto('https://automationexercise.com/contact_us', {
            waitUntil: 'domcontentloaded',
            timeout: 60000
        });

        await this.nameInput.waitFor({
            state: 'visible',
            timeout: 20000
        });
    }

    async fillContactForm(name, email, subject, message) {
        await this.nameInput.fill(name);
        await this.emailInput.fill(email);
        await this.subjectInput.fill(subject);
        await this.messageInput.fill(message);
    }

    async submitForm() {
        this.page.once('dialog', async dialog => {
            await dialog.accept();
        });

        await this.submitButton.click();
    }

    async verifySuccessMessage() {
        await this.successMessage.waitFor({
            state: 'visible',
            timeout: 15000
        });
    }

    async navigateToHome() {
        await this.homeButton.click();
    }
}

module.exports = ContactUsPage;
