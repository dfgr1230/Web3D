import { test, expect } from "@playwright/test";
import { TID } from "../../src/test-ids";

test.describe("Debug Tests", () => {
  test("debería verificar elementos en la página de crear", async ({
    page,
  }) => {
    await page.goto("/create");

    // Verificar que la página se carga
    await expect(page).toHaveTitle(/Crear Experiencia/);

    // Verificar que el contenido básico está presente
    await expect(
      page.locator("text=Crea tu experiencia inmersiva")
    ).toBeVisible();

    // Verificar que el contenedor raíz está presente
    await expect(page.locator('[data-test="editor-root"]')).toBeVisible();

    // Verificar que los tipos de proyecto están presentes
    await expect(page.locator('h3:has-text("Vista 360°")')).toBeVisible();
    await expect(page.locator('h3:has-text("Modelo 3D")')).toBeVisible();
    await expect(page.locator('h3:has-text("Escenario")')).toBeVisible();

    // Verificar que la zona de upload está presente
    await expect(
      page.locator("text=Arrastra y suelta tu archivo")
    ).toBeVisible();

    // Verificar test IDs específicos
    console.log("Verificando test IDs...");

    // Verificar que los test IDs están presentes en el DOM
    const uploadZone = page.locator(`[data-test="${TID.UPLOAD_ZONE}"]`);
    const select360 = page.locator(`[data-test="${TID.SELECT_360}"]`);
    const select3D = page.locator(`[data-test="${TID.SELECT_3D}"]`);

    console.log("Upload zone presente:", await uploadZone.count());
    console.log("Select 360 presente:", await select360.count());
    console.log("Select 3D presente:", await select3D.count());

    // Verificar si el upload zone está visible
    if ((await uploadZone.count()) > 0) {
      console.log("Upload zone visible:", await uploadZone.isVisible());
      console.log("Upload zone text:", await uploadZone.textContent());
    }

    // Tomar screenshot para debug
    await page.screenshot({ path: "debug-screenshot.png" });

    // Verificar el HTML del upload zone
    const uploadZoneHTML = await page
      .locator(`[data-test="${TID.UPLOAD_ZONE}"]`)
      .innerHTML();
    console.log("Upload zone HTML:", uploadZoneHTML);
  });
});
