import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { getTranslations, LOCALES } from "../lib/i18n";
import { cn } from "../lib/utils";

describe("Utility & i18n unit tests", () => {
  it("cn merges class names properly", () => {
    const res = cn("px-2 py-1", "bg-blue-500", { "text-white": true, hidden: false });
    assert.equal(res, "px-2 py-1 bg-blue-500 text-white");
  });

  it("cn handles tailwind conflicts by taking the latter", () => {
    const res = cn("p-4", "p-2");
    assert.equal(res, "p-2");
  });

  it("i18n returns all 5 supported locales", () => {
    assert.equal(LOCALES.length, 5);
    const codes = LOCALES.map((l) => l.code);
    assert.deepEqual(codes, ["id", "en", "zh", "ja", "es"]);
  });

  it("getTranslations provides exact keys across languages", () => {
    const en = getTranslations("en");
    const id = getTranslations("id");
    const zh = getTranslations("zh");

    assert.equal(en.appName, "TaskFlow");
    assert.equal(id.appName, "TaskFlow");
    assert.equal(zh.appName, "TaskFlow");

    assert.equal(en.newTask, "New Task");
    assert.equal(id.newTask, "Tugas Baru");
    assert.equal(zh.newTask, "新建任务");
  });

  it("fallback to english for unknown locale", () => {
    // @ts-expect-error test invalid locale
    const fallback = getTranslations("fr");
    assert.equal(fallback.newTask, "New Task");
  });
});
