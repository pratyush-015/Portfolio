import { test, expect } from "@playwright/test";
import { readFile } from "node:fs/promises";

test.beforeEach(async ({ page }) => {
  // Only the local build is reachable during these tests. EmailJS is mocked.
  await page.route("**/*", (route) => {
    if (new URL(route.request().url()).hostname === "127.0.0.1") return route.continue();
    return route.abort();
  });
});

test("hero, responsive navigation and direct section links", async ({ page, isMobile }) => {
  const requests = [];
  page.on("request", (request) => requests.push(request.url()));
  await page.goto("/");
  await expect(page.locator("h1")).toContainText("Deoghare");
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
  expect(requests.some((r) => r.endsWith(".mp3"))).toBe(false);
  await page.locator(".sound").click();
  await expect(page.locator(".sound")).toHaveAttribute("aria-pressed", "true");
  await page.locator(".sound").click();
  await expect(page.locator(".sound")).toHaveAttribute("aria-pressed", "false");
  if (isMobile) {
    await page.locator(".nav-toggle").click();
    await expect(page.locator("nav")).toBeVisible();
    await page.keyboard.press("Escape");
    await expect(page.locator("nav")).toBeHidden();
    await page.locator(".nav-toggle").click();
  }
  await page.getByRole("link", { name: "Work", exact: true }).click();
  await expect(page).toHaveURL(/#work$/);
  await expect(page.locator("#work h2")).toBeInViewport();
  await page.reload();
  await expect(page.locator("#work h2")).toBeInViewport();
  await page.locator(".contact-link").click();
  await expect(page.locator("#contact h2")).toBeInViewport();
});

test("case studies, filters, full galleries, zoom and keyboard focus", async ({ page }) => {
  await page.goto("/#work");
  const work = page.locator("#work");
  const cards = work.locator("article");
  for (const [name, count] of [
    ["AI/ML", 3],
    ["Software", 4],
    ["Analytics", 2],
    ["All", 5],
  ]) {
    await work.getByRole("button", { name, exact: true }).click();
    await expect(cards).toHaveCount(count);
  }
  await expect(work.locator("article h3")).toHaveText([
    "Pulse",
    "Retail Insights",
    "Perch",
    "VeriQuery",
    "SentinelAI",
  ]);
  await expect(work.locator(".outbound a:first-child")).toHaveCount(5);
  expect(await work.locator("a").evaluateAll((anchors) => anchors.map((a) => a.href))).toEqual([
    "https://predictivemaintenancesystemone.vercel.app/login",
    "https://github.com/pratyush-015/predictive-maintenance-system",
    "https://retail-customer-platform.onrender.com/",
    "https://github.com/pratyush-015/retail-customer-platform",
    "https://drone-security-analyst.netlify.app/",
    "https://github.com/pratyush-015/drone_security_agent",
    "https://github.com/pratyush-015/VeriQuery",
    "https://github.com/pratyush-015/multiagent_RCA_copilot",
  ]);
  for (const card of await cards.all()) {
    const name = await card.locator("h3").innerText();
    const trigger = card.locator(".cover");
    await trigger.click();
    const dialog = page.getByRole("dialog");
    await expect(dialog).toHaveAccessibleName(name + " gallery");
    const src = await card.locator(".outbound a").last().getAttribute("href");
    await expect(dialog.getByRole("link").last()).toHaveAttribute("href", src);
    const media = dialog.locator(".gallery-media");
    const height = await media.evaluate((e) => e.clientHeight);
    await dialog.getByRole("button", { name: "Zoom in" }).click();
    expect(
      await media.evaluate((e) => e.scrollWidth > e.clientWidth && e.scrollHeight > e.clientHeight),
    ).toBe(true);
    expect(await media.evaluate((e) => e.clientHeight)).toBe(height);
    for (let slide = 0; slide < 4; slide++) {
      await expect(dialog.locator(".gallery-caption span")).toHaveText(slide + 1 + " / 4");
      const width = await media.locator("img").evaluate(async (i) => {
        await i.decode();
        return i.naturalWidth;
      });
      expect(width).toBe(1920);
      await page.keyboard.press("ArrowRight");
    }
    await expect(dialog.locator(".gallery-caption span")).toHaveText("1 / 4");
    await page.keyboard.press("Escape");
    await expect(trigger).toBeFocused();
  }
  await work.getByRole("button", { name: "Open Perch safety alerts" }).click();
  await expect(page.locator(".gallery-caption span")).toHaveText("4 / 4");
  await page.getByRole("button", { name: "Next image" }).click();
  await expect(page.locator(".gallery-caption span")).toHaveText("1 / 4");
  await page.getByRole("button", { name: "Close", exact: true }).click();
  await expect(page.locator("dialog")).toHaveCount(0);
});

test("tap directly after a swipe and restore fit", async ({ page, isMobile }) => {
  test.skip(!isMobile, "Touch-only interaction");
  await page.goto("/#work");
  await page.locator(".cover").first().click();
  const image = page.locator(".gallery-media");
  const rect = await image.boundingBox();
  const cdp = await page.context().newCDPSession(page);
  for (let i = 0; i <= 8; i++) {
    await cdp.send("Input.dispatchTouchEvent", {
      type: i === 0 ? "touchStart" : i === 8 ? "touchEnd" : "touchMove",
      touchPoints:
        i === 8 ? [] : [{ x: rect.x + rect.width * 0.9 - i * 30, y: rect.y + rect.height * 0.5 }],
    });
  }
  await expect(page.locator(".gallery-caption span")).toHaveText("2 / 4");
  await image.tap();
  await expect(image).toHaveAttribute("data-zoomed", "true");
  await image.tap();
  await expect(image).toHaveAttribute("data-zoomed", "false");
});

test("arcade, memory game completion, packet controls and cleanup", async ({ page }) => {
  // Keep the shuffled deck in adjacent pairs so this is deterministic.
  await page.addInitScript(() => {
    Math.random = () => 0.99999;
  });
  await page.goto("/");
  await page.locator(".cat").click();
  await expect(page.locator(".cat [role=status]")).toContainText("1 heart");
  const trigger = page.locator(".arcade-launch");
  await trigger.click();
  const dialog = page.getByRole("dialog", { name: "Arcade" });
  await dialog.getByRole("button", { name: "Cache Match" }).click();
  const tiles = dialog.locator(".tile");
  await expect(tiles).toHaveCount(12);
  await tiles.nth(0).click();
  await tiles.nth(5).click();
  await expect(dialog.locator(".game-score")).toContainText("Moves 1");
  await expect(dialog.locator(".tile[data-shown=true]")).toHaveCount(0);
  for (const tile of await tiles.all()) await tile.click();
  await expect(dialog.getByRole("status")).toContainText("Cache complete!");
  await dialog.getByRole("button", { name: "New game" }).click();
  await expect(dialog.getByRole("status")).toContainText("Moves 0");
  await dialog.getByRole("button", { name: "Packet Rush" }).click();
  await dialog.getByRole("button", { name: "Start game" }).click();
  await page.keyboard.down("ArrowRight");
  await expect(dialog.locator(".game-score")).toContainText("29s");
  await page.keyboard.up("ArrowRight");
  await expect(dialog.locator(".game-score")).toContainText("Score 10");
  await dialog.getByRole("button", { name: "Pause game" }).click();
  await expect(dialog.getByRole("status")).toHaveText("Paused");
  await dialog.getByRole("button", { name: "Resume" }).click();
  await page.evaluate(() => window.dispatchEvent(new Event("blur")));
  await expect(dialog.getByRole("status")).toHaveText("Paused");
  await page.keyboard.press("Escape");
  await expect(trigger).toBeFocused();
  await expect(page.locator("canvas")).toHaveCount(0);
});

test("IT-only content, credentials and current PDF", async ({ page }) => {
  await page.goto("/#certifications");
  await expect(page.locator("body")).not.toContainText(
    /internship|electrical|embedded|microcontroller|op-amp/i,
  );
  await page.locator(".more").click();
  await expect(page.locator(".credentials li")).toHaveCount(9);
  await page.getByRole("button", { name: "AI/ML & Data" }).click();
  await expect(page.locator(".credentials li")).toHaveCount(3);
  const download = page.waitForEvent("download");
  await page.getByRole("link", { name: "Download" }).click();
  expect(await readFile(await (await download).path())).toEqual(
    await readFile("public/Pratyush_Resume.pdf"),
  );
});

test("content and navigation without JavaScript", async ({ browser, baseURL }) => {
  const page = await browser.newPage({ javaScriptEnabled: false });
  await page.goto(baseURL);
  await expect(page.locator("#work article")).toHaveCount(5);
  await expect(page.locator(".arcade-launch")).toBeHidden();
  await page.getByRole("link", { name: "See My Work" }).click();
  await expect(page.locator("#work h2")).toBeInViewport();
  await page.close();
});

test("contact validation, retry and delivery state", async ({ page }) => {
  let status = 400;
  let submissions = 0;
  await page.route("https://api.emailjs.com/**", async (route) => {
    submissions++;
    await route.fulfill({
      status,
      headers: { "Access-Control-Allow-Origin": "*" },
      body: status === 200 ? "OK" : "Test error",
    });
  });
  await page.goto("/#contact");
  const submit = page.locator("form button");
  await submit.click();
  expect(submissions).toBe(0);
  await page.locator("input[name=name]").fill("Test");
  await page.locator("input[name=email]").fill("visitor@example.com");
  await page.locator("textarea").fill("Test message");
  if ((await submit.innerText()) === "Open email app") {
    // Capture the mailto link without launching an external mail client.
    await page.evaluate(() => {
      window.open = (url) => {
        window.draftURL = url;
      };
    });
    await submit.click();
    const draft = new URL(await page.evaluate(() => window.draftURL));
    expect(draft.protocol).toBe("mailto:");
    expect(draft.pathname).toBe("pratyushdeoghare48@gmail.com");
    expect(draft.searchParams.get("body")).toBe("Test message\n\nTest\nvisitor@example.com");
    await expect(page.locator(".form-status")).toContainText("draft");
    expect(submissions).toBe(0);
    return;
  }
  await submit.click();
  await expect(page.locator(".form-status")).toContainText("Couldn’t send");
  await expect(page.locator("textarea")).toHaveValue("Test message");
  status = 200;
  await submit.click();
  await expect(page.locator(".form-status")).toContainText("Message sent");
  expect(submissions).toBe(2);
  await expect(page.locator("textarea")).toHaveValue("");
});

test("project metrics and continuous snow replace the old header controls", async ({ page }) => {
  await page.addInitScript(() => localStorage.setItem("portfolio.snow.v1", "off"));
  await page.goto("/");
  await expect(page.locator(".stat dd")).toHaveText(["20+", "10+", "7+", "Top 10%"]);
  await expect(page.locator(".stat dt")).toHaveText([
    "Projects Built",
    "AI/ML Projects",
    "Live Applications",
    "Int'l Quant Championship",
  ]);
  await expect(page.locator("header button[aria-label*=Snow]")).toHaveCount(0);
  const snow = page.locator(".flurry i").first();
  await expect(snow).toBeVisible();
  const at = await snow.evaluate((el) => el.getBoundingClientRect().y);
  await expect.poll(() => snow.evaluate((el) => el.getBoundingClientRect().y)).not.toEqual(at);
  await page.locator(".arcade-launch").click();
  await expect(snow).toHaveCSS("animation-play-state", /^running(, running)*$/);
  await page.keyboard.press("Escape");
  await page.emulateMedia({ reducedMotion: "reduce" });
  await expect(snow).toBeVisible();
  await expect(snow).toHaveCSS("animation-name", "none");
  expect(
    await page
      .locator(".flurry i")
      .evaluateAll((list) =>
        list.some((el) => el.getBoundingClientRect().y > 100 && el.getBoundingClientRect().y < innerHeight),
      ),
  ).toBe(true);
});

test("achievements highlight and contact artwork animate without shifting content", async ({
  page,
  isMobile,
}) => {
  await page.goto("/#achievements");
  // A direct hash navigation can still be scrolling at the load event.
  await page.waitForFunction(
    () =>
      Math.abs(
        document.getElementById("achievements").getBoundingClientRect().top -
          document.querySelector("header").offsetHeight,
      ) < 2,
  );
  const cards = page.locator(".achievements li");
  await expect(cards).toHaveCount(6);
  if (!isMobile) {
    const adjacentBounds = () =>
      cards.nth(1).evaluate((el) => {
        const { x, y, width, height } = el.getBoundingClientRect();
        return [x + scrollX, y + scrollY, width, height];
      });
    const next = await adjacentBounds();
    const card = cards.first();
    await card.hover();
    await expect(card.locator(".achievement-emblem svg")).toHaveCSS("animation-name", "award-pop");
    await expect(card).toHaveCSS("transform", "matrix(1, 0, 0, 1, 0, -4)");
    expect(await adjacentBounds()).toEqual(next);
  }
  const city = page.locator(".city-mail");
  await expect(city.locator(".mail-flight")).toHaveCSS("animation-play-state", "paused");
  await page.locator(".contact-link").click();
  await expect(city).toBeInViewport();
  await expect(city.locator(".mail-flight")).toHaveCSS("animation-play-state", "running");
  const previous = await city.locator(".mail-flight").evaluate((el) => getComputedStyle(el).transform);
  await expect
    .poll(() => city.locator(".mail-flight").evaluate((el) => getComputedStyle(el).transform))
    .not.toEqual(previous);
  await page.emulateMedia({ reducedMotion: "reduce" });
  await expect(city.locator(".mail-flight")).toHaveCSS("animation-name", "none");
  await expect(page.locator("textarea")).toBeEditable();
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
});

test("Orbit Hop supports touch, keyboard, pause and replay", async ({ page, isMobile }) => {
  await page.goto("/");
  await page.locator(".arcade-launch").click();
  const field = page.locator(".orbit-field");
  await expect(field).toBeFocused();
  if (isMobile) await field.tap();
  else await page.keyboard.press("Space");
  await expect(field).toHaveAttribute("data-mode", "playing");
  await expect(page.locator(".orbit-score")).toContainText("1 / 12");
  if (isMobile) await field.tap();
  else await page.keyboard.press("Space");
  await expect(page.locator(".orbit-score")).toContainText("2 / 12");
  await page.getByRole("button", { name: "Pause game" }).click();
  await expect(field).toHaveAttribute("data-mode", "paused");
  await page.locator(".orbit-action").click();
  await expect(field).toHaveAttribute("data-mode", "playing");
  await page.evaluate(() => window.dispatchEvent(new Event("blur")));
  await expect(field).toHaveAttribute("data-mode", "paused");
  await page.getByRole("button", { name: "Cache Match" }).click();
  await expect(field).toHaveCount(0);
  await page.getByRole("button", { name: "Orbit Hop" }).click();
  await expect(field).toHaveAttribute("data-mode", "ready");
  await page.keyboard.press("Escape");
  await expect(page.locator(".arcade-launch")).toBeFocused();
});
