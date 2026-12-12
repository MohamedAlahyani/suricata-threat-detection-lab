import { expect, test } from "@playwright/test";

const chapters = [
  "introduction", "state-of-the-art", "technology", "architecture", "implementation", "experiments", "results",
  "evidence", "demonstration", "evaluation", "conclusion", "references", "presentation",
  "detection-prevention", "reliability",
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
  expect(links).toHaveLength(16);
  for (const link of links) expect((await page.goto(link))?.ok()).toBe(true);
  expect(errors).toEqual([]);
  expect((await page.goto("/missing-test-route/"))?.status()).toBe(404);
  await expect(page.getByRole("heading", { name: "Page unavailable" })).toBeVisible();
});

test("search, filters, copied code, navigation and theme work", async ({ page, context }) => {
  await context.grantPermissions(["clipboard-read", "clipboard-write"]);
  await page.goto("/");
  await page.keyboard.press("Control+k");
  await page.getByRole("textbox", { name: "Search documentation" }).fill("lab-27 ids versus ips");
  await page.getByRole("link", { name: /LAB-27 · IDS versus IPS comparison/ }).click();
  await expect(page.getByRole("heading", { level: 1, name: "IDS versus IPS comparison" })).toBeVisible();
  await page.locator("footer").getByRole("link", { name: "Implementation traceability", exact: true }).click();
  await page.getByLabel("Author").selectOption("Mouad Hassari");
  await page.getByLabel("Category").selectOption("Prevention");
  await expect(page.locator(".experiment")).toHaveCount(1);
  await expect(page.getByRole("heading", { name: "Selective scan prevention" })).toBeVisible();
  await page.getByRole("button", { name: "Open report menu" }).click();
  await page.getByRole("dialog", { name: "Report menu" }).getByRole("link", { name: "Suricata technology", exact: true }).click();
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
  await expect(page.getByRole("heading", { name: "Pooled team HTTP summary" })).toBeVisible();
  await expect(page.getByRole("row", { name: "Targeted requests prevented Unavailable 4/4" })).toBeVisible();
  await expect(page.locator(".recharts-wrapper > svg.recharts-surface")).toHaveCount(1);
  await page.getByRole("button", { name: "Scan", exact: true }).click();
  await expect(page.getByRole("heading", { name: "Selective scan prevention" })).toBeVisible();
  await expect(page.getByRole("row", { name: /SID 1000211 Allowed Blocked/ })).toBeVisible();
  await expect(page.getByRole("row", { name: /Precision .*66.67%.*100%/ })).toBeVisible();
  await expect(page.locator(".recharts-wrapper > svg.recharts-surface")).toHaveCount(0);
  await page.goto("/evidence/");
  await expect(page.getByRole("heading", { name: "Experimental evidence" })).toBeVisible();
  const detection = page.locator(".evidence-record").filter({ has: page.getByRole("heading", { name: "HTTP pattern detection" }) });
  await expect(detection).toContainText("Detection · Mohamed Alahyani");
  await expect(detection).toContainText("Completed");
  await expect(detection).toContainText("Results documented");
  await detection.getByText("Method and interpretation").click();
  await expect(detection.getByText("The result supports matching on the normalized URI buffer.")).toBeVisible();
  await expect(page.getByText("Original experiment artifacts")).toHaveCount(0);
  await expect(page.getByRole("status")).toContainText("6 of 6 static events");
  await page.getByRole("combobox", { name: /Action/ }).selectOption("blocked");
  await expect(page.getByRole("status")).toContainText("3 of 6 static events");
});

test("the project narrative and all four architecture phases are available", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("link", { name: "Read project development" }).click();
  await expect(page.getByRole("heading", { name: "Project development", level: 1 })).toBeVisible();
  await expect(page.getByRole("heading", { name: "Connecting the two guests" })).toBeVisible();
  await expect(page.getByRole("heading", { name: "Establishing normal traffic" })).toBeVisible();
  await expect(page.getByRole("heading", { name: "The final implemented system" })).toBeVisible();
  await page.goto("/architecture/");
  await expect(page.getByRole("row", { name: "Mouad Hassari VMware Workstation 8.0.3 Shared VM setup" })).toBeVisible();
  const controls = page.getByRole("group", { name: "Architecture phase" });
  await expect(controls.getByRole("button", { name: "Two guests" })).toHaveAttribute("aria-pressed", "true");
  await expect(page.getByText("Conceptual reconstruction")).toBeVisible();
  await controls.getByRole("button", { name: "Routed sensor" }).click();
  await expect(page.getByText("192.168.56.20/24")).toBeVisible();
  await expect(page.getByText("192.168.57.20/24")).toBeVisible();
  await controls.getByRole("button", { name: "Passive IDS" }).click();
  await expect(page.getByText("AF_PACKET · ens33")).toBeVisible();
  await controls.getByRole("button", { name: "Inline IPS" }).click();
  await expect(page.getByText("NFQUEUE 0 · forwarded HTTP")).toBeVisible();
  await expect(page.getByText("Marker blocked upstream")).toBeVisible();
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
  await page.keyboard.press("ArrowRight");
  await expect(page.getByRole("heading", { name: "Building the virtual laboratory" })).toBeVisible();
  await expect(page.getByText("9:00 planned · 1:00 buffer", { exact: false })).toBeVisible();
  await page.keyboard.press("End");
  await expect(page.getByRole("heading", { name: "Conclusion" })).toBeVisible();
  await expect(page.getByRole("button", { name: "Next" })).toBeDisabled();
  await page.getByRole("button", { name: "Pause timer" }).click();
});

test("mobile menu, tablet layout and wide report have no body overflow", async ({ page }) => {
  for (const width of [320, 768, 901, 1000, 1440]) {
    await page.setViewportSize({ width, height: 900 });
    for (const slug of ["", "implementation/", "results/", "state-of-the-art/", "evidence/", "architecture/", "demonstration/", "presentation/"]) {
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
  await menu.getByRole("link", { name: "System architecture" }).click();
  await expect(page.getByRole("heading", { level: 1, name: "System architecture" })).toBeVisible();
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
  await expect(page.locator(".deck-link")).toHaveAttribute("href", "/implementation/");
  await page.getByRole("button", { name: "Previous chapter" }).click();
  await expect(page.getByRole("link", { name: /Project objectives/ })).toHaveAttribute("href", "/introduction/");
  await page.emulateMedia({ reducedMotion: "reduce" });
  await expect(page.getByRole("button", { name: "Play topic strip", includeHidden: true })).toBeHidden();
  await expect(page.locator(".ribbon-track")).toHaveCSS("animation-name", "none");
});
