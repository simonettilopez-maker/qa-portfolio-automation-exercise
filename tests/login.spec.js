const { test, expect } = require('@playwright/test');

test('CP-AUTO-01 - Validación de longitud y sanitización en campo Name (TC-005 / BUG-01)', async ({ page }) => {
  const nombreExtenso = 'A'.repeat(110); // 110 caracteres (100+ caracteres)
  const emailPrueba = `usuario.prueba.${Date.now()}@example.com`;

  // 1. Ir a la página principal de Automation Exercise
  await page.goto('https://automationexercise.com/');

  // 2. Ir a la sección Signup / Login
  await page.click('a[href="/login"]');

  // 3. Ingresar nombre de 110 caracteres y correo genérico en "New User Signup!"
  await page.fill('input[data-qa="signup-name"]', nombreExtenso);
  await page.fill('input[data-qa="signup-email"]', emailPrueba);

  // 4. Hacer clic en el botón Signup
  await page.click('button[data-qa="signup-button"]');

  // 5. ASERCIÓN (Evidencia de BUG-01): El sistema avanza a "Enter Account Information"
  // y mantiene la cadena extensa sin restricción de longitud máxima ni bloqueo
  const campoNameFormulario = page.locator('input[data-qa="name"]');
  await expect(campoNameFormulario).toBeVisible();
  await expect(campoNameFormulario).toHaveValue(nombreExtenso);

  await page.waitForTimeout(2000);
});