import { test, expect } from "@playwright/test";

test.describe("Smoke Tests", () => {
  test("debería cargar la página principal", async ({ page }) => {
    await page.goto("/");
    await expect(page).toHaveTitle(/Plataforma 3D Inmersiva/);
  });

  test("debería cargar la página de crear", async ({ page }) => {
    await page.goto("/create");
    await expect(page).toHaveTitle(/Crear Experiencia/);

    // Verificar que el contenido básico está presente
    await expect(
      page.locator("text=Crea tu experiencia inmersiva")
    ).toBeVisible();
  });
});
