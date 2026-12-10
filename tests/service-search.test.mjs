import assert from "node:assert/strict";
import test from "node:test";
import { normalizeSearch, searchServices, similarity } from "../src/utils/serviceSearch.js";

// A trimmed snapshot of the real catalogue shapes: brand names (Botulax,
// Juvederm) live under human category names (Ботулинотерапия, Филлеры),
// which is exactly why search must consider both fields.
const categoryNames = { 1: "Ботулинотерапия", 2: "Массаж лица", 3: "Филлеры", 4: "Чистка лица" };
const services = [
  { id: 1, category_id: 1, title: "Botox" },
  { id: 2, category_id: 1, title: "Релатокс" },
  { id: 3, category_id: 2, title: "Лимфодренажный массаж лица" },
  { id: 4, category_id: 2, title: "Массаж лица экспресс" },
  { id: 5, category_id: 3, title: "Juvederm Volbella" },
  { id: 6, category_id: 4, title: "Ультразвуковая чистка лица" },
];

const ids = (rows) => rows.map((row) => row.id);

test("normalizeSearch lowercases, folds ё and strips punctuation", () => {
  assert.equal(normalizeSearch("  Пилинг, Ёлки!!  "), "пилинг елки");
  assert.equal(normalizeSearch(undefined), "");
  assert.equal(normalizeSearch(null), "");
});

test("empty query returns every service untouched", () => {
  assert.equal(searchServices(services, categoryNames, "   ").length, services.length);
  assert.equal(searchServices(services, categoryNames, ""), services);
});

test("matches the service title", () => {
  assert.deepEqual(ids(searchServices(services, categoryNames, "чистка")), [6]);
  assert.deepEqual(ids(searchServices(services, categoryNames, "juvederm")), [5]);
});

test("matches the category name so brand-only rows are findable", () => {
  assert.deepEqual(ids(searchServices(services, categoryNames, "ботулин")).sort(), [1, 2]);
  assert.deepEqual(ids(searchServices(services, categoryNames, "филлеры")), [5]);
});

test("bigram fuzzy does not bridge brand synonyms or Cyrillic-to-Latin", () => {
  // "ботокс" (Cyrillic) and the brand "Botox" (Latin) share no bigrams, so the
  // fallback correctly stays empty rather than pretending to understand synonyms.
  assert.deepEqual(searchServices(services, categoryNames, "ботокс"), []);
  // A Latin typo of a Latin brand is a real near-miss and does match.
  assert.deepEqual(ids(searchServices(services, categoryNames, "botoks")), [1]);
});

test("catches a common typo through the bigram fallback", () => {
  const result = ids(searchServices(services, categoryNames, "масаж")).sort();
  assert.deepEqual(result, [3, 4]);
});

test("gibberish matches nothing instead of everything", () => {
  assert.deepEqual(searchServices(services, categoryNames, "фывап"), []);
  assert.deepEqual(searchServices(services, categoryNames, "qwerty"), []);
  // Short gibberish must not fuzzy-match either.
  assert.deepEqual(searchServices(services, categoryNames, "зз"), []);
});

test("substring hits win and are not diluted by the fallback", () => {
  // "массаж" has two direct title hits, so no fuzzy noise is appended.
  assert.deepEqual(ids(searchServices(services, categoryNames, "массаж")).sort(), [3, 4]);
});

test("similarity is symmetrical and bounded", () => {
  assert.equal(similarity("массаж", "массаж"), 1);
  assert.equal(similarity("массаж", "масаж"), similarity("масаж", "массаж"));
  assert.ok(similarity("массаж", "чистка") < 0.3);
  assert.ok(similarity("массаж", "масаж") > 0.6);
});
