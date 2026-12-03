import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { Hero } from "../src/components/Hero";
import { profile, education, experience } from "../src/content/portfolio";

test("Hero renders identity and current resume facts from the content module", () => {
  // Synthetic changes catch hard-coded component copies that would otherwise
  // silently drift when the resume is updated. Restore the shared test imports.
  const changes = [
    [profile, "givenName", "Example"],
    [profile, "familyName", "Candidate"],
    [education, "graduationYear", 2035],
    [education, "shortDegree", "Example degree"],
    [experience[0], "headlineRole", "Example role"],
    [experience[0], "shortCompany", "Example company"],
  ] as const;
  const previous = changes.map(([object, key]) => Reflect.get(object, key));
  try {
    for (const [object, key, value] of changes) Reflect.set(object, key, value);
    const markup = renderToStaticMarkup(createElement(Hero));
    expect(markup).toContain("Example <span>Candidate.</span>");
    expect(markup).toContain("Example degree · Class of 2035");
    expect(markup).toContain("Example role");
    expect(markup).toContain("Example company");
  } finally {
    changes.forEach(([object, key], index) =>
      Reflect.set(object, key, previous[index]),
    );
  }
});

for (const theme of ["light", "dark"] as const) {
  for (const width of [375, 1440]) {
    test(`${theme} theme at ${width}px exposes all content without overflow`, async ({
      page,
    }) => {
      await page.setViewportSize({ width, height: 900 });
      await page.emulateMedia({ colorScheme: theme, reducedMotion: "reduce" });
      const errors: string[] = [];
      page.on("pageerror", (error) => errors.push(error.message));
      await page.goto("/");
      await expect(page.locator("html")).toHaveAttribute("data-theme", theme);
      await expect(page.getByRole("heading", { level: 1 })).toHaveText(
        "Soojan Basu.",
      );
      await expect(page.locator("#projects article")).toHaveCount(5);
      await expect(page.getByLabel("At a glance")).toContainText(
        "AI Product Intern",
      );
      await expect(page.getByLabel("At a glance")).toContainText(
        "Humanize Business Solutions",
      );
      await expect(page.getByLabel("At a glance")).toContainText(
        "BCA · Class of 2027",
      );
      expect(
        await page.evaluate(
          () => document.documentElement.scrollWidth <= innerWidth,
        ),
      ).toBe(true);
      if (width < 680)
        await page.getByRole("button", { name: "Menu", exact: true }).click();
      await page
        .getByRole("navigation")
        .getByRole("link", { name: "Projects" })
        .click();
      await expect(page).toHaveURL(/#projects$/);
      await expect(page.locator("#projects")).toBeInViewport();
      expect(errors).toEqual([]);
      const accessibility = await new AxeBuilder({ page })
        .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"])
        .analyze();
      expect(accessibility.violations).toEqual([]);
      await page.evaluate(() => {
        (document.activeElement as HTMLElement)?.blur();
        window.scrollTo(0, 0);
      });
      await page.screenshot({
        path: `test-results/portfolio-${theme}-${width}.png`,
        fullPage: true,
      });
    });
  }
}

test("theme choice persists and overrides the system preference", async ({
  page,
}) => {
  await page.emulateMedia({ colorScheme: "dark" });
  await page.goto("/");
  await page.getByRole("button", { name: "Switch to light mode" }).click();
  await page.reload();
  await expect(page.locator("html")).toHaveAttribute("data-theme", "light");
  await page.getByRole("button", { name: "Switch to dark mode" }).click();
  await expect(page.locator("html")).toHaveAttribute("data-theme", "dark");
});

test("resume is a real PDF and keyboard skip navigation works", async ({
  page,
  request,
}) => {
  await page.goto("/");
  await page.keyboard.press("Tab");
  await expect(
    page.getByRole("link", { name: "Skip to content" }),
  ).toBeFocused();
  await page.keyboard.press("Enter");
  await expect(page.locator("#main")).toBeFocused();
  const download = page.getByRole("link", { name: /Download resume/ }).first();
  const response = await request.get((await download.getAttribute("href"))!);
  expect(response.ok()).toBe(true);
  expect((await response.body()).subarray(0, 5).toString()).toBe("%PDF-");
});

test("mobile menu closes on Escape and restores focus", async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 800 });
  await page.goto("/");
  const menu = page.getByRole("button", { name: "Menu", exact: true });
  await menu.click();
  await page.getByRole("navigation").getByRole("link").first().focus();
  await page.keyboard.press("Escape");
  await expect(menu).toHaveAttribute("aria-expanded", "false");
  await expect(menu).toBeFocused();
});

test("manual theme choice survives system changes when storage is blocked", async ({
  page,
}) => {
  await page.addInitScript(() => {
    Storage.prototype.getItem = () => {
      throw new DOMException("Denied", "SecurityError");
    };
    Storage.prototype.setItem = () => {
      throw new DOMException("Denied", "SecurityError");
    };
  });
  await page.emulateMedia({ colorScheme: "dark" });
  await page.goto("/");
  await page.getByRole("button", { name: "Switch to light mode" }).click();
  await page.emulateMedia({ colorScheme: "light" });
  await page.emulateMedia({ colorScheme: "dark" });
  await expect(page.locator("html")).toHaveAttribute("data-theme", "light");
});

test("mobile menu supports opening and selecting a section by keyboard", async ({
  page,
}) => {
  await page.setViewportSize({ width: 375, height: 800 });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");
  const menu = page.getByRole("button", { name: "Menu", exact: true });
  await menu.focus();
  await page.keyboard.press("Enter");
  await expect(
    page.getByRole("navigation").getByRole("link").first(),
  ).toBeFocused();
  await page.keyboard.press("Enter");
  await expect(page).toHaveURL(/#experience$/);
  await expect(page.locator("#experience")).toBeFocused();
  await expect(menu).toHaveAttribute("aria-expanded", "false");
});

test("system changes apply until an explicit preference, including invalid saved values", async ({
  page,
}) => {
  await page.addInitScript(() =>
    localStorage.setItem("portfolio-theme", "invalid"),
  );
  await page.emulateMedia({ colorScheme: "light" });
  await page.goto("/");
  await expect(page.locator("html")).toHaveAttribute("data-theme", "light");
  await page.emulateMedia({ colorScheme: "dark" });
  await expect(page.locator("html")).toHaveAttribute("data-theme", "dark");
  await page.getByRole("button", { name: "Switch to light mode" }).click();
  await page.emulateMedia({ colorScheme: "light" });
  await page.emulateMedia({ colorScheme: "dark" });
  await expect(page.locator("html")).toHaveAttribute("data-theme", "light");
});

test("theme changes and clearing a preference sync across actual tabs", async ({
  page,
  context,
}) => {
  await page.emulateMedia({ colorScheme: "dark" });
  await page.goto("/");
  const other = await context.newPage();
  await other.emulateMedia({ colorScheme: "dark" });
  await other.goto("/");
  await other.getByRole("button", { name: "Switch to light mode" }).click();
  await expect(page.locator("html")).toHaveAttribute("data-theme", "light");
  await other.evaluate(() => localStorage.setItem("unrelated", "value"));
  await expect(page.locator("html")).toHaveAttribute("data-theme", "light");
  await other.evaluate(() => localStorage.removeItem("portfolio-theme"));
  await expect(page.locator("html")).toHaveAttribute("data-theme", "dark");
  await other.close();
});

test("failed theme writes do not restore the older saved preference during this visit", async ({
  page,
}) => {
  await page.addInitScript(() => {
    localStorage.setItem("portfolio-theme", "dark");
    Storage.prototype.setItem = () => {
      throw new DOMException("Full", "QuotaExceededError");
    };
  });
  await page.emulateMedia({ colorScheme: "dark" });
  await page.goto("/");
  await page.getByRole("button", { name: "Switch to light mode" }).click();
  await page.emulateMedia({ colorScheme: "light" });
  await page.emulateMedia({ colorScheme: "dark" });
  await expect(page.locator("html")).toHaveAttribute("data-theme", "light");
  expect(
    await page.evaluate(() => localStorage.getItem("portfolio-theme")),
  ).toBe("dark");
});

test("desktop Escape does not move focus to the hidden mobile toggle", async ({
  page,
}) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto("/");
  const link = page.getByRole("navigation").getByRole("link").first();
  await link.focus();
  await page.keyboard.press("Escape");
  await expect(link).toBeFocused();
});

test("local links, crawler file and resources resolve without third-party requests", async ({
  page,
  context,
  request,
}) => {
  const external: string[] = [];
  const errors: string[] = [];
  await context.route("**/*", (route) => {
    if (new URL(route.request().url()).origin !== "http://127.0.0.1:4173") {
      external.push(route.request().url());
      return route.abort();
    }
    return route.continue();
  });
  page.on("pageerror", (error) => errors.push(error.message));
  await page.goto("/");
  const hrefs = await page
    .locator("a[href]")
    .evaluateAll((anchors) =>
      anchors.map((anchor) => anchor.getAttribute("href")!),
    );
  for (const href of new Set(hrefs)) {
    if (href.startsWith("#")) await expect(page.locator(href)).toHaveCount(1);
    else if (href.startsWith("/")) {
      const response = await request.get(href);
      expect(response.ok()).toBe(true);
    } else expect(href).toMatch(/^(https:\/\/|mailto:)/);
  }
  const robots = await request.get("/robots.txt");
  expect(robots.ok()).toBe(true);
  expect(await robots.text()).toBe("User-agent: *\nAllow: /\n");
  const favicon = await request.get("/favicon.svg");
  expect(favicon.ok()).toBe(true);
  expect(await favicon.text()).toContain("<svg");
  expect(external).toEqual([]);
  expect(errors).toEqual([]);
  if (process.env.PLAYWRIGHT_USE_PRODUCTION === "true") {
    const assets = await page.evaluate(() =>
      performance
        .getEntriesByType("resource")
        .map((entry) => entry.name)
        .filter((url) => /\/assets\/.*\.(js|css)$/.test(url)),
    );
    let scriptBytes = 0;
    let styleBytes = 0;
    for (const url of new Set(assets)) {
      const response = await request.get(url);
      expect(response.ok()).toBe(true);
      if (url.endsWith(".js")) scriptBytes += (await response.body()).length;
      else styleBytes += (await response.body()).length;
    }
    expect(scriptBytes).toBeGreaterThan(0);
    expect(styleBytes).toBeGreaterThan(0);
    expect(scriptBytes).toBeLessThanOrEqual(320 * 1024);
    expect(styleBytes).toBeLessThanOrEqual(65 * 1024);
  }
});

test("the resume remains reachable without JavaScript", async ({ browser }) => {
  const context = await browser.newContext({ javaScriptEnabled: false });
  try {
    const page = await context.newPage();
    await page.goto("http://127.0.0.1:4173/");
    await expect(
      page.getByRole("link", { name: "download Soojan Basu's resume" }),
    ).toBeVisible();
    const response = await context.request.get(
      "http://127.0.0.1:4173/Soojan_Basu_Resume.pdf",
    );
    expect(response.ok()).toBe(true);
    expect((await response.body()).subarray(0, 5).toString()).toBe("%PDF-");
  } finally {
    await context.close();
  }
});

for (const theme of ["light", "dark"] as const) {
  test(`${theme} preference applies before the React bundle runs`, async ({
    page,
  }) => {
    await page.addInitScript(
      (value) => localStorage.setItem("portfolio-theme", value),
      theme,
    );
    await page.emulateMedia({
      colorScheme: theme === "light" ? "dark" : "light",
    });
    await page.route("**/*", (route) =>
      route.request().resourceType() === "script"
        ? route.abort()
        : route.continue(),
    );
    await page.goto("/");
    await expect(page.locator("#root")).toBeEmpty();
    await expect(page.locator("html")).toHaveAttribute("data-theme", theme);
  });
}

test("synced resume details render from content module and portrait loads", async ({
  page,
}) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto("/");
  const avatar = page.locator("img.monogram-img");
  await expect(avatar).toHaveAttribute("src", "/Soojan_Basu.jpg");
  await expect
    .poll(() =>
      avatar.evaluate(
        (el) =>
          (el as HTMLImageElement).complete &&
          (el as HTMLImageElement).naturalWidth > 0,
      ),
    )
    .toBe(true);
  await expect(page.locator("#experience")).toContainText("humanAIze");
  await expect(page.locator("#education")).toContainText("7.91");
  await expect(page.locator("#education")).toContainText(
    "Delhi Public School Newtown, Kolkata",
  );
  await expect(page.locator("#education")).toContainText("Class XII (ISC)");
  await expect(page.locator("#education")).toContainText("82% · 2023");
  await expect(page.locator("#education")).toContainText("Class X (ICSE)");
  await expect(page.locator("#education")).toContainText("85% · 2021");
});

test("recursion Portfolio link opens Droste Call-Stack Visualizer and overflows cleanly", async ({
  page,
}) => {
  await page.goto("/");
  const portfolioLink = page
    .getByRole("link", { name: "Portfolio link (Recursion demonstration)" })
    .first();
  await expect(portfolioLink).toHaveAttribute("href", "/?recursion=1");
  await portfolioLink.click();
  await expect(page).toHaveURL(/\/\?recursion=1$/);
  const debuggerToast = page.getByRole("alert");
  await expect(debuggerToast).toContainText(
    "And that, ladies and gentlemen, is recursion.",
  );
  await expect(debuggerToast).toContainText("renderPortfolio(1)");
  await expect(portfolioLink).toHaveAttribute("href", "/?recursion=2");

  for (let i = 0; i < 7; i++) {
    await debuggerToast.getByRole("button", { name: "Recurse +1" }).click();
  }
  await expect(debuggerToast).toContainText(
    "RangeError: Maximum call stack size exceeded",
  );
  await debuggerToast.getByRole("button", { name: "Unwind Base Case" }).click();
  await expect(page.getByRole("alert")).toHaveCount(0);
});

test("domain focus switcher updates telemetry and interactive architecture labs run cleanly", async ({
  page,
}) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto("/");
  await page.getByRole("button", { name: "Embedded & BLE" }).click();
  await expect(page.getByLabel("At a glance")).toContainText("RTOS // GATT + PID");

  const launchBtn = page.getByRole("button", { name: /Launch HW Lab/ });
  await launchBtn.click();
  const dialog = page.getByRole("dialog");
  await expect(dialog).toContainText("ESP32-C3 Wearable & BLE GATT Telemetry");

  await dialog.getByRole("button", { name: "Trigger Physical SOS" }).click();
  await expect(dialog).toContainText("ALERT DISPATCHED — THRESHOLD BREACHED");

  await dialog.getByRole("tab", { name: "HUMANIZE AI" }).click();
  await dialog
    .getByRole("button", { name: "Inject Primary LLM Timeout" })
    .click();
  await dialog
    .getByRole("button", { name: "Run Concurrent Pipeline" })
    .click();
  await expect(dialog).toContainText("DETERMINISTIC SCORE:");

  await dialog.getByRole("tab", { name: "PID LINE-FOLLOWER" }).click();
  await expect(
    dialog.getByRole("img", { name: /PID lateral tracking error response curve/ }),
  ).toBeVisible();

  await dialog.getByRole("tab", { name: "VRCOOKIEZ" }).click();
  await dialog
    .getByRole("button", { name: /PATCH \/products/ })
    .click();
  await expect(dialog).toContainText("403 FORBIDDEN");

  await dialog.getByRole("tab", { name: "CREDIFY" }).click();
  await dialog.getByRole("button", { name: "Run 3NF Audit" }).click();
  await expect(dialog).toContainText("MYSQL 3NF TRANSACTION COMMITTED");

  await dialog.getByRole("tab", { name: "DISASTERREADY" }).click();
  await dialog
    .getByRole("button", { name: /Drop, Cover under sturdy desk/ })
    .click();
  await expect(dialog).toContainText("PREPAREDNESS VERIFIED");

  const labA11y = await new AxeBuilder({ page })
    .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"])
    .analyze();
  expect(labA11y.violations).toEqual([]);

  await page.keyboard.press("Escape");
  await expect(dialog).toHaveCount(0);

  // Hero 3D Core toggle
  await page.getByRole("button", { name: "3D Core" }).click();
  await expect(page.getByRole("button", { name: "3D Core" })).toHaveAttribute(
    "aria-pressed",
    "true",
  );
});

test("command palette opens, filters labs, and executes navigation", async ({
  page,
}) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto("/");
  await page.getByRole("button", { name: "Open command palette" }).click();
  const palette = page.getByRole("dialog", { name: "Command palette" });
  await expect(palette).toBeVisible();

  const input = palette.getByRole("textbox");
  await input.fill("PID");
  await expect(palette.getByRole("option")).toHaveCount(1);
  await input.press("Enter");

  await expect(
    page.getByRole("dialog", { name: /Closed-Loop 8-IR PID Steering Lab/ }),
  ).toBeVisible();
  await page.keyboard.press("Escape");
});

test("toolkit search filters technologies and Beyond Code cards render cleanly", async ({
  page,
}) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto("/");

  // Toolkit search
  await page
    .getByLabel("Filter skills by technology name")
    .fill("LangGraph");
  await expect(page.locator("#skills")).toContainText("1/13");
  await page.getByRole("button", { name: "Clear filter" }).click();
  await expect(page.locator("#skills")).toContainText("13/13");

  const beyond = page.locator("#beyond-code");
  await expect(beyond).toContainText("Dibyendu Barua Chess Academy");
  await expect(beyond).toContainText("CAB U-13");
});

test("mobile viewports (320px and 375px) render panels, modals, and Droste debugger without horizontal clipping", async ({
  page,
}) => {
  for (const width of [320, 375]) {
    await page.setViewportSize({ width, height: 812 });
    await page.goto("/");

    const clipped = await page.evaluate(() => {
      const vw = window.innerWidth;
      if (document.documentElement.scrollWidth > vw) {
        return [`document scrollWidth ${document.documentElement.scrollWidth} > ${vw}`];
      }
      const issues: string[] = [];
      for (const el of document.querySelectorAll(".bento-panel, .email-pill")) {
        const htmlEl = el as HTMLElement;
        if (htmlEl.scrollWidth > htmlEl.clientWidth + 2) {
          issues.push(`${htmlEl.className}: ${htmlEl.scrollWidth} > ${htmlEl.clientWidth}`);
        }
      }
      return issues;
    });
    expect(clipped).toEqual([]);
  }

  // Verify Architecture Lab dialog and Droste debugger stay within 375px bounds
  await page.setViewportSize({ width: 375, height: 812 });
  await page.getByRole("button", { name: /Launch .* Lab/ }).click();
  const dialog = page.getByRole("dialog");
  await expect(dialog).toBeVisible();
  const labBox = await dialog.boundingBox();
  expect(labBox).not.toBeNull();
  expect((labBox?.x ?? 0) >= 0 && (labBox?.x ?? 0) + (labBox?.width ?? 0) <= 375).toBe(true);
  await page.keyboard.press("Escape");

  await page.goto("/?recursion=5");
  const toast = page.getByRole("alert");
  await expect(toast).toBeVisible();
  const toastBox = await toast.boundingBox();
  expect(toastBox).not.toBeNull();
  expect((toastBox?.x ?? 0) >= 0 && (toastBox?.x ?? 0) + (toastBox?.width ?? 0) <= 375).toBe(true);
});
