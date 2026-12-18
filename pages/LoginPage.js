
class LoginPage {
    constructor(page) {
        this.page = page;

        // Login form
        this.loginEmail = page.locator('[data-qa="login-email"]');
        this.loginPassword = page.locator('[data-qa="login-password"]');
        this.loginButton = page.locator('[data-qa="login-button"]');

        // Signup form
        this.signupName = page.locator('[data-qa="signup-name"]');
        this.signupEmail = page.locator('[data-qa="signup-email"]');
        this.signupButton = page.locator('[data-qa="signup-button"]');

        // Login status and logout
        this.loggedInUser = page.locator('a:has-text("Logged in as")');
        this.logoutLink = page.getByRole('link', { name: 'Logout' });

        // Error message
        this.loginError = page.locator('.login-form p');
    }

    async navigateToLogin() {
        await this.page.goto('https://automationexercise.com/login', {
            waitUntil: 'domcontentloaded',
            timeout: 60000
        });
    }

    async login(email, password) {
        await this.loginEmail.fill(email);
        await this.loginPassword.fill(password);
        await this.loginButton.click();
    }

    async signup(name, email) {
        await this.signupName.fill(name);
        await this.signupEmail.fill(email);
        await this.signupButton.click();
    }

    async logout() {
        await this.logoutLink.click();
    }

    async verifyLoggedInUser() {
        await this.loggedInUser.waitFor({
            state: 'visible',
            timeout: 15000
        });
    }
}

module.exports = LoginPage;
