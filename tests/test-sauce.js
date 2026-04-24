const { Builder, By, until } = require('selenium-webdriver');
const assert = require('assert');
const chrome = require('selenium-webdriver/chrome');

describe('Tes SauceDemo', function () {
    let driver;

    beforeEach(async function () {
        let options = new chrome.Options();
        options.addArguments('--incognito');

        driver = await new Builder().forBrowser('chrome').setChromeOptions(options).build();

        await driver.get('https://www.saucedemo.com/');
    });

    afterEach(async function () {
        await driver.quit();
    });

    // Tes Login
    it('Tes Login', async function () {
        
        let inputUsername = await driver.findElement(By.css('[data-test="username"]')) 
        let inputPassword = await driver.findElement(By.xpath('//*[@data-test="password"]')) 
        let buttonLogin = await driver.findElement(By.className('submit-button btn_action'))

        await inputUsername.sendKeys('standard_user');
        await inputPassword.sendKeys('secret_sauce');
        await buttonLogin.click();


        let buttonCart = await driver.wait(
            until.elementLocated(By.xpath('//*[@id="shopping_cart_container"]/a')),
            10000
        );

        await driver.wait(until.elementIsVisible(buttonCart), 5000, 'Shopping cart harus tampil');

        let textAppLogo = await driver.findElement(By.className('app_logo'));
        let logoText = await textAppLogo.getText();

        assert.strictEqual(logoText, 'Swag Labs');
    });

    // Sort price from high to low
    it('Tes Sort item price (high to low)', async function () {

        await driver.findElement(By.css('[data-test="username"]')).sendKeys('standard_user');
        await driver.findElement(By.xpath('//*[@data-test="password"]')).sendKeys('secret_sauce');
        await driver.findElement(By.className('submit-button btn_action')).click();


        let dropdownSort  = await driver.findElement(By.xpath('//*[@id="header_container"]/div[2]/div/span/select'))
        await dropdownSort.click()

        let option = await driver.findElement(By.xpath('//*[@id="header_container"]/div[2]/div/span/select/option[4]'))
        await option.click()

        await driver.wait(until.elementLocated(By.className('inventory_item_price')), 10000);

        let prices = await driver.findElements(By.className('inventory_item_price'));

        let firstPrice = parseFloat((await prices[0].getText()).replace('$', ''));
        let secondPrice = parseFloat((await prices[1].getText()).replace('$', ''));

        assert.ok(firstPrice >= secondPrice, 'Item pertama tidak lebih mahal dibanding item kedua');


    });
});