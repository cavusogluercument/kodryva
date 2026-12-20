import { chromium } from "playwright";
import fs from "node:fs/promises";

const browser = await chromium.launch({ headless: true });
const page = await browser.newPage({ viewport: { width: 1440, height: 1000 }, deviceScaleFactor: 1 });
const pageErrors = [];
page.on("pageerror", error => pageErrors.push(error.message));

try {
  await fs.mkdir("artifacts", { recursive: true });
  await fs.mkdir("artifacts/modules", { recursive: true });
  await fs.mkdir("artifacts/stages", { recursive: true });
  await page.goto("http://127.0.0.1:4173/playground/", { waitUntil: "domcontentloaded" });
  await page.locator("#stage-lesson-content").waitFor({ state: "visible" });
  await page.locator(".account-panel").waitFor({ state: "visible" });
  await page.waitForFunction(() => {
    const status = document.querySelector("#account-status")?.innerText || "";
    return status.includes("You are signed out") || status.includes("Signed in as");
  }, null, { timeout: 15000 });
  if (await page.locator("#account-email").isDisabled()) {
    throw new Error("Account form should be available when Supabase is configured.");
  }
  await page.waitForFunction(() => {
    const button = document.querySelector("#run-stage-challenge");
    return button && !button.disabled;
  }, null, { timeout: 120000 });

  // Exercise the five original OOP missions end-to-end, including code checks and quizzes.
  const missionAnswers = { classes: 0, inheritance: 1, composition: 1, polymorphism: 0, encapsulation: 2 };
  for (const [mission, answer] of Object.entries(missionAnswers)) {
    await page.locator("#lesson-select").selectOption(mission);
    await page.locator("#run-button").click();
    await page.getByText("Code checks passed! Answer the concept question to complete this mission and earn XP.").waitFor({ timeout: 30000 });
    await page.locator(`input[name="mission-answer"][value="${answer}"]`).check();
    await page.locator("#quiz-submit").click();
    await page.getByText(/Mission complete!/).waitFor({ timeout: 10000 });
  }
  const missionProgress = await page.locator("#mission-total").innerText();
  if (missionProgress !== "5 / 5 missions") {
    throw new Error(`Expected all five OOP missions to complete, found: ${missionProgress}`);
  }

  if (!(await page.locator("#dashboard-badges").innerText()).includes("Mission master")) throw new Error("Dashboard mission badge missing");
  if (!(await page.locator("#dashboard-certificate").isDisabled())) throw new Error("Certificate unlocked prematurely");
  await page.locator("#student-dashboard").screenshot({path:"artifacts/academy-dashboard.png"});
  await page.screenshot({ path: "artifacts/academy-home-desktop.png", fullPage: true });
  await page.waitForFunction(() => (document.querySelector("#runtime-status")?.innerText || "").includes("Python ready"), null, { timeout: 120000 });
  await page.locator("#code-editor").fill("value = 7\nprint(value)\n");
  await page.locator("#debug-start").click();
  await page.waitForFunction(() => !document.querySelector("#debug-start").disabled, null, { timeout: 30000 });
  if (!(await page.locator("#debug-counter").innerText()).includes("Step 1 /")) {
    throw new Error("Debugger did not capture Python frames: " + await page.locator("#debug-status").innerText() + " | " + await page.locator("#debug-current-line").innerText());
  }
  await page.locator("#debug-next").click();
  if (!(await page.locator("#debug-counter").innerText()).includes("Step 2 /")) throw new Error("Debugger next navigation failed.");
  if (!(await page.locator("#debug-variables").innerText()).includes("7")) throw new Error("Expected traced variable value 7");
  await page.locator("#debug-prev").click();
  if (!(await page.locator("#debug-counter").innerText()).includes("Step 1 /")) throw new Error("Debugger previous navigation failed.");
  await page.locator("#memory-objects .memory-object").first().waitFor({ state: "visible" });
  if (!(await page.locator("#memory-progress").innerText()).startsWith("1 /")) throw new Error("Memory visualizer did not initialize.");
  await page.locator("#memory-next").click();
  if (!(await page.locator("#memory-progress").innerText()).startsWith("2 /")) throw new Error("Memory visualizer next step failed.");
  await page.locator("#memory-prev").click();
  if (!(await page.locator("#memory-progress").innerText()).startsWith("1 /")) throw new Error("Memory visualizer previous step failed.");
  await page.locator("#uml-svg rect").first().waitFor({ state: "attached" });
  for (const concept of ["class", "inheritance", "composition", "polymorphism", "encapsulation"]) {
    await page.locator('.uml-tab[data-diagram="' + concept + '"]').click();
    if (!(await page.locator("#uml-svg").getAttribute("aria-label"))) throw new Error("UML diagram missing accessible label: " + concept);
    if ((await page.locator("#uml-svg rect").count()) === 0) throw new Error("UML diagram has no class nodes: " + concept);
    if (!(await page.locator("#uml-explanation").innerText()).trim()) throw new Error("UML diagram explanation missing: " + concept);
  }
  const walkthrough = page.locator("#walkthrough-progress");
  await walkthrough.waitFor({ state: "visible" });
  if (!(await walkthrough.innerText()).startsWith("Line 1 of")) throw new Error("Code walkthrough did not initialize.");
  await page.locator("#walkthrough-next").click();
  if (!(await walkthrough.innerText()).startsWith("Line 2 of")) throw new Error("Code walkthrough next control failed.");
  await page.locator("#walkthrough-prev").click();
  if (!(await walkthrough.innerText()).startsWith("Line 1 of")) throw new Error("Code walkthrough previous control failed.");

  const worlds = page.locator("#world-list .world-button");
  if (await worlds.count() !== 5) throw new Error("Expected five curriculum worlds.");
  let checkedStages = 0;
  for (let worldIndex = 0; worldIndex < 5; worldIndex += 1) {
    await worlds.nth(worldIndex).click();
    const worldName = (await page.locator("#world-title").innerText()).trim();
    const worldSlug = worldName.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
    await page.locator(".stage-browser").screenshot({ path: "artifacts/modules/world-" + (worldIndex + 1) + "-" + worldSlug + ".png" });
    const stages = page.locator("#stage-list .stage-button");
    if (await stages.count() !== 10) throw new Error(`World ${worldIndex + 1} must contain ten stages.`);
    for (let stageIndex = 0; stageIndex < 10; stageIndex += 1) {
      await stages.nth(stageIndex).click();
      await page.locator("#stage-lesson-content").waitFor({ state: "visible" });
      if (await page.locator("#load-stage-challenge").isDisabled()) {
        throw new Error(`Stage ${checkedStages + 1} has no loadable coding challenge.`);
      }
      if (!(await page.locator("#lesson-explanation").innerText()).trim()) {
        throw new Error(`Stage ${checkedStages + 1} has no lesson explanation.`);
      }
      const stageTitle = (await page.locator("#stage-title").innerText()).trim();
      const stageSlug = stageTitle.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
      await page.locator(".stage-detail").screenshot({
        path: "artifacts/stages/stage-" + String(checkedStages + 1).padStart(2, "0") + "-" + stageSlug + ".png"
      });
      checkedStages += 1;
    }
  }
  if (checkedStages !== 50) throw new Error(`Expected 50 interactive stages, found ${checkedStages}.`);
  const stageShots = await fs.readdir("artifacts/stages");
  const worldShots = await fs.readdir("artifacts/modules");
  if (stageShots.length !== 50 || worldShots.length !== 5) {
    throw new Error(`Expected 50 stage and 5 world screenshots; found ${stageShots.length} and ${worldShots.length}.`);
  }

  await page.locator("#world-list .world-button").nth(4).click();
  await page.locator("#stage-list .stage-button").nth(9).click();
  await page.locator("#load-stage-challenge").click();
  const solution = `from dataclasses import dataclass
@dataclass(frozen=True)
class Product:
    sku: str
    name: str
    price: float
@dataclass
class CartItem:
    product: Product
    quantity: int
    def subtotal(self):
        if self.quantity <= 0 or self.product.price <= 0:
            raise ValueError("Price and quantity must be positive")
        return self.product.price * self.quantity
class Cart:
    def __init__(self): self.items = []
    def add(self, product, quantity): self.items.append(CartItem(product, quantity))
    @property
    def total(self): return sum(item.subtotal() for item in self.items)
class FakeGateway:
    def charge(self, amount): return amount > 0
class CheckoutService:
    def __init__(self, gateway): self.gateway = gateway
    def checkout(self, cart):
        if cart.total <= 0: raise ValueError("Cart is empty")
        return self.gateway.charge(cart.total)
cart = Cart()
cart.add(Product("A1", "Book", 12.5), 2)
result = CheckoutService(FakeGateway()).checkout(cart)`;
  await page.locator("#code-editor").fill(solution);
  await page.locator("#run-stage-challenge").click();
  await page.getByText(/Challenge passed!/).waitFor({ timeout: 30000 });
  await page.locator('input[name="stage-lesson-answer"][value="0"]').check();
  await page.locator("#lesson-check").click();
  await page.locator("#mark-stage-complete").waitFor({ state: "visible" });
  if (await page.locator("#mark-stage-complete").isDisabled()) {
    throw new Error("Stage completion should unlock after both assessments pass.");
  }
  await page.screenshot({ path: "artifacts/academy-curriculum-desktop.png", fullPage: true });
  await page.locator("#mark-stage-complete").click();
  if (!(await page.locator("#dashboard-summary").innerText()).includes("1 / 50")) throw new Error("Dashboard stage progress missing");
  const saved = await page.evaluate(() => JSON.parse(localStorage.getItem("python-oop-academy-stage-progress-v1") || "[]"));
  if (!saved.includes(50)) throw new Error("Completed stage 50 was not saved to localStorage.");
  await page.reload({ waitUntil: "domcontentloaded" });
  await page.locator("#world-list .world-button").nth(4).click();
  if (!(await page.locator("#stage-list .stage-button").nth(9).innerText()).includes("✓")) {
    throw new Error("Completed stage marker did not survive a reload.");
  }

  await page.setViewportSize({ width: 390, height: 844 });
  await page.screenshot({ path: "artifacts/academy-curriculum-mobile.png", fullPage: true });
  const dimensions = await page.evaluate(() => ({
    viewport: document.documentElement.clientWidth,
    page: document.documentElement.scrollWidth
  }));
  if (dimensions.page > dimensions.viewport + 1) {
    throw new Error(`Mobile layout overflows horizontally: ${JSON.stringify(dimensions)}`);
  }
  if (pageErrors.length) throw new Error(`Browser runtime errors: ${pageErrors.join(" | ")}`);

  console.log(`PASS: ${checkedStages} interactive stages rendered; generated ${stageShots.length} stage and ${worldShots.length} world screenshots; capstone executed; quiz, completion, persistence, reload and mobile layout verified.`);
} finally {
  await browser.close();
}
