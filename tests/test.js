const { chromium } = require('playwright');  // Importing Playwright

(async () => {
  // Launch browser with slower actions
  const browser = await chromium.launch({
    headless: false,  
    slowMo: 3500 // Slow down actions by 3500ms
  });

  const page = await browser.newPage();

  // Navigate to the demo site
  await page.goto('https://www.saucedemo.com/');
  await page.waitForTimeout(3500);  

  // Log in with valid credentials
  await page.fill('#user-name', 'standard_user');
  await page.fill('#password', 'secret_sauce');
  await page.click('#login-button');
  await page.waitForTimeout(3500);  

  // Wait for the page to load and ensure login is successful
  await page.waitForSelector('.inventory_list');
  await page.waitForTimeout(3500);  

  // Add a product to the cart
  await page.click('.inventory_item:nth-child(1) .btn_inventory');
  await page.waitForTimeout(3500);  

  // Navigate to the cart
  await page.click('.shopping_cart_link');
  await page.waitForTimeout(3500);  
  // Verify the product name is in the cart
  const productName = await page.textContent('.inventory_item_name');
  console.log('Product in cart:', productName);  

  // Assert the product is in the cart
  if (productName === 'Sauce Labs Backpack') {
    console.log('Product added to the cart successfully!');
  } else {
    console.log('Product mismatch!');
  }

  // Log out
  await page.click('#react-burger-menu-btn');  
  await page.click('#logout_sidebar_link');  
  await page.waitForTimeout(3500);  

  await browser.close();
})();
