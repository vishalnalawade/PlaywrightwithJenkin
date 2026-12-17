
import { test, expect } from '@playwright/test';

// test('has title', async ({ page }) => {
//   await page.goto('https://www.w3schools.com/playwright/practice/shop.html');
//   const productList = page.locator('.product');
//   const products = await productList.allTextContents();
//    console.log(products);


// })

test.skip('has title', async ({ page }) => {
  await page.goto('https://www.w3schools.com/playwright/practice/shop.html');
  const productList = page.getByRole('button', { name: 'Add to Cart' }).nth(3);
  const textadded = page.locator('.cart').textContent();
  //expect(textadded).toContain('$');
})

test('has text2', async ({ page }) => {
  await page.goto('https://www.w3schools.com/playwright/practice/shop.html');
  const gettext = await page.getByText('Shop').nth(1).textContent();
  console.log(gettext);
  expect(gettext).toContain('Shop');

  //expect(textadded).toContain('$');Shop | Playwright Practice
})

  test ('Verify pgtitle', async ({ page }) => {
  await page.goto('https://www.w3schools.com/playwright/practice/shop.html');
  
  //const gettext = await page.getByTitle('Shop | Playwright Practice').textContent().wait(2000);
 // console.log(gettext);
  //expect(gettext).toContain('Shop | Playwright Practice');
  await expect(page).toHaveTitle('Shop | Playwright Practice');
  await page.getByRole('link', { name: 'Form' }).click();
  
  await expect(page).toHaveURL('https://www.w3schools.com/playwright/practice/form.html');


  })


