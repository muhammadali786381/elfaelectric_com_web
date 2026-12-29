import assert from "node:assert/strict";
import { test } from "node:test";
import {
  FINANCING_PROVIDERS,
  burjEv125Plans,
  defaultFinancingSelection,
  formatFinancingAmount,
  wavetecEv125Plans,
  womenEv125Plans,
} from "./financing-plans";
import { wavetecScootyPlans, womenScootyPlans } from "./scooty-financing-plans";

test("women and wavetec bike and scooty plans match supplied numbers and totals", () => {
  assert.deepEqual(Object.values(womenEv125Plans), [
    { downPayment: 45000, monthly: 16000, months: 24, total: 429000 },
    { downPayment: 45000, monthly: 29800, months: 12, total: 402600 },
  ]);
  assert.deepEqual(Object.values(womenScootyPlans), [
    { downPayment: 30000, monthly: 11000, months: 24, total: 294000 },
    { downPayment: 30000, monthly: 20000, months: 12, total: 270000 },
  ]);
  assert.deepEqual(Object.values(wavetecEv125Plans), [
    { downPayment: 55000, monthly: 16000, months: 24, total: 439000 },
    { downPayment: 55000, monthly: 29800, months: 12, total: 412600 },
  ]);
  assert.deepEqual(Object.values(wavetecScootyPlans), [
    { downPayment: 40000, monthly: 11000, months: 24, total: 304000 },
    { downPayment: 40000, monthly: 20000, months: 12, total: 280000 },
  ]);
  for (const plan of [
    ...Object.values(womenEv125Plans),
    ...Object.values(womenScootyPlans),
    ...Object.values(wavetecEv125Plans),
    ...Object.values(wavetecScootyPlans),
  ]) {
    assert.equal(plan.total, plan.downPayment + plan.monthly * plan.months);
  }
  assert.equal(defaultFinancingSelection("women").plan, "1");
  assert.equal(defaultFinancingSelection("wavetec").plan, "1");
});

test("Burj uses the published total rather than multiplying rounded installments", () => {
  const plan = burjEv125Plans[12].A;
  assert.equal(formatFinancingAmount(plan.total), "Rs. 348,703");
  assert.notEqual(Math.round(plan.total), Math.round(plan.downPayment) + Math.round(plan.monthly) * plan.months);
});

test("Burj zero-markup down payment and installment vary with the term", () => {
  const short = burjEv125Plans[12].D;
  const long = burjEv125Plans[36].D;
  assert.equal(formatFinancingAmount(short.downPayment), "Rs. 78,401");
  assert.equal(formatFinancingAmount(long.downPayment), "Rs. 242,401");
  assert.equal(formatFinancingAmount(long.monthly), "Rs. 2,946");
  assert.equal(formatFinancingAmount(long.total), "Rs. 348,462");
});

test("provider changes start with a valid plan and provider-specific defaults", () => {
  assert.equal(defaultFinancingSelection("burj").plan, "A");
  assert.equal(defaultFinancingSelection("wasl").plan, "1");
  assert.equal(defaultFinancingSelection("wasl").region, "sindh");
  assert.equal(defaultFinancingSelection("qist-baazar").plan, "1");
  assert.equal(defaultFinancingSelection("asaan-ghar").plan, "1");
  assert.equal(defaultFinancingSelection("women").plan, "1");
  assert.equal(defaultFinancingSelection("wavetec").plan, "1");
});

test("available providers include women and wavetec and exclude TMF", () => {
  assert.deepEqual(FINANCING_PROVIDERS.map(provider => provider.id), [
    "asaan-ghar", "qist-baazar", "wasl", "burj", "women", "wavetec",
  ]);
  assert.equal(FINANCING_PROVIDERS.find(provider => provider.id === "women")?.label, "WOMEN");
  assert.equal(FINANCING_PROVIDERS.find(provider => provider.id === "wavetec")?.label, "WAVETEC");
});
