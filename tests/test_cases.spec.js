const { test, expect } = require('@playwright/test');
test.setTimeout(60000); // 60 seconds
test('TC_01 - Valid Login', async ({ page }) => {
  await page.goto('https://the-internet.herokuapp.com/login', {
  waitUntil: 'domcontentloaded'
});

  await page.fill('#username', 'tomsmith');
  await page.fill('#password', 'SuperSecretPassword!');
  await page.click('button[type="submit"]');

  await expect(page.locator('#flash')).toContainText('You logged into a secure area!');
});

test('TC_02 - Invalid Username', async ({ page }) => {
  await page.goto('https://the-internet.herokuapp.com/login', {
  waitUntil: 'domcontentloaded'
});

  await page.fill('#username', 'wronguser');
  await page.fill('#password', 'SuperSecretPassword!');
  await page.click('button[type="submit"]');

  await expect(page.locator('#flash')).toContainText('Your username is invalid!');
});

test('TC_03 - Invalid Password', async ({ page }) => {
  await page.goto('https://the-internet.herokuapp.com/login');

  await page.fill('#username', 'tomsmith');
  await page.fill('#password', 'wrongpassword');
  await page.click('button[type="submit"]');

  await expect(page.locator('#flash')).toContainText('Your password is invalid!');
});

test('TC_04 - Empty Login Fields', async ({ page }) => {
  await page.goto('https://the-internet.herokuapp.com/login');

  await page.click('button[type="submit"]');

  await expect(page.locator('#flash')).toContainText('Your username is invalid!');
});

test('Checkbox Selection', async ({ page }) => {
  await page.goto('https://the-internet.herokuapp.com/checkboxes');

  const checkbox = page.locator('input[type="checkbox"]').first();
  if (!(await checkbox.isChecked())) {
  await checkbox.click();
}

  await expect(checkbox).toBeChecked();
});

test('Unselect Checkbox', async ({ page }) => {
  await page.goto('https://the-internet.herokuapp.com/checkboxes');

  const checkbox = page.locator('input[type="checkbox"]').first();
  await checkbox.check();
  await checkbox.uncheck();

  await expect(checkbox).not.toBeChecked();
});

test('Dropdown Selection', async ({ page }) => {
  await page.goto('https://the-internet.herokuapp.com/dropdown');

  await page.selectOption('#dropdown', '1');

  await expect(page.locator('#dropdown')).toHaveValue('1');
});

test('File Upload', async ({ page }) => {
  await page.goto('https://the-internet.herokuapp.com/upload');

  await page.setInputFiles('#file-upload', 'testfile.txt');
  await page.click('#file-submit');

  await expect(page.locator('h3')).toHaveText('File Uploaded!');
});

test('Navigation Test', async ({ page }) => {
  await page.goto('https://the-internet.herokuapp.com');

  await page.click('text=Checkboxes');

  await expect(page).toHaveURL(/checkboxes/);
});

test('Alert Handling', async ({ page }) => {
  await page.goto('https://the-internet.herokuapp.com/javascript_alerts');

  page.on('dialog', async dialog => {
    await dialog.accept();
  });

  await page.click('text=Click for JS Alert');
});

test('Page Refresh', async ({ page }) => {
  await page.goto('https://the-internet.herokuapp.com');

  await page.reload();

  await expect(page).toHaveURL('https://the-internet.herokuapp.com/');
});

test('Broken Images Check', async ({ page }) => {
  await page.goto('https://the-internet.herokuapp.com/broken_images');

  const images = await page.locator('img').all();

  for (const img of images) {
    const src = await img.getAttribute('src');
    console.log(src);
  }
});

test('Invalid URL Access', async ({ page }) => {
  await page.goto('https://the-internet.herokuapp.com/invalidpage');

  await expect(page.locator('body')).toContainText('Not Found');
});

