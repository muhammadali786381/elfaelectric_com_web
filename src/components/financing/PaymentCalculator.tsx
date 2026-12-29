"use client";

import { useMemo, useState } from "react";
import { waslEv125Regions, type WaslEv125Region } from "@/data/wasl-ev125-plans";
import {
  burjScootyPlans,
  waslScootyRegions,
  wavetecScootyPlans,
  womenScootyPlans,
} from "@/data/scooty-financing-plans";
import {
  BURJ_TERMS,
  FINANCING_PROVIDERS as PROVIDERS,
  burjEv125Plans,
  defaultFinancingSelection,
  formatFinancingAmount as formatRs,
  wavetecEv125Plans,
  womenEv125Plans,
  type BurjPlan,
  type BurjTerm,
  type FinancingNumbers as PlanNumbers,
  type FinancingSelection,
  type ProviderId,
} from "@/data/financing-plans";

/** Scraped from https://elfaelectric.com/financing-partners/ Payment Calculator */
const PLAN_DATA: Record<
  Exclude<ProviderId, "wasl" | "burj" | "women" | "wavetec">,
  Record<string, PlanNumbers>
> = {
  "asaan-ghar": {
    "1": { downPayment: 52268, monthly: 17646, months: 24, total: 475772 },
    "2": { downPayment: 52268, monthly: 21535, months: 18, total: 439898 },
    "3": { downPayment: 52268, monthly: 29607, months: 12, total: 407552 },
    "4": { downPayment: 52268, monthly: 49364, months: 6, total: 348452 },
  },
  "qist-baazar": {
    "1": { downPayment: 99900, monthly: 14000, months: 24, total: 435900 },
    "2": { downPayment: 99900, monthly: 17400, months: 18, total: 413100 },
    "3": { downPayment: 87900, monthly: 24000, months: 12, total: 375900 },
  },

};

const selectClass =
  "font-roboto h-14 w-full cursor-pointer rounded-xl border border-white/10 bg-black/40 px-4 text-[15px] font-medium text-white outline-none focus:border-brand-primary focus:ring-1 focus:ring-brand-primary transition-colors hover:border-white/20";

export default function PaymentCalculator({ product = "ev-125", initialSelection }: {
  product?: "ev-125" | "ev-1";
  initialSelection?: FinancingSelection;
}) {
  const [selection, onChange] = useState<FinancingSelection>(() => initialSelection ?? defaultFinancingSelection(product === "ev-1" ? "wasl" : "asaan-ghar"));
  const providers = PROVIDERS.filter(({ id }) => {
    return (
      product === "ev-125" ||
      id === "wasl" ||
      id === "burj" ||
      id === "women" ||
      id === "wavetec"
    );
  });
  const waslRegions = product === "ev-1" ? waslScootyRegions : waslEv125Regions;
  const burjPlans = product === "ev-1" ? burjScootyPlans : burjEv125Plans;
  const womenPlans = product === "ev-1" ? womenScootyPlans : womenEv125Plans;
  const wavetecPlans = product === "ev-1" ? wavetecScootyPlans : wavetecEv125Plans;
  const onProviderChange = (provider: ProviderId) => onChange(defaultFinancingSelection(provider));
  const { provider, plan, region, burjTerm } = selection;
  const waslRegion = waslRegions.find(item => item.id === region)!;

  const planIds = useMemo(() => {
    if (provider === "women") return Object.keys(womenPlans);
    if (provider === "wavetec") return Object.keys(wavetecPlans);
    if (provider === "burj") return BURJ_TERMS.map(String);
    if (provider === "wasl") return waslRegion.plans.map(item => item.id);
    return Object.keys(PLAN_DATA[provider]);
  }, [provider, waslRegion, womenPlans, wavetecPlans]);

  const summary = useMemo((): PlanNumbers | null => {
    if (provider === "women") return womenPlans[plan] ?? null;
    if (provider === "wavetec") return wavetecPlans[plan] ?? null;
    if (provider === "burj") return burjPlans[burjTerm][plan as BurjPlan] ?? null;
    if (provider === "wasl") {
      const numbers = waslRegion.plans.find(item => item.id === plan);
      return numbers ? { ...numbers, total: numbers.downPayment + numbers.monthly * numbers.months } : null;
    }
    return PLAN_DATA[provider][plan] ?? null;
  }, [provider, plan, waslRegion, burjTerm, burjPlans, womenPlans, wavetecPlans]);

  const cards = summary
    ? [
      { label: "Down Payment", value: formatRs(summary.downPayment) },
      { label: "Monthly Payment", value: formatRs(summary.monthly) },
      { label: "Payment Period", value: `${summary.months} Months` },
      ...(summary.total !== undefined ? [{ label: "Total Amount", value: formatRs(summary.total) }] : []),
    ]
    : [];

  return (
    <section className="bg-[#050505] pt-8 pb-10 lg:pt-10 lg:pb-12">
      <div className="relative z-10 mx-auto w-full max-w-[1200px] px-4 sm:px-6">
      <div
        className="relative rounded-[24px] border border-white/10 bg-[#080808]/80    backdrop-blur-2xl p-8 sm:p-12 shadow-[0_20px_40px_rgba(0,0,0,0.5),inset_0_1px_0_rgba(255,255,255,0.05)] overflow-hidden"
      >
        <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-brand-primary/40 to-transparent" />

        <h2 className="font-montserrat mb-8 text-center text-[32px] sm:text-[40px] font-black uppercase italic tracking-tight text-white">
          Payment <span className="text-brand-primary">Calculator</span>
        </h2>

        <div className="mb-8 grid grid-cols-1 gap-6 sm:grid-cols-2 sm:gap-6">
          <label className="flex flex-col gap-2">
            <span className="font-roboto text-[13px] font-medium text-white/60 uppercase tracking-widest">
              Select Provider
            </span>
            <select
              value={provider}
              onChange={(e) => onProviderChange(e.target.value as ProviderId)}
              className={selectClass}
              aria-label="Select Provider"
            >
              {providers.map((p) => (
                <option key={p.id} value={p.id} className="bg-black text-white">
                  {p.label}
                </option>
              ))}
            </select>
          </label>

          <label className="flex flex-col gap-2">
            <span className="font-roboto text-[13px] font-medium text-white/60 uppercase tracking-widest">
              {provider === "burj" ? "Select Tenure" : "Select Plan"}
            </span>
            <select
              value={provider === "burj" ? burjTerm : plan}
              onChange={(e) => onChange(provider === "burj"
                ? { ...selection, burjTerm: Number(e.target.value) as BurjTerm }
                : { ...selection, plan: e.target.value })}
              className={selectClass}
              aria-label={provider === "burj" ? "Select Tenure" : "Select Plan"}
            >
              {planIds.map((id) => (
                <option key={id} value={id} className="bg-black text-white">
                  {provider === "burj" ? `${id} Months`
                    : provider === "women" ? `${womenPlans[id].months} Months`
                    : provider === "wavetec" ? `${wavetecPlans[id].months} Months`
                    : provider === "wasl" ? `${waslRegion.plans.find(item => item.id === id)!.months} Months`
                    : `Plan ${id}`}
                </option>
              ))}
            </select>
          </label>

          {provider === "wasl" && (
            <label className="flex w-full flex-col gap-2">
              <span className="font-roboto text-[13px] font-medium text-white/60 uppercase tracking-widest">
                Province
              </span>
              <select
                value={region}
                onChange={(event) => onChange({ ...selection, region: event.target.value as WaslEv125Region })}
                className={selectClass}
                aria-label="Province"
              >
                {waslRegions.map(item => (
                  <option key={item.id} value={item.id} className="bg-black text-white">{item.name}</option>
                ))}
              </select>
            </label>
          )}

          {provider === "burj" && (
            <label className="flex w-full flex-col gap-2">
              <span className="font-roboto text-[13px] font-medium text-white/60 uppercase tracking-widest">
                BURJ Plan
              </span>
              <select value={plan} onChange={(event) => onChange({ ...selection, plan: event.target.value })}
                className={selectClass} aria-label="BURJ Plan">
                {Object.keys(burjPlans[burjTerm]).map(id => (
                  <option key={id} value={id} className="bg-black text-white">Plan {id}</option>
                ))}
              </select>
            </label>
          )}
        </div>

        <div className="border-t border-white/10 pt-8 mt-4">
          <h3 className="font-montserrat mb-6 text-center text-[18px] font-semibold text-white/80 uppercase tracking-widest sm:text-[20px]">
            Payment Summary
          </h3>

          <div className={`grid grid-cols-1 gap-4 sm:grid-cols-2 ${cards.length === 3 ? "lg:grid-cols-3" : "lg:grid-cols-4"}`}>
            {cards.map((card) => (
              <div
                key={card.label}
                className="flex flex-col items-center justify-center rounded-[16px] border border-white/10 bg-white/5 p-6 shadow-lg backdrop-blur-sm transition-all hover:bg-white/10 hover:-translate-y-1"
              >
                <div className="font-montserrat text-[24px] sm:text-[26px] font-bold text-brand-primary text-center leading-tight">
                  {card.value}
                </div>
                <div className="font-roboto mt-3 text-[12px] font-medium text-white/50 uppercase tracking-wider text-center">
                  {card.label}
                </div>
              </div>
            ))}
          </div>
        </div>
        </div>
      </div>
    </section>
  );
}
