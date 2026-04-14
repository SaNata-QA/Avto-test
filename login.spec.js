const { test, expect } = require('@playwright/test');

test('Я учусь: открываю сайт и нажимаю кнопку Войти', async ({ page }) => {
    
    // 1. Открыть сайт (как будто вбиваю адрес в строке браузера)
    await page.goto('http://automationpractice.pl/');
    
    // 2. Найти кнопку "Sign in" и кликнуть по ней
    await page.locator('a.login').click();
    
    // 3. Проверить, что появилось поле для ввода email (значит страница загрузилась)
    await expect(page.locator('#email')).toBeVisible();
    
    // 4. Написать в консоль, что всё хорошо (это для нас)
    console.log('✅ Тест прошёл! Страница логина открылась.');
});