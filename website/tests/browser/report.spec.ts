import { expect, test } from "@playwright/test";

const chapters = [
  "introduction", "state-of-the-art", "technology", "architecture", "implementation", "experiments", "results",
  "evidence", "demonstration", "evaluation", "conclusion", "references", "presentation",
];

test("every primary route and experiment detail is available in the static export", async ({ page }) => {
  const errors: string[] = [];
  page.on("pageerror", (error) => errors.push(error.message));
  for (const slug of ["", ...chapters]) {
    const path = slug ? "/" + slug + "/" : "/";
    expect((await page.goto(path))?.ok()).toBe(true);
    await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
  }
  await page.goto("/experiments/");
  const links = await page.locator(".experiment h2 a").evaluateAll((anchors) => anchors.map((anchor) => anchor.getAttribute("href")!));
  expect(links).toHaveLength(11);
  for (const link of links) expect((await page.goto(link))?.ok()).toBe(true);
  expect(errors).toEqual([]);
  expect((await page.goto("/missing-test-route/"))?.status()).toBe(404);
  await expect(page.getByRole("heading", { name: "Page unavailable" })).toBeVisible();
});

test("search, filters, copied code, navigation and theme work", async ({ page, context }) => {
  await context.grantPermissions(["clipboard-read", "clipboard-write"]);
  await page.goto("/");
  await page.keyboard.press("Control+k");
  await page.getByRole("textbox", { name: "Search documentation" }).fill("matched ids vs ips");
  await page.getByRole("link", { name: /LAB-27 · Matched IDS vs IPS/ }).click();
  await expect(page.getByRole("heading", { level: 1, name: "Matched IDS vs IPS" })).toBeVisible();
  await page.getByRole("navigation", { name: "Report navigation" }).getByRole("link", { name: "Experiment index", exact: true }).click();
  await page.getByLabel("Author").selectOption("Mouad Hassari");
  await page.getByLabel("Category").selectOption("Prevention");
  await expect(page.locator(".experiment")).toHaveCount(1);
  await expect(page.getByRole("heading", { name: "Selective scan prevention" })).toBeVisible();
  await page.getByRole("link", { name: "Suricata technology", exact: true }).click();
  await page.getByRole("button", { name: "Copy code" }).first().click();
  await expect(page.getByText("Copied.", { exact: true })).toBeVisible();
  expect(await page.evaluate(() => navigator.clipboard.readText())).toContain("MOHAMED-LAB12-TEST");
  await page.getByRole("button", { name: "Toggle color theme" }).click();
  await page.reload();
  await expect(page.locator("html")).toHaveAttribute("data-theme", "light");
});

test("results charts and dataset controls preserve provenance and separate scan", async ({ page }) => {
  await page.goto("/results/");
  await expect(page.locator(".recharts-wrapper > svg.recharts-surface")).toHaveCount(2);
  await expect(page.getByRole("row", { name: "Marker requests prevented 0/3 3/3" })).toBeVisible();
  await page.getByLabel("Dataset").selectOption("consolidated-http");
  await expect(page.getByRole("row", { name: "Marker requests prevented Unavailable 4/4" })).toBeVisible();
  await expect(page.locator(".recharts-wrapper > svg.recharts-surface")).toHaveCount(1);
  await page.getByRole("button", { name: "Scan", exact: true }).click();
  await expect(page.getByRole("heading", { name: "Selective scan prevention" })).toBeVisible();
  await expect(page.locator(".recharts-wrapper > svg.recharts-surface")).toHaveCount(0);
  await page.goto("/evidence/");
  await expect(page.getByText("Reviewed EVE export pending")).toBeVisible();
});

test("simulation and slide navigation work with reduced motion", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/demonstration/");
  await page.getByLabel("Request", { exact: true }).selectOption("marker");
  await page.getByRole("button", { name: "Run simulation" }).click();
  await expect(page.getByRole("status")).toContainText("Marker blocked");
  await page.getByRole("button", { name: "IDS", exact: true }).click();
  await page.getByRole("button", { name: "Run simulation" }).click();
  await expect(page.getByRole("status")).toContainText("Request delivered");
  await expect(page.getByRole("status")).toContainText("Simulated alert");
  await page.goto("/presentation/");
  await page.getByRole("button", { name: "Start timer" }).click();
  await expect(page.getByRole("button", { name: "Pause timer" })).toBeVisible();
  await page.keyboard.press("ArrowRight");
  await expect(page.getByRole("heading", { name: "State of the art" })).toBeVisible();
  await page.keyboard.press("End");
  await expect(page.getByRole("heading", { name: "Conclusion" })).toBeVisible();
  await expect(page.getByRole("button", { name: "Next" })).toBeDisabled();
  await page.getByRole("button", { name: "Pause timer" }).click();
});

test("mobile menu, tablet layout and wide report have no body overflow", async ({ page }) => {
  for (const width of [320, 768, 1440]) {
    await page.setViewportSize({ width, height: 900 });
    for (const slug of ["", "results/", "state-of-the-art/", "evidence/", "architecture/", "demonstration/", "presentation/"]) {
      await page.goto("/" + slug);
      await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
      const overflowing = await page.evaluate(() => document.documentElement.scrollWidth > window.innerWidth);
      expect(overflowing, slug + " at " + width).toBe(false);
    }
  }
  await page.setViewportSize({ width: 375, height: 800 });
  await page.goto("/");
  await page.getByRole("button", { name: "Open report menu" }).click();
  const menu = page.getByRole("dialog", { name: "Report menu" });
  await expect(menu).toBeVisible();
  await menu.getByRole("link", { name: "Lab architecture" }).click();
  await expect(page.getByRole("heading", { level: 1, name: "Lab architecture" })).toBeVisible();
  await expect(menu).toBeHidden();
});

test("the cover controls work and motion can be disabled", async ({ page }) => {
  await page.goto("/");
  await expect(page.getByRole("heading", {
    name: "Advanced Configuration of the Suricata IPS", level: 1,
  })).toBeVisible();
  await page.getByRole("button", { name: "Pause topic strip" }).click();
  await expect(page.locator(".chapter-ribbon")).toHaveAttribute("data-paused", "true");
  await page.getByRole("button", { name: "Next chapter" }).click();
  await expect(page.getByRole("link", { name: /Implementation phases/ })).toHaveAttribute("href", "/implementation/");
  await page.getByRole("button", { name: "Previous chapter" }).click();
  await expect(page.getByRole("link", { name: /Project objectives/ })).toHaveAttribute("href", "/introduction/");
  await page.emulateMedia({ reducedMotion: "reduce" });
  await expect(page.getByRole("button", { name: "Play topic strip", includeHidden: true })).toBeHidden();
  await expect(page.locator(".ribbon-track")).toHaveCSS("animation-name", "none");
});
