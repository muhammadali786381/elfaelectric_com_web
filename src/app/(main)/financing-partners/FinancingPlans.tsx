"use client";

import { useMemo, useState } from "react";
import Script from "next/script";
import { Check, MapPin, Phone, Headphones, Mail } from "lucide-react";
import FlipButton from "@/components/ui/FlipButton";
import { FadeIn } from "@/components/motion/FadeIn";
import PaymentCalculator from "@/components/financing/PaymentCalculator";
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
  type BurjTerm,
  type FinancingSelection,
  type ProviderId,
} from "@/data/financing-plans";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

const selectTriggerClass =
  "font-roboto mb-10 h-14 w-full rounded-xl border border-brand-primary/50 bg-black/40 px-4 text-[15px] font-medium text-white shadow-none hover:border-brand-primary hover:bg-black/50 focus-visible:border-brand-primary focus-visible:ring-brand-primary/40 data-[size=default]:h-14 dark:bg-black/40 dark:hover:bg-black/50 [&_svg]:text-white/60";

const selectItemClass =
  "font-roboto cursor-pointer rounded-lg py-2.5 pl-3 text-[15px] !text-white focus:bg-brand-primary/20 focus:!text-white focus:**:!text-white data-highlighted:bg-brand-primary/20 data-highlighted:!text-white data-highlighted:**:!text-white";

type Detail = { label: string; value: string };

type Plan = {
  id: string;
  title: string;
  months: number;
  badge?: string;
  details: Detail[];
  perMonth: number;
  downPayment: number;
  total: number;
};

const burjPlans: Plan[] = BURJ_TERMS.flatMap(term =>
  Object.entries(burjEv125Plans[term]).map(([id, numbers]) => ({
    id: `${term}-${id.toLowerCase()}`,
    title: id === "D" ? "Plan D (0% Mark-up)" : `Plan ${id}`,
    months: numbers.months,
    downPayment: numbers.downPayment,
    perMonth: numbers.monthly,
    total: numbers.total,
    details: [
      { label: "Down Payment", value: formatRs(numbers.downPayment) },
      { label: "Monthly Installment", value: formatRs(numbers.monthly) },
      { label: "Total Months", value: String(numbers.months) },
    ],
  })),
);

/** Scraped from https://elfaelectric.com/financing-partners/ */
const ev125Plans: Record<Exclude<ProviderId, "wasl" | "burj">, Plan[]> = {
  women: Object.entries(womenEv125Plans).map(([id, numbers]) => ({
    id,
    title: `Plan ${id}`,
    months: numbers.months,
    downPayment: numbers.downPayment,
    perMonth: numbers.monthly,
    total: numbers.total,
    details: [{ label: "Down Payment", value: formatRs(numbers.downPayment) }],
  })),
  wavetec: Object.entries(wavetecEv125Plans).map(([id, numbers]) => ({
    id,
    title: `Plan ${id}`,
    months: numbers.months,
    downPayment: numbers.downPayment,
    perMonth: numbers.monthly,
    total: numbers.total,
    details: [{ label: "Down Payment", value: formatRs(numbers.downPayment) }],
  })),
  "asaan-ghar": [
    {
      id: "1",
      title: "Plan 1",
      months: 24,
      downPayment: 52268,
      perMonth: 17646,
      total: 475772,
      details: [
        { label: "Down Payment", value: "Rs. 52,268" },
        { label: "Financing Amount", value: "Rs. 2,96,183" },
        { label: "Monthly Installment", value: "Rs. 17,646" },
        { label: "Total Months", value: "24" },
      ],
    },
    {
      id: "2",
      title: "Plan 2",
      months: 18,
      downPayment: 52268,
      perMonth: 21535,
      total: 439898,
      details: [
        { label: "Down Payment", value: "Rs. 52,268" },
        { label: "Financing Amount", value: "Rs. 2,96,183" },
        { label: "Monthly Installment", value: "Rs. 21,535" },
        { label: "Total Months", value: "18" },
      ],
    },
    {
      id: "3",
      title: "Plan 3",
      months: 12,
      downPayment: 52268,
      perMonth: 29607,
      total: 407552,
      details: [
        { label: "Down Payment", value: "Rs. 52,268" },
        { label: "Financing Amount", value: "Rs. 2,96,183" },
        { label: "Monthly Installment", value: "Rs. 29,607" },
        { label: "Total Months", value: "12" },
      ],
    },
    {
      id: "4",
      title: "Plan 4",
      months: 6,
      downPayment: 52268,
      perMonth: 49364,
      total: 348452,
      details: [
        { label: "Down Payment", value: "Rs. 52,268" },
        { label: "Financing Amount", value: "Rs. 2,96,183" },
        { label: "Monthly Installment", value: "Rs. 49,364" },
        { label: "Total Months", value: "6" },
      ],
    },
  ],
  "qist-baazar": [
    {
      id: "1",
      title: "Plan 1",
      months: 24,
      downPayment: 99900,
      perMonth: 14000,
      total: 435900,
      details: [
        { label: "Down Payment", value: "Rs. 99,900" },
        { label: "Monthly Installment", value: "Rs. 14,000" },
        { label: "Total Months", value: "24" },
      ],
    },
    {
      id: "2",
      title: "Plan 2",
      months: 18,
      downPayment: 99900,
      perMonth: 17400,
      total: 413100,
      details: [
        { label: "Down Payment", value: "Rs. 99,900" },
        { label: "Monthly Installment", value: "Rs. 17,400" },
        { label: "Total Months", value: "18" },
      ],
    },
    {
      id: "3",
      title: "Plan 3",
      months: 12,
      downPayment: 87900,
      perMonth: 24000,
      total: 375900,
      details: [
        { label: "Down Payment", value: "Rs. 87,900" },
        { label: "Monthly Installment", value: "Rs. 24,000" },
        { label: "Total Months", value: "12" },
      ],
    },
  ],
};

const waslRegionalPlans = waslEv125Regions.map(region => ({
  ...region,
  plans: region.plans.map(plan => ({
    id: plan.id,
    title: `Plan ${plan.id}`,
    months: plan.months,
    downPayment: plan.downPayment,
    perMonth: plan.monthly,
    total: 0, // No total cost was supplied; the card omits this row.
    details: [{ label: "Down Payment", value: formatRs(plan.downPayment) }],
  } satisfies Plan)),
}));

const burjScootyPlanList: Plan[] = BURJ_TERMS.flatMap(term =>
  Object.entries(burjScootyPlans[term]).map(([id, numbers]) => ({
    id: `${term}-${id.toLowerCase()}`,
    title: id === "D" ? "Plan D (0% Mark-up)" : `Plan ${id}`,
    months: numbers.months,
    downPayment: numbers.downPayment,
    perMonth: numbers.monthly,
    total: numbers.total,
    details: [
      { label: "Down Payment", value: formatRs(numbers.downPayment) },
      { label: "Monthly Installment", value: formatRs(numbers.monthly) },
      { label: "Total Months", value: String(numbers.months) },
    ],
  })),
);

const waslScootyRegionalPlans = waslScootyRegions.map(region => ({
  ...region,
  plans: region.plans.map(plan => ({
    id: plan.id,
    title: `Plan ${plan.id}`,
    months: plan.months,
    downPayment: plan.downPayment,
    perMonth: plan.monthly,
    total: 0,
    details: [{ label: "Down Payment", value: formatRs(plan.downPayment) }],
  } satisfies Plan)),
}));

const womenScootyPlanList: Plan[] = Object.entries(womenScootyPlans).map(([id, numbers]) => ({
  id,
  title: `Plan ${id}`,
  months: numbers.months,
  downPayment: numbers.downPayment,
  perMonth: numbers.monthly,
  total: numbers.total,
  details: [{ label: "Down Payment", value: formatRs(numbers.downPayment) }],
}));

const wavetecScootyPlanList: Plan[] = Object.entries(wavetecScootyPlans).map(([id, numbers]) => ({
  id,
  title: `Plan ${id}`,
  months: numbers.months,
  downPayment: numbers.downPayment,
  perMonth: numbers.monthly,
  total: numbers.total,
  details: [{ label: "Down Payment", value: formatRs(numbers.downPayment) }],
}));

const socialLinks = [
  {
    label: "Facebook",
    href: "https://www.facebook.com/profile.php?id=61565976712052",
    path: "M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z",
  },
  {
    label: "Instagram",
    href: "https://www.instagram.com/elfaelectric",
    path: "M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z",
  },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/company/evtechglobal/",
    path: "M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z",
  },
  {
    label: "TikTok",
    href: "#",
    path: "M19.589 6.686a4.793 4.793 0 0 1-3.77-4.245V2h-3.445v13.672a2.896 2.896 0 0 1-5.201 1.743l-.002-.001.002.001a2.895 2.895 0 0 1 3.183-4.51v-3.5a6.329 6.329 0 0 0-5.394 10.692 6.33 6.33 0 0 0 10.857-4.424V8.687a8.182 8.182 0 0 0 4.773 1.526V6.79a4.831 4.831 0 0 1-1.003-.104z",
  },
  {
    label: "YouTube",
    href: "#",
    path: "M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z",
  },
];

function PlanCard({ plan }: { plan: Plan }) {
  return (
    <div
      data-plan-id={plan.id}
      className="relative flex flex-col rounded-[24px] border border-white/10 bg-white/10 backdrop-blur-xl p-8 transition-all duration-500 hover:-translate-y-2 hover:shadow-[0_20px_40px_rgba(0,0,0,0.5),inset_0_1px_0_rgba(255,255,255,0.1)] shadow-[inset_0_1px_0_rgba(255,255,255,0.05)] transform-gpu"
    >
      <div className="mb-8 border-b border-white/10 pb-6">
        <h3 className="font-roboto text-[16px] font-bold uppercase tracking-widest text-white mb-4">
          {plan.title}
        </h3>
        <div className="flex items-baseline gap-2">
          <span className="font-montserrat text-[48px] font-black tracking-tighter text-white">
            {formatRs(plan.perMonth)}
          </span>
          <span className="font-roboto text-[15px] font-medium text-white/50 uppercase tracking-widest">/mo</span>
        </div>
      </div>

      <div className="flex-1 space-y-4 mb-10">
        <div className="flex items-center gap-3">
          <Check className="h-5 w-5 shrink-0 text-brand-primary" />
          <div className="flex flex-1 items-center justify-between font-roboto text-[15px]">
            <span className="text-white/60">Term Length</span>
            <span className="font-bold text-white">{plan.badge ?? `${plan.months} Months`}</span>
          </div>
        </div>
        {plan.details.map((d) => {
          if (d.label === "Monthly Installment" || d.label === "Total Months") return null;
          return (
            <div key={d.label} className="flex items-center gap-3">
              <Check className="h-5 w-5 shrink-0 text-brand-primary" />
              <div className="flex flex-1 items-center justify-between font-roboto text-[15px]">
                <span className="text-white/60">{d.label}</span>
                <span className="font-bold text-white">{d.value}</span>
              </div>
            </div>
          );
        })}
      </div>

      <FlipButton
        shape="cut"
        type="button"
        onClick={() => {
          document.getElementById('get-started')?.scrollIntoView({ behavior: 'smooth' });
        }}
        variant="outline"
        className="w-full rounded-[8px] h-[52px] text-[15px] font-bold border-white/20 text-white hover:bg-white hover:text-black"
      >
        Apply Online
      </FlipButton>
    </div>
  );
}

export type FinancingPlansProps = {
  allowProductSwitch?: boolean;
  defaultProduct?: "ev-125" | "ev-1";
};

export default function FinancingPlans({
  allowProductSwitch = false,
  defaultProduct = "ev-125",
}: FinancingPlansProps) {
  const [product, setProduct] = useState<"ev-125" | "ev-1">(defaultProduct);
  const [selection, setSelection] = useState<FinancingSelection>(() =>
    defaultFinancingSelection(defaultProduct === "ev-1" ? "wasl" : "asaan-ghar"),
  );
  const { provider, region: waslRegion, burjTerm } = selection;

  const availableProviders = PROVIDERS.filter(({ id }) => {
    return (
      product === "ev-125" ||
      id === "wasl" ||
      id === "burj" ||
      id === "women" ||
      id === "wavetec"
    );
  });

  const handleProductChange = (nextProduct: "ev-125" | "ev-1") => {
    if (nextProduct === product) return;
    setProduct(nextProduct);
    if (
      nextProduct === "ev-1" &&
      (selection.provider === "asaan-ghar" || selection.provider === "qist-baazar")
    ) {
      setSelection(defaultFinancingSelection("wasl"));
    }
  };

  const waslRegionsData = useMemo(() => {
    return product === "ev-1" ? waslScootyRegionalPlans : waslRegionalPlans;
  }, [product]);

  const activeWaslRegion = useMemo(
    () =>
      waslRegionsData.find((region) => region.id === waslRegion) ??
      waslRegionsData[0],
    [waslRegionsData, waslRegion],
  );

  const burjPlansData = useMemo(() => {
    return product === "ev-1" ? burjScootyPlanList : burjPlans;
  }, [product]);

  const burjTermPlans = useMemo(
    () => burjPlansData.filter((plan) => plan.months === burjTerm),
    [burjPlansData, burjTerm],
  );

  const plans = useMemo(() => {
    if (provider === "wasl" || provider === "burj") return [];
    if (product === "ev-1") {
      if (provider === "women") return womenScootyPlanList;
      if (provider === "wavetec") return wavetecScootyPlanList;
      return [];
    }
    return ev125Plans[provider];
  }, [product, provider]);

  const switchProvider = (id: ProviderId) => {
    setSelection(defaultFinancingSelection(id));
  };

  return (
    <>
      <section
        data-financing-plans={provider}
        className="relative w-full overflow-hidden bg-bg-primary pt-10 pb-8 sm:pt-12 lg:pt-14 lg:pb-10"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-0"
          style={{
            backgroundImage:
              "radial-gradient(ellipse 65% 42% at 90% 50%, rgba(97,206,112,0.065), transparent 100%)",
          }}
        />

        <div className="relative z-10 mx-auto w-full max-w-[1200px] px-4 sm:px-6">
          <FadeIn variant="fadeInUp" speed="normal" className="mb-8 text-center sm:mb-10">
            <h2 className="font-montserrat mb-3 text-[32px] font-black uppercase italic tracking-tight text-white sm:mb-4 sm:text-[48px]">
              Choose Your <span className="text-brand-primary">Plan</span>
            </h2>
            <p className="font-roboto mx-auto max-w-4xl px-0 text-[14px] leading-snug text-white/60 sm:text-[16px]">
              {allowProductSwitch
                ? "Select one of our trusted financing partners to explore available instalment plans for the EV-125 and EV-1."
                : "Select one of our trusted financing partners to view all available installment plans for the EV-125."}
            </p>
          </FadeIn>

          {allowProductSwitch && (
            <div className="mb-10 flex justify-center">
              <div
                role="tablist"
                aria-label="Select Vehicle Product"
                className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-black/60 p-1.5 shadow-[0_10px_30px_rgba(0,0,0,0.5),inset_0_1px_0_rgba(255,255,255,0.08)] backdrop-blur-xl"
              >
                <button
                  type="button"
                  role="tab"
                  aria-selected={product === "ev-125"}
                  onClick={() => handleProductChange("ev-125")}
                  className={`font-roboto flex items-center justify-center rounded-full px-6 py-2.5 text-[14px] font-bold uppercase tracking-wider transition-all duration-300 sm:px-8 sm:py-3 ${
                    product === "ev-125"
                      ? "border border-brand-primary bg-brand-primary text-black shadow-[0_0_24px_rgba(0,200,83,0.35)]"
                      : "border border-transparent text-white/60 hover:text-white hover:bg-white/5"
                  }`}
                >
                  EV-125 Bike
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={product === "ev-1"}
                  onClick={() => handleProductChange("ev-1")}
                  className={`font-roboto flex items-center justify-center rounded-full px-6 py-2.5 text-[14px] font-bold uppercase tracking-wider transition-all duration-300 sm:px-8 sm:py-3 ${
                    product === "ev-1"
                      ? "border border-brand-primary bg-brand-primary text-black shadow-[0_0_24px_rgba(0,200,83,0.35)]"
                      : "border border-transparent text-white/60 hover:text-white hover:bg-white/5"
                  }`}
                >
                  EV-1 Scooty
                </button>
              </div>
            </div>
          )}

          <div className="mb-12 flex flex-wrap justify-center gap-3 sm:mb-14 sm:gap-4">
            {availableProviders.map((p) => (
              <button
                key={p.id}
                type="button"
                aria-pressed={provider === p.id}
                onClick={() => switchProvider(p.id)}
                className={`font-roboto rounded-full border px-8 py-3 text-[14px] font-bold uppercase tracking-widest transition-all duration-300 ${
                  provider === p.id
                    ? "border-brand-primary bg-brand-primary text-black shadow-[0_0_20px_rgba(0,200,83,0.3)]"
                    : "border-white/20 bg-black/40 text-white backdrop-blur-sm hover:border-white/40 hover:bg-white/10"
                }`}
              >
                {p.label}
              </button>
            ))}
          </div>

          <FadeIn variant="fadeInUp" speed="slow">
            {provider === "wasl" ? (
              <div className="mx-auto w-full max-w-[464px] md:max-w-[960px]">
                <Select
                  value={waslRegion}
                  items={waslRegionsData.map((region) => ({
                    value: region.id,
                    label: region.name,
                  }))}
                  onValueChange={(value) => {
                    if (value == null) return;
                    setSelection((current) => ({
                      ...current,
                      region: value as WaslEv125Region,
                    }));
                  }}
                >
                  <SelectTrigger
                    id="wasl-region"
                    size="default"
                    aria-label="WASL region"
                    className={selectTriggerClass}
                  >
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent
                    align="start"
                    className="rounded-xl border border-white/10 bg-[#111] text-white shadow-[0_16px_40px_rgba(0,0,0,0.55)] ring-white/10"
                  >
                    {waslRegionsData.map((region) => (
                      <SelectItem
                        key={region.id}
                        value={region.id}
                        className={selectItemClass}
                      >
                        {region.name}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>

                <h3 className="font-montserrat mb-8 border-b border-brand-primary/40 pb-5 text-center text-[24px] font-semibold text-white sm:text-[28px]">
                  {activeWaslRegion.name}
                </h3>
                <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
                  {activeWaslRegion.plans.map((plan) => (
                    <PlanCard
                      key={`${product}-${activeWaslRegion.id}-${plan.id}`}
                      plan={plan}
                    />
                  ))}
                </div>
              </div>
            ) : provider === "burj" ? (
              <div className="mx-auto w-full max-w-[464px] md:max-w-[960px]">
                <Select
                  value={String(burjTerm)}
                  items={BURJ_TERMS.map((term) => ({
                    value: String(term),
                    label: `${term} Months Financing`,
                  }))}
                  onValueChange={(value) => {
                    if (value == null) return;
                    setSelection((current) => ({
                      ...current,
                      burjTerm: Number(value) as BurjTerm,
                    }));
                  }}
                >
                  <SelectTrigger
                    id="burj-term"
                    size="default"
                    aria-label="Financing term"
                    className={selectTriggerClass}
                  >
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent
                    align="start"
                    className="rounded-xl border border-white/10 bg-[#111] text-white shadow-[0_16px_40px_rgba(0,0,0,0.55)] ring-white/10"
                  >
                    {BURJ_TERMS.map((term) => (
                      <SelectItem
                        key={term}
                        value={String(term)}
                        className={selectItemClass}
                      >
                        {term} Months Financing
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>

                <h3 className="font-montserrat mb-8 border-b border-brand-primary/40 pb-5 text-center text-[24px] font-semibold text-white sm:text-[28px]">
                  {burjTerm} Months Financing
                </h3>
                <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
                  {burjTermPlans.map((plan) => (
                    <PlanCard key={`${product}-burj-${plan.id}`} plan={plan} />
                  ))}
                </div>
              </div>
            ) : provider === "women" || provider === "wavetec" ? (
              <div className="mx-auto w-full max-w-[464px] md:max-w-[960px]">
                <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
                  {plans.map((plan) => (
                    <PlanCard
                      key={`${product}-${provider}-${plan.id}`}
                      plan={plan}
                    />
                  ))}
                </div>
              </div>
            ) : (
              <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3 justify-center">
                {plans.map((plan) => (
                  <PlanCard
                    key={`${product}-${provider}-${plan.id}`}
                    plan={plan}
                  />
                ))}
              </div>
            )}
          </FadeIn>
        </div>
      </section>

      <PaymentCalculator
        key={`${product}-${JSON.stringify(selection)}`}
        product={product}
        initialSelection={selection}
      />

      <section id="get-started" className="bg-[#050505] pb-14 pt-10 lg:pb-24 lg:pt-12">
        <div className="mx-auto w-full max-w-container px-4 sm:px-6">
          <h2 className="font-montserrat mb-4 text-center text-[36px] font-black italic tracking-tighter text-brand-primary sm:text-[48px] lg:text-[60px]">
            Get Started with ELFA
          </h2>
          <p className="font-roboto mx-auto mb-12 max-w-none px-2 text-center text-[14px] leading-snug text-white/60 sm:text-[16px] sm:whitespace-nowrap">
            Ready to take the first step towards owning your{" "}
            {product === "ev-1" ? "EV Scooty" : "EV bike"}? Fill out the form below, and let’s make it happen!
          </p>

          <div
            className="grid grid-cols-1 gap-8 rounded-3xl border border-white/10 bg-[#080808]/60 backdrop-blur-xl p-8 sm:p-12 lg:grid-cols-[1.45fr_1fr] lg:gap-16 shadow-[inset_0_1px_0_rgba(255,255,255,0.05),0_20px_40px_rgba(0,0,0,0.4)] relative overflow-hidden"
          >
            {/* Subtle top ambient glow line */}
            <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-brand-primary/30 to-transparent" />

            <div className="w-full relative z-10" style={{ height: "100%" }}>
              {/* The embed script reparents its iframes. Keep them mounted when switching products. */}
              {(allowProductSwitch || product === "ev-1") && (
                <div hidden={product !== "ev-1"} className="h-full">
                  <iframe
                    src="https://app.digistartup.io/widget/form/gRQ9EuVKch15UDsuAgMT"
                    style={{
                      width: "100%",
                      height: "100%",
                      border: "none",
                      borderRadius: "0px",
                      overflow: "hidden",
                    }}
                    scrolling="no"
                    id="inline-gRQ9EuVKch15UDsuAgMT"
                    data-layout="{'id':'INLINE'}"
                    data-trigger-type="alwaysShow"
                    data-trigger-value=""
                    data-activation-type="alwaysActivated"
                    data-activation-value=""
                    data-deactivation-type="neverDeactivate"
                    data-deactivation-value=""
                    data-form-name="Installments Plans | EV1"
                    data-height="475"
                    data-layout-iframe-id="inline-gRQ9EuVKch15UDsuAgMT"
                    data-form-id="gRQ9EuVKch15UDsuAgMT"
                    data-cookie-consent="true"
                    data-cookie-consent-provider="auto"
                    title="Installments Plans | EV1"
                  />
                </div>
              )}
              {(allowProductSwitch || product === "ev-125") && (
                <div hidden={product !== "ev-125"} className="h-full">
                  <iframe
                    src="https://app.digistartup.io/widget/form/byOsisFes6j0HczrDuIq"
                    style={{
                      width: "100%",
                      height: "100%",
                      border: "none",
                      borderRadius: "0px",
                      overflow: "hidden",
                    }}
                    scrolling="no"
                    id="inline-byOsisFes6j0HczrDuIq"
                    data-layout="{'id':'INLINE'}"
                    data-trigger-type="alwaysShow"
                    data-trigger-value=""
                    data-activation-type="alwaysActivated"
                    data-activation-value=""
                    data-deactivation-type="neverDeactivate"
                    data-deactivation-value=""
                    data-form-name="Installment Plan | EV125"
                    data-height="967"
                    data-layout-iframe-id="inline-byOsisFes6j0HczrDuIq"
                    data-form-id="byOsisFes6j0HczrDuIq"
                    data-cookie-consent="true"
                    data-cookie-consent-provider="auto"
                    title="Installment Plan | EV125"
                  />
                </div>
              )}
              <Script src="https://app.digistartup.io/js/form_embed.js" strategy="afterInteractive" />
            </div>

            <div className="flex flex-col justify-center relative z-10 lg:pl-10 lg:border-l lg:border-white/10">
              <h3 className="font-montserrat mb-8 text-[24px] font-bold tracking-tight text-white sm:text-[32px]">
                Contact Information
              </h3>
              <ul className="flex flex-col gap-6 text-[16px] text-white/80">
                <li className="flex items-start gap-4">
                  <MapPin className="mt-1 h-5 w-5 shrink-0 text-brand-primary" />
                  <a
                    href="https://maps.google.com/?q=Plot+1-A,+Shahra-e-Faisal,+PECHS+Extension+Block+6,+Karachi+74400"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-roboto leading-relaxed hover:text-brand-primary transition-colors cursor-pointer"
                  >
                    Plot 1-A, Shahra-e-Faisal, PECHS Extension Block 6, Karachi 74400
                  </a>
                </li>
                <li className="flex items-center gap-4">
                  <Phone className="h-5 w-5 shrink-0 text-brand-primary" />
                  <a href="https://wa.me/923114863532" className="font-roboto hover:text-brand-primary transition-colors">
                    +(92) 311-486-3532
                  </a>
                </li>
                <li className="flex items-center gap-4">
                  <Headphones className="h-5 w-5 shrink-0 text-brand-primary" />
                  <a href="tel:021111113532" className="font-roboto hover:text-brand-primary transition-colors">
                    021-111-113-532
                  </a>
                </li>
                <li className="flex items-center gap-4">
                  <Mail className="h-5 w-5 shrink-0 text-brand-primary" />
                  <a href="mailto:info@elfaelectric.com" className="font-roboto hover:text-brand-primary transition-colors">
                    info@elfaelectric.com
                  </a>
                </li>
              </ul>
              <div className="mt-12 flex flex-wrap gap-4">
                {socialLinks.map((s) => (
                  <a
                    key={s.label}
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={s.label}
                    className="flex h-12 w-12 items-center justify-center rounded-full bg-white/5 border border-white/10 text-white transition-all duration-300 hover:bg-[#CC5500] hover:border-[#CC5500] hover:text-white hover:scale-110"
                  >
                    <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24">
                      <path d={s.path} />
                    </svg>
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
