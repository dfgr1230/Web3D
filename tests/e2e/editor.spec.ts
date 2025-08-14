import { test, expect } from "@playwright/test";
import { TID } from "../../src/test-ids";

test.describe("Editor de Experiencias Inmersivas", () => {
  test.beforeEach(async ({ page }) => {
    // Navegar a la página del editor
    await page.goto("/create");

    // Esperar a que la página cargue completamente
    await page.waitForLoadState("networkidle");
  });

  test("@smoke debería cargar la página del editor correctamente", async ({
    page,
  }) => {
    // Verificar que la página se carga
    await expect(page).toHaveTitle(/Crear/);

    // Esperar específicamente al UploadZone
    await page.waitForSelector(`[data-test="${TID.UPLOAD_ZONE}"]`, {
      timeout: 10000,
    });

    // Verificar que los componentes principales están presentes
    await expect(
      page.locator(`[data-test="${TID.UPLOAD_ZONE}"]`)
    ).toBeVisible();
    await expect(
      page.locator("text=Crea tu experiencia inmersiva")
    ).toBeVisible();

    // Verificar que los tipos de proyecto están disponibles
    await expect(page.locator(`[data-test="${TID.SELECT_360}"]`)).toBeVisible();
    await expect(page.locator(`[data-test="${TID.SELECT_3D}"]`)).toBeVisible();
    await expect(
      page.locator(`[data-test="${TID.SELECT_SCENARIO}"]`)
    ).toBeVisible();
  });

  test("@smoke debería permitir seleccionar tipo de proyecto", async ({
    page,
  }) => {
    // Esperar a que el elemento esté listo
    await page.waitForSelector(`[data-test="${TID.SELECT_360}"]`, {
      timeout: 10000,
    });

    // Seleccionar tipo 360° usando test ID
    const vista360Card = page.locator(`[data-test="${TID.SELECT_360}"]`);
    await expect(vista360Card).toBeVisible();
    await expect(vista360Card).toBeEnabled();
    await vista360Card.click();

    // Verificar que la card está seleccionada
    await expect(vista360Card).toHaveClass(/ring-2/);

    // Verificar que el texto de ayuda cambia
    await expect(
      page.locator(`[data-test="${TID.FORMATS_360}"]`)
    ).toBeVisible();
  });

  test("@smoke debería mostrar zona de upload funcional", async ({ page }) => {
    // Esperar a que el elemento esté listo
    await page.waitForSelector(`[data-test="${TID.SELECT_360}"]`, {
      timeout: 10000,
    });

    // Seleccionar tipo 360°
    const vista360Card = page.locator(`[data-test="${TID.SELECT_360}"]`);
    await expect(vista360Card).toBeVisible();
    await vista360Card.click();

    // Verificar que la zona de upload está presente
    const uploadZone = page.locator(`[data-test="${TID.UPLOAD_ZONE}"]`);
    await expect(uploadZone).toBeVisible();
    await expect(uploadZone).toContainText("Arrastra y suelta tu archivo");
  });

  test("debería permitir subir imagen 360°", async ({ page }) => {
    // Esperar a que el elemento esté listo
    await page.waitForSelector(`[data-test="${TID.SELECT_360}"]`, {
      timeout: 10000,
    });

    // Seleccionar tipo 360°
    const vista360Card = page.locator(`[data-test="${TID.SELECT_360}"]`);
    await expect(vista360Card).toBeVisible();
    await vista360Card.click();

    // Crear un archivo de prueba (imagen simulada)
    const testImage = Buffer.from("fake-image-data");

    // Simular upload de archivo
    await page.setInputFiles('input[type="file"]', {
      name: "test-360.jpg",
      mimeType: "image/jpeg",
      buffer: testImage,
    });

    // Verificar que el archivo se procesa
    await expect(
      page.locator(`[data-test="${TID.FILE_UPLOADED}"]`)
    ).toBeVisible();
    await expect(page.locator("text=test-360.jpg")).toBeVisible();

    // Verificar que aparece el botón de crear proyecto
    await expect(
      page.locator(`[data-test="${TID.CREATE_PROJECT}"]`)
    ).toBeVisible();
  });

  test("@smoke debería crear proyecto 360° y mostrar viewer", async ({
    page,
  }) => {
    // Esperar a que el elemento esté listo
    await page.waitForSelector(`[data-test="${TID.SELECT_360}"]`, {
      timeout: 10000,
    });

    // Seleccionar tipo 360°
    const vista360Card = page.locator(`[data-test="${TID.SELECT_360}"]`);
    await expect(vista360Card).toBeVisible();
    await vista360Card.click();

    // Crear archivo de prueba
    const testImage = Buffer.from("fake-image-data");
    await page.setInputFiles('input[type="file"]', {
      name: "test-360.jpg",
      mimeType: "image/jpeg",
      buffer: testImage,
    });

    // Crear proyecto
    const createButton = page.locator(`[data-test="${TID.CREATE_PROJECT}"]`);
    await expect(createButton).toBeVisible();
    await createButton.click();

    // Esperar a que se procese
    await expect(page.locator(`[data-test="${TID.PROCESSING}"]`)).toBeVisible();

    // Esperar a que aparezca el editor (puede tomar tiempo)
    await page.waitForSelector(`[data-test="${TID.EDITOR_TOOLBAR}"]`, {
      timeout: 15000,
    });

    // Verificar que aparece el editor
    await expect(
      page.locator(`[data-test="${TID.EDITOR_TOOLBAR}"]`)
    ).toBeVisible();
    await expect(page.locator(`[data-test="${TID.VIEWER_360}"]`)).toBeVisible();
    await expect(
      page.locator(`[data-test="${TID.PROPERTIES_PANEL}"]`)
    ).toBeVisible();
    await expect(
      page.locator(`[data-test="${TID.HOTSPOTS_PANEL}"]`)
    ).toBeVisible();
  });

  test("debería permitir seleccionar tipo 3D", async ({ page }) => {
    // Esperar a que el elemento esté listo
    await page.waitForSelector(`[data-test="${TID.SELECT_3D}"]`, {
      timeout: 10000,
    });

    // Seleccionar tipo 3D usando test ID
    const modelo3DCard = page.locator(`[data-test="${TID.SELECT_3D}"]`);
    await expect(modelo3DCard).toBeVisible();
    await expect(modelo3DCard).toBeEnabled();
    await modelo3DCard.click();

    // Verificar que la card está seleccionada
    await expect(modelo3DCard).toHaveClass(/ring-2/);

    // Verificar que el texto de ayuda cambia
    await expect(page.locator(`[data-test="${TID.FORMATS_3D}"]`)).toBeVisible();
  });

  test("debería permitir subir modelo 3D", async ({ page }) => {
    // Esperar a que el elemento esté listo
    await page.waitForSelector(`[data-test="${TID.SELECT_3D}"]`, {
      timeout: 10000,
    });

    // Seleccionar tipo 3D
    const modelo3DCard = page.locator(`[data-test="${TID.SELECT_3D}"]`);
    await expect(modelo3DCard).toBeVisible();
    await modelo3DCard.click();

    // Crear archivo de prueba (modelo 3D simulado)
    const testModel = Buffer.from("fake-3d-model-data");

    // Simular upload de archivo
    await page.setInputFiles('input[type="file"]', {
      name: "test-model.glb",
      mimeType: "model/gltf-binary",
      buffer: testModel,
    });

    // Verificar que el archivo se procesa
    await expect(
      page.locator(`[data-test="${TID.FILE_UPLOADED}"]`)
    ).toBeVisible();
    await expect(page.locator("text=test-model.glb")).toBeVisible();
  });

  test("@smoke debería crear proyecto 3D y mostrar viewer", async ({
    page,
  }) => {
    // Esperar a que el elemento esté listo
    await page.waitForSelector(`[data-test="${TID.SELECT_3D}"]`, {
      timeout: 10000,
    });

    // Seleccionar tipo 3D
    const modelo3DCard = page.locator(`[data-test="${TID.SELECT_3D}"]`);
    await expect(modelo3DCard).toBeVisible();
    await modelo3DCard.click();

    // Crear archivo de prueba
    const testModel = Buffer.from("fake-3d-model-data");
    await page.setInputFiles('input[type="file"]', {
      name: "test-model.glb",
      mimeType: "model/gltf-binary",
      buffer: testModel,
    });

    // Crear proyecto
    const createButton = page.locator(`[data-test="${TID.CREATE_PROJECT}"]`);
    await expect(createButton).toBeVisible();
    await createButton.click();

    // Esperar a que se procese
    await expect(page.locator(`[data-test="${TID.PROCESSING}"]`)).toBeVisible();

    // Esperar a que aparezca el editor
    await page.waitForSelector(`[data-test="${TID.EDITOR_TOOLBAR}"]`, {
      timeout: 15000,
    });

    // Verificar que aparece el editor con viewer 3D
    await expect(
      page.locator(`[data-test="${TID.EDITOR_TOOLBAR}"]`)
    ).toBeVisible();
    await expect(page.locator(`[data-test="${TID.VIEWER_3D}"]`)).toBeVisible();
    await expect(
      page.locator(`[data-test="${TID.PROPERTIES_PANEL}"]`)
    ).toBeVisible();
    await expect(
      page.locator(`[data-test="${TID.HOTSPOTS_PANEL}"]`)
    ).toBeVisible();
  });

  test("@smoke debería mostrar controles del viewer", async ({ page }) => {
    // Crear un proyecto 360° primero
    await page.waitForSelector(`[data-test="${TID.SELECT_360}"]`, {
      timeout: 10000,
    });
    const vista360Card = page.locator(`[data-test="${TID.SELECT_360}"]`);
    await expect(vista360Card).toBeVisible();
    await vista360Card.click();
    const testImage = Buffer.from("fake-image-data");
    await page.setInputFiles('input[type="file"]', {
      name: "test-360.jpg",
      mimeType: "image/jpeg",
      buffer: testImage,
    });
    const createButton = page.locator(`[data-test="${TID.CREATE_PROJECT}"]`);
    await expect(createButton).toBeVisible();
    await createButton.click();

    // Esperar a que aparezca el editor
    await page.waitForSelector(`[data-test="${TID.EDITOR_TOOLBAR}"]`, {
      timeout: 15000,
    });

    // Verificar controles del viewer
    await expect(page.locator(`[data-test="${TID.ZOOM_IN}"]`)).toBeVisible();
    await expect(page.locator(`[data-test="${TID.ZOOM_OUT}"]`)).toBeVisible();
    await expect(page.locator(`[data-test="${TID.RESET_VIEW}"]`)).toBeVisible();
    await expect(page.locator(`[data-test="${TID.FULLSCREEN}"]`)).toBeVisible();
  });

  test("debería mostrar información del proyecto", async ({ page }) => {
    // Crear un proyecto
    await page.waitForSelector(`[data-test="${TID.SELECT_360}"]`, {
      timeout: 10000,
    });
    const vista360Card = page.locator(`[data-test="${TID.SELECT_360}"]`);
    await expect(vista360Card).toBeVisible();
    await vista360Card.click();
    const testImage = Buffer.from("fake-image-data");
    await page.setInputFiles('input[type="file"]', {
      name: "test-360.jpg",
      mimeType: "image/jpeg",
      buffer: testImage,
    });
    const createButton = page.locator(`[data-test="${TID.CREATE_PROJECT}"]`);
    await expect(createButton).toBeVisible();
    await createButton.click();

    // Esperar a que aparezca el editor
    await page.waitForSelector(`[data-test="${TID.EDITOR_TOOLBAR}"]`, {
      timeout: 15000,
    });

    // Verificar información del proyecto
    await expect(page.locator("text=Zoom:")).toBeVisible();
    await expect(page.locator("text=Rotación:")).toBeVisible();
    await expect(page.locator("text=Hotspots:")).toBeVisible();
  });

  test("debería manejar errores de upload", async ({ page }) => {
    // Esperar a que el elemento esté listo
    await page.waitForSelector(`[data-test="${TID.SELECT_360}"]`, {
      timeout: 10000,
    });

    // Seleccionar tipo 360°
    const vista360Card = page.locator(`[data-test="${TID.SELECT_360}"]`);
    await expect(vista360Card).toBeVisible();
    await vista360Card.click();

    // Intentar subir archivo inválido
    const invalidFile = Buffer.from("invalid-data");
    await page.setInputFiles('input[type="file"]', {
      name: "invalid.txt",
      mimeType: "text/plain",
      buffer: invalidFile,
    });

    // Verificar que se muestra error
    await expect(
      page.locator(`[data-test="${TID.ERROR_MESSAGE}"]`)
    ).toBeVisible();
  });

  test("debería permitir navegación entre tipos de proyecto", async ({
    page,
  }) => {
    // Seleccionar 360°
    await page.waitForSelector(`[data-test="${TID.SELECT_360}"]`, {
      timeout: 10000,
    });
    const vista360Card = page.locator(`[data-test="${TID.SELECT_360}"]`);
    await expect(vista360Card).toBeVisible();
    await vista360Card.click();
    await expect(
      page.locator(`[data-test="${TID.FORMATS_360}"]`)
    ).toBeVisible();

    // Cambiar a 3D
    await page.waitForSelector(`[data-test="${TID.SELECT_3D}"]`, {
      timeout: 10000,
    });
    const modelo3DCard = page.locator(`[data-test="${TID.SELECT_3D}"]`);
    await expect(modelo3DCard).toBeVisible();
    await modelo3DCard.click();
    await expect(page.locator(`[data-test="${TID.FORMATS_3D}"]`)).toBeVisible();

    // Cambiar a Escenario
    await page.waitForSelector(`[data-test="${TID.SELECT_SCENARIO}"]`, {
      timeout: 10000,
    });
    const escenarioCard = page.locator(`[data-test="${TID.SELECT_SCENARIO}"]`);
    await expect(escenarioCard).toBeVisible();
    await escenarioCard.click();
    await expect(
      page.locator(`[data-test="${TID.FORMATS_SCENARIO}"]`)
    ).toBeVisible();
  });
});

test.describe("Funcionalidades del Editor", () => {
  test.beforeEach(async ({ page }) => {
    // Crear un proyecto para probar funcionalidades
    await page.goto("/create");
    await page.waitForLoadState("networkidle");

    // Crear proyecto 360°
    await page.waitForSelector(`[data-test="${TID.SELECT_360}"]`, {
      timeout: 10000,
    });
    const vista360Card = page.locator(`[data-test="${TID.SELECT_360}"]`);
    await expect(vista360Card).toBeVisible();
    await vista360Card.click();
    const testImage = Buffer.from("fake-image-data");
    await page.setInputFiles('input[type="file"]', {
      name: "test-360.jpg",
      mimeType: "image/jpeg",
      buffer: testImage,
    });
    const createButton = page.locator(`[data-test="${TID.CREATE_PROJECT}"]`);
    await expect(createButton).toBeVisible();
    await createButton.click();

    // Esperar a que el editor cargue
    await page.waitForSelector(`[data-test="${TID.EDITOR_TOOLBAR}"]`, {
      timeout: 15000,
    });
  });

  test("debería mostrar panel de hotspots", async ({ page }) => {
    await expect(
      page.locator(`[data-test="${TID.HOTSPOTS_PANEL}"]`)
    ).toBeVisible();
    await expect(page.locator('h2:has-text("Hotspots")')).toBeVisible();
    await expect(
      page.locator(`[data-test="${TID.CREATE_HOTSPOT}"]`)
    ).toBeVisible();
  });

  test("debería mostrar panel de propiedades", async ({ page }) => {
    await expect(
      page.locator(`[data-test="${TID.PROPERTIES_PANEL}"]`)
    ).toBeVisible();
    await expect(page.locator("text=Propiedades")).toBeVisible();
    await expect(
      page.locator(`[data-test="${TID.PROJECT_TAB}"]`)
    ).toBeVisible();
  });

  test("debería permitir crear hotspot", async ({ page }) => {
    // Hacer clic en crear hotspot
    const createButton = page.locator(`[data-test="${TID.CREATE_HOTSPOT}"]`);
    await expect(createButton).toBeVisible();
    await createButton.click();

    // Verificar que aparece el formulario
    await expect(page.locator("text=Crear Hotspot")).toBeVisible();
    await expect(
      page.locator('input[placeholder="Título del hotspot"]')
    ).toBeVisible();

    // Llenar formulario
    await page.fill('input[placeholder="Título del hotspot"]', "Test Hotspot");
    await page.fill(
      'input[placeholder="Descripción del hotspot"]',
      "Descripción de prueba"
    );

    // Guardar hotspot
    await page.click(`[data-test="${TID.SAVE_HOTSPOT}"]`);

    // Verificar que el formulario se cierra y vuelve a la lista
    await expect(page.locator("text=Crear Hotspot")).not.toBeVisible();
    await expect(page.locator("text=No hay hotspots creados")).toBeVisible();
  });

  test("debería permitir editar propiedades del proyecto", async ({ page }) => {
    // Ir a la pestaña de proyecto
    const projectTab = page.locator(`[data-test="${TID.PROJECT_TAB}"]`);
    await expect(projectTab).toBeVisible();
    await projectTab.click();

    // Verificar que los campos están presentes
    await expect(
      page.locator(`[data-test="${TID.PROJECT_TITLE}"]`)
    ).toBeVisible();
    await expect(
      page.locator('textarea[placeholder="Descripción del proyecto"]')
    ).toBeVisible();

    // Hacer clic en el botón Editar para habilitar la edición
    const editButton = page.locator(
      `[data-test="${TID.PROPERTIES_PANEL}"] button:has-text("Editar")`
    );
    await expect(editButton).toBeVisible();
    await editButton.click();

    // Editar título
    await page.fill(`[data-test="${TID.PROJECT_TITLE}"]`, "Proyecto Editado");

    // Verificar que aparece el indicador de cambios
    await expect(page.locator("text=Cambios sin guardar")).toBeVisible();
  });

  test("debería permitir zoom en el viewer", async ({ page }) => {
    // Hacer zoom in
    const zoomInButton = page.locator(`[data-test="${TID.ZOOM_IN}"]`);
    await expect(zoomInButton).toBeVisible();
    await zoomInButton.click();

    // Verificar que el zoom cambia
    await expect(page.locator("text=Zoom: 1.10x")).toBeVisible();

    // Hacer zoom out
    const zoomOutButton = page.locator(`[data-test="${TID.ZOOM_OUT}"]`);
    await expect(zoomOutButton).toBeVisible();
    await zoomOutButton.click();

    // Verificar que vuelve al zoom original
    await expect(page.locator("text=Zoom: 1.00x")).toBeVisible();
  });

  test("debería permitir reset del viewer", async ({ page }) => {
    // Hacer zoom in
    const zoomInButton = page.locator(`[data-test="${TID.ZOOM_IN}"]`);
    await expect(zoomInButton).toBeVisible();
    await zoomInButton.click();
    await zoomInButton.click();

    // Reset
    const resetButton = page.locator(`[data-test="${TID.RESET_VIEW}"]`);
    await expect(resetButton).toBeVisible();
    await resetButton.click();

    // Verificar que vuelve al estado inicial
    await expect(page.locator("text=Zoom: 1.00x")).toBeVisible();
    await expect(page.locator("text=Rotación: 0.0°, 0.0°")).toBeVisible();
  });
});
