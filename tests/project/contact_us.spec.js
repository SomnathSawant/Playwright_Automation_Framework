
const { test, expect } = require('../../fixtures/testFixtures');
const contactData = require('../../test-data/contactData.json');

test.describe('Contact Us Module - POM with Fixtures', () => {

    test.beforeEach(async ({ homePage }) => {

        await homePage.navigateToHomePage();

    });

    // TC_01: Verify Contact Us page navigation
    test('Verify Contact Us page navigation', async ({ page, homePage }) => {

        await homePage.clickContactUs();

        await expect(page).toHaveURL(/contact_us/);

        await expect(
            page.getByRole('heading', { name: 'Get In Touch' })
        ).toBeVisible();

    });

    // TC_02: Verify Contact Us form fields
    test('Verify Contact Us form fields', async ({ contactUsPage }) => {

        await contactUsPage.navigateToContactUs();

        await expect(contactUsPage.nameInput).toBeVisible();
        await expect(contactUsPage.emailInput).toBeVisible();
        await expect(contactUsPage.subjectInput).toBeVisible();
        await expect(contactUsPage.messageInput).toBeVisible();
        await expect(contactUsPage.uploadFile).toBeVisible();
        await expect(contactUsPage.submitButton).toBeVisible();

    });

    // TC_03: Submit Contact Us form with valid details
    test('Submit Contact Us form with valid details', async ({ contactUsPage }) => {

        await contactUsPage.navigateToContactUs();

        await contactUsPage.fillContactForm(
            contactData.validContact.name,
            contactData.validContact.email,
            contactData.validContact.subject,
            contactData.validContact.message
        );

        await contactUsPage.submitForm();

        await expect(contactUsPage.successMessage)
            .toContainText('Success!');

    });

    // TC_04: Verify successful form submission message
    test('Verify successful form submission message', async ({ contactUsPage }) => {

        await contactUsPage.navigateToContactUs();

        await contactUsPage.fillContactForm(
            contactData.pomContact.name,
            contactData.pomContact.email,
            contactData.pomContact.subject,
            contactData.pomContact.message
        );

        await contactUsPage.submitForm();

        await contactUsPage.verifySuccessMessage();

        await expect(contactUsPage.successMessage)
            .toContainText(
                'Success! Your details have been submitted successfully.'
            );

    });

    // TC_05: Verify Home button navigation after submission
    test('Verify Home button navigation after form submission', async ({ page, homePage, contactUsPage }) => {

        await contactUsPage.navigateToContactUs();

        await contactUsPage.fillContactForm(
            contactData.homeNavigation.name,
            contactData.homeNavigation.email,
            contactData.homeNavigation.subject,
            contactData.homeNavigation.message
        );

        await contactUsPage.submitForm();

        await contactUsPage.verifySuccessMessage();

        await contactUsPage.navigateToHome();

        await expect(page).toHaveURL('https://automationexercise.com/');

        await expect(homePage.logo).toBeVisible();

    });

});
