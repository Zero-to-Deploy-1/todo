import { test, expect } from "@playwright/test";

test.describe("TaskFlow ToDo App E2E", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto("/");
  });

  test("loads dashboard with initial tasks", async ({ page }) => {
    await expect(page.getByText("TaskFlow")).toBeVisible();
    await expect(page.getByText("Good morning, Alex")).toBeVisible();
    await expect(page.getByText("Review Q3 Marketing Deck")).toBeVisible();
    await expect(page.getByText("Design System Review")).toBeVisible();
  });

  test("creates a new task", async ({ page }) => {
    // Open create modal
    await page.getByRole("button", { name: "New Task" }).first().click();

    // Fill form
    await page.getByPlaceholder("e.g. Design System Review").fill("E2E Test Task");
    await page.getByPlaceholder("Add details...").fill("Created automatically by Playwright");
    await page.getByRole("button", { name: "Create Task" }).click();

    // Check task appears
    await expect(page.getByText("E2E Test Task")).toBeVisible();
  });

  test("toggles task complete status", async ({ page }) => {
    const firstCheckbox = page.locator(".custom-checkbox").first();
    await firstCheckbox.click();
    await expect(page.getByText("Today's Progress")).toBeVisible();
  });

  test("switches between views (Tasks, Calendar, Completed)", async ({ page }) => {
    // Switch to Calendar
    await page.getByRole("button", { name: "Calendar" }).click();
    await expect(page.getByText("August 2026")).toBeVisible();

    // Switch to Completed
    await page.getByRole("button", { name: "Completed" }).click();
    await expect(page.getByText("Completed Tasks")).toBeVisible();

    // Switch back to Tasks
    await page.getByRole("button", { name: "Tasks", exact: true }).click();
    await expect(page.getByText("Active Tasks")).toBeVisible();
  });

  test("opens detail drawer and adds subtask", async ({ page }) => {
    // Click on a task card
    await page.getByText("Design System Review").first().click();

    // Verify drawer opened
    await expect(page.getByText("Subtasks")).toBeVisible();

    // Add subtask
    await page.getByPlaceholder("Add a new subtask...").fill("New Playwright Subtask");
    await page.getByRole("button", { name: "Add", exact: true }).click();

    // Verify subtask visible
    await expect(page.getByText("New Playwright Subtask")).toBeVisible();
  });
});
