import { expect, test } from "@playwright/test";

/** Landing de Kanomics (fase 4b): se entiende, su acción funciona y nada depende de la animación. */

test("la landing dice qué es y lleva a entrar", async ({ page }) => {
  await page.goto("/");
  await expect(page.getByRole("heading", { level: 1, name: "Tu dinero en claro" })).toBeVisible({
    timeout: 30_000,
  });
  await expect(page.getByRole("heading", { name: "Todo tu dinero, en un solo panel." })).toBeAttached();
  await page.getByRole("banner").getByRole("link", { name: "Entrar" }).click();
  await expect(page).toHaveURL(/\/ingresar$/);
});

test("la versión en inglés existe y enlaza de vuelta al español", async ({ page }) => {
  await page.goto("/en");
  await expect(page.getByRole("heading", { level: 1, name: "Your money made clear" })).toBeVisible({
    timeout: 30_000,
  });
  await expect(page.locator("[lang='en']").first()).toBeAttached();
  await page.getByRole("banner").getByRole("link", { name: "Español" }).click();
  await expect(page).toHaveURL(/\/$/);
});

test("con 'reducir movimiento' todo el contenido se ve quieto", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");
  for (const titulo of ["Todo tu dinero, en un solo panel.", "Tus números son tuyos."]) {
    const encabezado = page.getByRole("heading", { name: titulo });
    await encabezado.scrollIntoViewIfNeeded();
    await expect(encabezado).toBeVisible({ timeout: 30_000 });
  }
});

test("los paneles dicen que sus datos son de ejemplo", async ({ page }) => {
  await page.goto("/");
  await expect(page.getByText("Datos de ejemplo").first()).toBeAttached({ timeout: 30_000 });
});

test("el simulador recalcula el ahorro con la fórmula de la app", async ({ page }) => {
  await page.goto("/");
  // Espera a que React hidrate: un cambio antes de eso se pierde.
  await page.waitForLoadState("networkidle");
  const deslizador = page.getByLabel(/Si recortas Comida fuera un/);
  await deslizador.scrollIntoViewIfNeeded();
  await deslizador.fill("30");
  // $286,50 en comida fuera × 30 % = $85,95 al mes.
  await expect(page.getByText("$85,95")).toBeVisible({ timeout: 10_000 });
});

test("con 'reducir movimiento' el simulador también recalcula", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");
  // Espera a que React hidrate: un cambio antes de eso se pierde.
  await page.waitForLoadState("networkidle");
  const deslizador = page.getByLabel(/Si recortas Comida fuera un/);
  await deslizador.scrollIntoViewIfNeeded();
  await deslizador.fill("30");
  await expect(page.getByText("$85,95")).toBeVisible({ timeout: 10_000 });
});

test("el primer Tab ofrece saltar al contenido", async ({ page }) => {
  await page.goto("/");
  await page.waitForLoadState("networkidle");
  await page.keyboard.press("Tab");
  await expect(page.getByRole("link", { name: "Saltar al contenido" })).toBeFocused();
});

test("con sesión, / y /en llevan directo al panel", async ({ page }) => {
  await page.goto("/ingresar");
  await page.getByRole("button", { name: "Entrar como desarrollador" }).click();
  await expect(page).toHaveURL(/\/panel$/, { timeout: 30_000 });
  await page.goto("/");
  await expect(page).toHaveURL(/\/panel$/);
  await page.goto("/en");
  await expect(page).toHaveURL(/\/panel$/);
});
