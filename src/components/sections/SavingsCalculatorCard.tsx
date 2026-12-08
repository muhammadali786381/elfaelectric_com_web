"use client";

import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import Image from "next/image";
import { cn } from "@/lib/utils";
import FlipButton from "@/components/ui/FlipButton";

type ModelConfig = {
  id: "ev125" | "ev1";
  short: string;
  kmPerLitrePetrol: number;
  kmPerUnitElfa: number;
  /** Current price in Rs, used for the payback line. */
  price: number;
  buyHref: string;
  iconLight: string;
  iconDark: string;
};

const MODELS: ModelConfig[] = [
  {
    id: "ev125",
    short: "EV-125",
    kmPerLitrePetrol: 45,
    kmPerUnitElfa: 46,
    price: 335000,
    buyHref: "/product/elfaev125",
    iconLight: "/bike1.png",
    iconDark: "/bikeblack.png",
  },
  {
    id: "ev1",
    short: "EV-1",
    kmPerLitrePetrol: 40,
    kmPerUnitElfa: 39,
    price: 260000,
    buyHref: "/product/ev1-scooty",
    iconLight: "/scooty1.png",
    iconDark: "/scootyblack.png",
  },
];

const PETROL_PRICE = 320; // Rs per litre
const KM_MAX = 999;
const UNIT_PRICE = 55; // Rs per electricity unit

const SLIDER_MIN = 5;
const SLIDER_MAX = 200;
const TICKS = [50, 100, 150, 200];

const fmt = (n: number) => Math.round(n).toLocaleString("en-IN");

/* ---------- icons ---------- */

type IconProps = { className?: string };

function PencilIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden>
      <path d="M12 20h9" />
      <path d="M16.5 3.5a2.12 2.12 0 0 1 3 3L7 19l-4 1 1-4Z" />
    </svg>
  );
}

function BoltIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden>
      <path d="M13 2 4.5 13.5H11L10 22l9.5-11.5H13.5L13 2z" fill="currentColor" />
    </svg>
  );
}

function CalendarIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden>
      <rect x="3" y="4.5" width="18" height="16" rx="2.5" />
      <path d="M3 9.5h18M8 2.5v4M16 2.5v4M8 14h3" />
    </svg>
  );
}

function CalendarGridIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden>
      <rect x="3" y="4.5" width="18" height="16" rx="2.5" />
      <path d="M3 9.5h18M8 2.5v4M16 2.5v4M7.5 13.5h.01M12 13.5h.01M16.5 13.5h.01M7.5 17h.01M12 17h.01" />
    </svg>
  );
}

function TrendIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden>
      <path d="M4 20v-4M9 20v-7M14 20v-5M19 20V10" />
      <path d="m4 11 5-4 4 3 7-6M16 4h4v4" />
    </svg>
  );
}

/* ---------- slider ---------- */

/** The charge bar: the one place on the card filled with green. */
function KmSlider({ value, onChange }: { value: number; onChange: (n: number) => void }) {
  const clamped = Math.min(Math.max(value, SLIDER_MIN), SLIDER_MAX);
  // Thumb travels between the bolt badge (left, 2.5rem) and the track end.
  const at = (f: number) => `calc(2.5rem + (100% - 2.5rem - 0.75rem) * ${f})`;
  const frac = (n: number) => (n - SLIDER_MIN) / (SLIDER_MAX - SLIDER_MIN);
  const p = frac(clamped);

  return (
    <div className="w-full">
      <div className="relative flex h-10 items-center">
        <div className="absolute inset-x-0 h-3 rounded-full bg-white/[0.06]" />
        <div className="absolute left-0 h-3 rounded-full bg-brand-primary" style={{ width: at(p) }} />
        <div className="absolute left-0 flex h-10 w-10 items-center justify-center rounded-full bg-brand-primary">
          <BoltIcon className="h-5 w-5 text-bg-primary" />
        </div>

        <input
          type="range"
          min={SLIDER_MIN}
          max={SLIDER_MAX}
          step={5}
          value={clamped}
          onChange={(e) => onChange(Number(e.target.value))}
          aria-label="Daily distance in km"
          className="peer absolute inset-0 z-10 h-full w-full cursor-grab touch-none opacity-0 active:cursor-grabbing"
        />

        <div
          className="pointer-events-none absolute h-6 w-6 -translate-x-1/2 rounded-full border-4 border-brand-primary bg-white shadow-[0_2px_6px_rgba(0,0,0,0.5)] transition-transform duration-100 ease-out peer-active:scale-90 peer-focus-visible:ring-2 peer-focus-visible:ring-white peer-focus-visible:ring-offset-2 peer-focus-visible:ring-offset-[#0c0c0c]"
          style={{ left: at(p) }}
        />
      </div>

      <div className="font-roboto relative mt-1 h-5 text-[11px] tabular-nums text-white/40" aria-hidden>
        {TICKS.map((t) => (
          <span key={t} className="absolute -translate-x-1/2" style={{ left: at(frac(t)) }}>
            {t === SLIDER_MAX ? `${t}+` : t}
          </span>
        ))}
      </div>
    </div>
  );
}

/* ---------- number tween ---------- */

/** Changed digits rise in quickly. Static for reduced-motion users. */
function RollingNumber({ value }: { value: number }) {
  const reduce = useReducedMotion();
  const text = fmt(value);
  if (reduce) return <span>{text}</span>;

  return (
    <span className="inline-flex overflow-hidden">
      <AnimatePresence mode="popLayout" initial={false}>
        {text.split("").map((c, i, all) => (
          <motion.span
            key={`${all.length - i}-${c}`}
            initial={{ y: "70%", opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: "-70%", opacity: 0 }}
            transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
            className="inline-block"
          >
            {c}
          </motion.span>
        ))}
      </AnimatePresence>
    </span>
  );
}

/* ---------- main ---------- */

export default function SavingsCalculatorCard({ productId }: { productId?: "ev125" | "ev1" }) {
  const locked = Boolean(productId);
  const [activeId, setActiveId] = useState<ModelConfig["id"]>(productId ?? "ev125");
  const model = MODELS.find((m) => m.id === (productId ?? activeId)) ?? MODELS[0];

  const [dailyKm, setDailyKm] = useState(50);

  // Petrol cost per km minus ELFA electricity cost per km.
  const petrolDaily = (dailyKm * PETROL_PRICE) / model.kmPerLitrePetrol;
  const chargeDaily = (dailyKm * UNIT_PRICE) / model.kmPerUnitElfa;
  const daily = petrolDaily - chargeDaily;
  const yearly = daily * 365;
  const monthly = yearly / 12;

  // Months of riding until fuel savings cover the bike's price.
  const paybackMonths = monthly > 0 ? Math.ceil(model.price / monthly) : null;

  const rows = [
    { label: "Monthly savings", value: monthly, Icon: CalendarGridIcon },
    { label: "Yearly savings", value: yearly, Icon: TrendIcon },
  ];

  return (
    <section className="relative bg-bg-primary py-8 sm:py-16">
      <div className="mx-auto w-full max-w-5xl px-4 sm:px-6">
        {/* outer shell: first border */}
        <div className="rounded-[28px] border border-white/[0.1] bg-[#080808] p-1.5">
          {/* inner panel: second border, radius = 28 - 6 */}
          <div
            aria-label="Savings calculator"
            className="rounded-[22px] border border-white/[0.08] bg-[#0c0c0c] p-5 sm:px-8 sm:py-6"
          >
          {/* header */}
          <div className="flex flex-col items-center gap-4 sm:flex-row sm:justify-between">
            <h3 className="font-montserrat text-xl font-bold leading-tight text-white sm:text-3xl">
              Calculate your savings
            </h3>
            {!locked && <ModelToggle activeId={activeId} onChange={setActiveId} />}
          </div>

          {/* km/day */}
          <label className="group font-montserrat mt-4 flex cursor-text items-baseline justify-center gap-2">
            <KmInput value={dailyKm} onChange={setDailyKm} />
            <span className="text-sm font-medium text-white/50 sm:text-base">km / day</span>
            <PencilIcon className="h-4 w-4 self-center text-white/40 transition-colors duration-200 ease-out group-hover:text-brand-primary group-focus-within:text-brand-primary" />
          </label>

          <div className="mt-2">
            <KmSlider value={dailyKm} onChange={setDailyKm} />
          </div>

          {/* savings (read-only) */}
          <div className="mt-4 grid gap-4 border-t border-white/[0.08] pt-5 lg:grid-cols-[1fr_auto] lg:items-center lg:gap-10">
            {/* daily: the headline number */}
            <div className="flex flex-col items-center text-center lg:items-start lg:text-left">
              <p className="font-roboto flex items-center gap-2 text-sm text-white/60">
                <CalendarIcon className="h-[18px] w-[18px] text-white/40" />
                Daily savings
              </p>
              <p className="font-montserrat mt-1 flex items-baseline gap-2 font-bold leading-none text-brand-primary">
                <span className="text-2xl text-brand-primary/70 sm:text-3xl">Rs</span>
                <span className="text-6xl tabular-nums tracking-tight sm:text-7xl">
                  <RollingNumber value={daily} />
                </span>
              </p>
              <p className="font-roboto mt-3 text-sm text-white/50">
                Rs <span className="tabular-nums text-white/70 line-through decoration-white/40">{fmt(petrolDaily)}</span> on
                petrol vs Rs <span className="tabular-nums font-semibold text-white">{fmt(chargeDaily)}</span> charging,{" "}
                every {dailyKm} km day
              </p>
            </div>

            {/* monthly + yearly: supporting numbers */}
            <dl className="divide-y divide-white/[0.06] lg:w-80">
              {rows.map(({ label, value, Icon }) => (
                <div key={label} className="flex h-12 items-center justify-between gap-4">
                  <dt className="font-roboto flex items-center gap-2.5 text-sm text-white/70">
                    <Icon className="h-[18px] w-[18px] shrink-0 text-white/40" />
                    {label}
                  </dt>
                  <dd className="font-montserrat flex items-baseline gap-1.5 text-base font-semibold tabular-nums text-white">
                    <span className="font-roboto text-[11px] font-normal text-white/40">Rs</span>
                    <RollingNumber value={value} />
                  </dd>
                </div>
              ))}
            </dl>
          </div>

          {/* footer */}
          <div className="mt-4 flex flex-col gap-4 border-t border-white/[0.08] pt-4 sm:flex-row sm:items-center sm:justify-between">
            <p className="font-roboto text-sm text-white/55 sm:whitespace-nowrap">
              {paybackMonths !== null ? (
                <>
                  Ride electric today, your {model.short} pays for itself in about{" "}
                  <span className="font-semibold text-brand-primary">{paybackMonths} months</span>
                </>
              ) : (
                <>Ride electric today with the {model.short}</>
              )}
            </p>
            <FlipButton
              href={model.buyHref}
              variant="primary"
              shape="cut"
              className="h-10 w-full shrink-0 px-8 text-xs sm:w-48"
            >
              Buy Now
            </FlipButton>
          </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/** Whole-number km field. Blank keeps the last valid value. */
function KmInput({ value, onChange }: { value: number; onChange: (n: number) => void }) {
  const [draft, setDraft] = useState<string | null>(null);
  const text = draft ?? String(value);
  return (
    <input
      type="text"
      inputMode="numeric"
      aria-label="Daily distance in km"
      value={text}
      onFocus={(e) => e.target.select()}
      onChange={(e) => {
        const digits = e.target.value.replace(/\D/g, "").slice(0, 3);
        setDraft(digits);
        if (digits && Number(digits) > 0) onChange(Math.min(KM_MAX, Number(digits)));
      }}
      onBlur={() => setDraft(null)}
      onKeyDown={(e) => e.key === "Enter" && e.currentTarget.blur()}
      className="font-montserrat rounded-md border-b-2 border-dashed border-white/20 bg-transparent text-center text-4xl font-semibold tabular-nums text-white outline-none transition-colors duration-200 ease-out hover:border-white/40 focus:border-solid focus:border-brand-primary sm:text-5xl"
      style={{ width: `${Math.max(2, text.length) + 0.5}ch` }}
    />
  );
}

function ModelToggle({
  activeId,
  onChange,
}: {
  activeId: ModelConfig["id"];
  onChange: (id: ModelConfig["id"]) => void;
}) {
  return (
    <div className="flex h-11 w-full shrink-0 items-center gap-1 rounded-full border border-white/[0.08] bg-white/[0.03] p-1 sm:h-12 sm:w-auto">
      {MODELS.map((m) => {
        const active = activeId === m.id;
        return (
          <button
            key={m.id}
            type="button"
            aria-pressed={active}
            onClick={() => onChange(m.id)}
            className={cn(
              "group flex h-full flex-1 items-center justify-center gap-2 rounded-full px-3 sm:flex-none sm:px-5 transition-colors duration-200 ease-out focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white",
              active ? "bg-brand-primary text-bg-primary hover:bg-[#CC5500] hover:text-white" : "text-white/50 hover:text-white/80",
            )}
          >
            <Image
              src={active ? m.iconDark : m.iconLight}
              alt=""
              width={24}
              height={24}
              className={cn("h-5 w-5 object-contain sm:h-6 sm:w-6", active && "group-hover:brightness-0 group-hover:invert")}
              aria-hidden
            />
            <span className="font-montserrat whitespace-nowrap text-sm font-semibold">{m.short}</span>
          </button>
        );
      })}
    </div>
  );
}
