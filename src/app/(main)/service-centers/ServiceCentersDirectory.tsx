"use client";

import { useMemo, useState, useCallback } from "react";
import { Building2, Phone, Navigation, MapPin, Search, X, Mail, User, Landmark } from "lucide-react";
import dynamic from "next/dynamic";
import FlipButton from "@/components/ui/FlipButton";
import type { Dealer } from "@/app/(main)/our-locations/DealersDirectory";

function WhatsAppIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden>
      <path d="M20.5 3.5A11 11 0 0 0 2.1 17.8L1 23l5.3-1.1A11 11 0 0 0 12 23a11 11 0 0 0 8.5-19.5zM12 21a9 9 0 0 1-4.6-1.3l-.3-.2-3.1.7.7-3-.2-.3A9 9 0 1 1 12 21zm5-6.7c-.3-.1-1.6-.8-1.8-.9s-.4-.1-.6.1-.7.9-.8 1-.3.2-.6.1a7.4 7.4 0 0 1-2.2-1.4 8.2 8.2 0 0 1-1.5-1.9c-.2-.3 0-.4.1-.6l.4-.5.2-.3a.5.5 0 0 0 0-.5c0-.1-.6-1.4-.8-1.9s-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.8 11.8 11.8 0 0 0 4.5 4 15 15 0 0 0 1.5.6 3.6 3.6 0 0 0 1.7.1 2.7 2.7 0 0 0 1.8-1.2 2.2 2.2 0 0 0 .2-1.2c-.1-.1-.3-.2-.6-.3z" />
    </svg>
  );
}

export type ServiceCenter = Dealer & {
  area: string;
  contactPerson?: string;
  landmarks?: string;
};

export const SERVICE_CITIES = [
  "Karachi",
  "Hyderabad",
  "Multan",
  "Peshawar",
  "Sahiwal",
] as const;

export type ServiceCity = (typeof SERVICE_CITIES)[number];

export const serviceCentersByCity: Record<ServiceCity, ServiceCenter[]> = {
  Karachi: [
    {
      name: "BlueChip Technologies",
      area: "Gulistan-e-Jauhar",
      address: "Showroom No. 35, Decent Garden, Main Mosamiat Road, Block 7, Gulistan-e-Jauhar, Karachi",
      phones: ["0300-2711755"],
      contactPerson: "Ali Hussain",
      email: "Ali.hussain@bluechiptechnology.com",
      landmarks: "JS Bank (Mosamiat Branch); Aga Khan Hospital Collection Unit, Mosamiat",
      serviceCenter: true,
      mapLink: "https://www.google.com/maps/search/?api=1&query=BlueChip%20Technologies%20Showroom%20No.%2035%2C%20Decent%20Garden%2C%20Main%20Mosamiat%20Road%2C%20Block%207%2C%20Gulistan-e-Jauhar%2C%20Karachi",
      coordinates: [24.940, 67.131],
    },
    {
      name: "GreenWood Power 3S Service Center",
      area: "Gulistan-e-Jauhar",
      address: "Shop No. G-16, Rufi Shopping Mall, Block 18, Near Johar Chowrangi, Gulistan-e-Jauhar, Karachi",
      phones: ["0348-2037861"],
      contactPerson: "Abdul Rauf",
      landmarks: "Near Johar Chowrangi",
      serviceCenter: true,
      mapLink: "https://www.google.com/maps/search/?api=1&query=GreenWood%20Power%203S%20Service%20Center%20Shop%20No.%20G-16%2C%20Rufi%20Shopping%20Mall%2C%20Block%2018%2C%20Near%20Johar%20Chowrangi%2C%20Gulistan-e-Jauhar%2C%20Karachi",
      coordinates: [24.899, 67.134],
    },
    {
      name: "Solarize Landhi",
      area: "Landhi",
      address: "Shop No. 2, House No. 60, Sector 1-C, Jaam Nagar, Landhi No. 1, Karachi",
      phones: ["0312-2421842"],
      contactPerson: "Irfan Sb",
      serviceCenter: true,
      mapLink: "https://www.google.com/maps/search/?api=1&query=Solarize%20Shop%20No.%202%2C%20House%20No.%2060%2C%20Sector%201-C%2C%20Jaam%20Nagar%2C%20Landhi%20No.%201%2C%20Karachi",
      coordinates: [24.828, 67.184],
    },
    {
      name: "Solarize Malir",
      area: "Malir",
      address: "Shop No. 1, C-43/6, Malir Tanki, Kalaboard, Malir, Karachi",
      phones: ["0312-2421842"],
      contactPerson: "Irfan Sb",
      serviceCenter: true,
      mapLink: "https://www.google.com/maps/search/?api=1&query=Solarize%20Shop%20No.%201%2C%20C-43/6%2C%20Malir%20Tanki%2C%20Kalaboard%2C%20Malir%2C%20Karachi",
      coordinates: [24.848, 67.184],
    },
  ],
  Hyderabad: [
    {
      name: "ELFA Flagship",
      area: "Jamshoro Road",
      address: "Shop # G-14, Signature Tower and Mall, Opposite Rajputana Hospital, Beside Hyderabad Bakery, Jamshoro Road, Hyderabad, Sindh",
      phones: ["0313-3222681"],
      contactPerson: "Zeeshan Qureshi",
      email: "zeeshan.qureshi@wavetec.com",
      landmarks: "Rajputana Hospital; Hyderabad Bakery",
      serviceCenter: true,
      mapLink: "https://www.google.com/maps/search/?api=1&query=ELFA%20Flagship%20Shop%20%23%20G-14%2C%20Signature%20Tower%20and%20Mall%2C%20Opposite%20Rajputana%20Hospital%2C%20Beside%20Hyderabad%20Bakery%2C%20Jamshoro%20Road%2C%20Hyderabad%2C%20Sindh",
      coordinates: [25.370, 68.368],
    },
  ],
  Multan: [
    {
      name: "Usama Autoz",
      area: "Farrukh Town",
      address: "Near New Katchery, Matital Road, Multan",
      phones: ["0322-6680014"],
      contactPerson: "Zain",
      email: "rajpoot.hamza9988@gmail.com",
      serviceCenter: true,
      mapLink: "https://www.google.com/maps/search/?api=1&query=6HP4%2BP75%2C%20Farrukh%20Town%2C%20Multan",
      coordinates: [30.2367708, 71.5559443],
    },
  ],
  Peshawar: [
    {
      name: "ELFA Electric Khyber",
      area: "Dalazak Link Road",
      address: "Khyber Plaza, Ground Floor, Opposite Allied Bank Limited, Dalazak Link Road, Main Kabotar Chowk, Peshawar",
      phones: ["0326-0782827"],
      contactPerson: "Tehseen",
      landmarks: "Allied Bank Limited; Kabotar Chowk",
      serviceCenter: true,
      mapLink: "https://maps.app.goo.gl/4KnpWipJABJRLZkr9?g_st=ac",
      coordinates: [34.0151, 71.5249],
    },
  ],
  Sahiwal: [
    {
      name: "AMZ Traders",
      area: "Johar Town",
      address: "Opposite Rana Property Advisor, Main Market, Johar Town, Sahiwal",
      phones: ["0315-9692974"],
      contactPerson: "Abdullah",
      landmarks: "Rana Property Advisor",
      serviceCenter: true,
      mapLink: "https://www.google.com/maps/search/?api=1&query=AMZ%20Traders%20Opposite%20Rana%20Property%20Advisor%2C%20Main%20Market%2C%20Johar%20Town%2C%20Sahiwal",
      coordinates: [30.6682, 73.1114],
    },
  ],
};

const DynamicMap = dynamic(() => import("@/components/ui/Map"), {
  ssr: false,
  loading: () => (
    <div className="flex h-full w-full items-center justify-center bg-[#050505]">
      <div className="flex flex-col items-center gap-3">
        <div className="h-8 w-8 animate-spin rounded-full border-2 border-brand-primary border-t-transparent" />
        <span className="font-roboto text-[13px] text-white/40">Loading map...</span>
      </div>
    </div>
  ),
});

function getCityForCenter(center: ServiceCenter): string {
  for (const [city, centers] of Object.entries(serviceCentersByCity)) {
    if (centers.some((c) => c.name === center.name)) return city;
  }
  return "";
}

function ServiceCenterCard({
  center,
  isActive,
  onClick,
}: {
  center: ServiceCenter;
  isActive: boolean;
  onClick: (c: ServiceCenter) => void;
}) {
  const city = getCityForCenter(center);
  const whatsappNum = center.phones[0].replace(/[\s-]/g, "").replace(/^0/, "92");
  const mapsUrl = center.mapLink || `https://maps.google.com/?q=${encodeURIComponent(center.mapQuery || center.address)}`;

  return (
    <article
      onClick={() => onClick(center)}
      className={`group relative flex cursor-pointer flex-col gap-2.5 border-b border-white/[0.07] p-4 transition-all duration-200 sm:p-5 ${isActive
        ? "bg-[#0d1a0d] border-l-2 border-l-brand-primary"
        : "hover:bg-[#0a0a0a] hover:border-l-2 hover:border-l-brand-primary/40"
        }`}
    >
      {/* City & Service Center tag */}
      <div className="flex items-center gap-2">
        <MapPin className="h-3.5 w-3.5 text-brand-primary" strokeWidth={2.5} />
        <span className="font-roboto text-[11px] font-bold uppercase tracking-[2px] text-brand-primary">
          {city} · {center.area} · Service Center
        </span>
      </div>

      {/* Name */}
      <h3 className="font-montserrat text-[17px] font-bold uppercase tracking-wide text-white sm:text-[19px]">
        {center.name}
      </h3>

      {/* Details */}
      <div className="flex flex-col gap-1.5">
        <div className="flex items-start gap-3">
          <Building2 className="mt-0.5 h-4 w-4 shrink-0 text-white/30" strokeWidth={1.5} />
          <a
            href={mapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={(e) => e.stopPropagation()}
            className="font-roboto text-[13px] leading-snug text-white/60 transition-colors hover:text-brand-primary hover:underline"
          >
            {center.address}
          </a>
        </div>

        <div className="flex items-center gap-3">
          <Phone className="h-4 w-4 shrink-0 text-white/30" strokeWidth={1.5} />
          <div className="flex flex-wrap gap-x-3 gap-y-0.5">
            {center.phones.map((p) => (
              <a
                key={p}
                href={`tel:${p.replace(/[\s-]/g, "")}`}
                onClick={(e) => e.stopPropagation()}
                className="font-roboto text-[13px] font-semibold leading-snug text-white transition-colors hover:text-brand-primary"
              >
                {p}
              </a>
            ))}
          </div>
        </div>

        {center.contactPerson && (
          <div className="flex items-center gap-3">
            <User className="h-4 w-4 shrink-0 text-white/30" strokeWidth={1.5} />
            <span className="font-roboto text-[13px] leading-snug text-white/55">
              Contact: {center.contactPerson}
            </span>
          </div>
        )}

        {center.landmarks && (
          <div className="flex items-start gap-3">
            <Landmark className="mt-0.5 h-4 w-4 shrink-0 text-white/30" strokeWidth={1.5} />
            <span className="font-roboto text-[13px] leading-snug text-white/50">
              Near: {center.landmarks}
            </span>
          </div>
        )}
      </div>

      {/* Action buttons */}
      <div className="mt-1 flex flex-wrap gap-2">
        <FlipButton
          shape="cut"
          href={mapsUrl}
          target="_blank"
          rel="noopener noreferrer"
          onClick={(e) => e.stopPropagation()}
          variant="light"
          icon={<Navigation className="h-3 w-3" strokeWidth={2.5} />}
          className="rounded-[3px] px-3 py-1.5 text-[11px] tracking-wider hover:bg-brand-primary"
        >
          Directions
        </FlipButton>
        <FlipButton
          shape="cut"
          href={`https://wa.me/${whatsappNum}`}
          target="_blank"
          rel="noopener noreferrer"
          onClick={(e) => e.stopPropagation()}
          variant="outline"
          icon={<WhatsAppIcon className="h-3.5 w-3.5" />}
          className="rounded-[3px] border-white/20 px-3 py-1.5 text-[11px] tracking-wider text-white/70 hover:border-[#CC5500] hover:bg-[#CC5500] hover:text-white"
        >
          WhatsApp
        </FlipButton>
        {center.email && (
          <FlipButton
            shape="cut"
            href={`mailto:${center.email}`}
            onClick={(e) => e.stopPropagation()}
            variant="outline"
            icon={<Mail className="h-3 w-3" strokeWidth={2.5} />}
            className="rounded-[3px] border-white/20 px-3 py-1.5 text-[11px] tracking-wider text-white/70 hover:border-[#CC5500] hover:bg-[#CC5500] hover:text-white"
          >
            Mail Now
          </FlipButton>
        )}
      </div>
    </article>
  );
}

export default function ServiceCentersDirectory() {
  const [search, setSearch] = useState("");
  const [activeCenter, setActiveCenter] = useState<ServiceCenter | null>(null);

  const allCenters = useMemo(() => Object.values(serviceCentersByCity).flat(), []);

  const filteredCenters = useMemo(() => {
    if (!search.trim()) return allCenters;
    const q = search.toLowerCase();
    return allCenters.filter(
      (c) =>
        c.name.toLowerCase().includes(q) ||
        c.area.toLowerCase().includes(q) ||
        c.address.toLowerCase().includes(q) ||
        (c.contactPerson && c.contactPerson.toLowerCase().includes(q)) ||
        Object.keys(serviceCentersByCity).some(
          (city) =>
            city.toLowerCase().includes(q) &&
            serviceCentersByCity[city as ServiceCity].includes(c)
        )
    );
  }, [search, allCenters]);

  const handleCardClick = useCallback((center: ServiceCenter) => {
    setActiveCenter((prev) => (prev?.name === center.name ? null : center));
  }, []);

  return (
    <section className="bg-[#050505] py-10 lg:py-16" id="find-service-center">
      {/* Section Header - Full width */}
      <div className="mx-auto w-full max-w-[1200px] px-4 sm:px-6 mb-8 lg:mb-12 text-center lg:text-left">
        <h2 className="font-montserrat mb-2 text-[32px] font-black italic uppercase leading-none tracking-tight text-white sm:text-[44px]">
          Find Your Nearest Service Center
        </h2>
        <p className="font-roboto mb-6 text-[15px] leading-relaxed text-white/70 sm:text-[16px]">
          Explore ELFA Electric authorized service centers in Karachi, Hyderabad, Multan, Peshawar, and Sahiwal.
        </p>
      </div>

      {/* Main Layout: List scrolls with page · Map stays sticky */}
      <div className="mx-auto flex w-full max-w-[1200px] flex-col gap-8 px-4 sm:px-6 lg:flex-row lg:items-start lg:gap-8">

        {/* Left Panel: Search + list (page scroll) */}
        <div className="flex w-full flex-col lg:w-[58%] xl:w-[55%]">
          {/* Search Bar */}
          <div className="mb-4 relative">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-white/30" strokeWidth={2} />
            <input
              type="text"
              placeholder="Search by city, area or service center name…"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="font-roboto w-full rounded-[4px] border border-white/10 bg-[#0a0a0a] py-3 pl-10 pr-10 text-[14px] text-white placeholder-white/30 outline-none transition-colors focus:border-brand-primary focus:ring-1 focus:ring-brand-primary/30"
            />
            {search && (
              <button
                onClick={() => setSearch("")}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-white/30 hover:text-white/60"
              >
                <X className="h-4 w-4" />
              </button>
            )}
          </div>
          <div className="mb-6 font-roboto text-[12px] text-white/30">
            {filteredCenters.length} service center{filteredCenters.length !== 1 ? "s" : ""} found
          </div>

          {/* Service center list */}
          <div className="flex flex-col">
            {filteredCenters.length > 0 ? (
              filteredCenters.map((c, idx) => (
                <ServiceCenterCard
                  key={`${c.name}-${idx}`}
                  center={c}
                  isActive={activeCenter?.name === c.name}
                  onClick={handleCardClick}
                />
              ))
            ) : (
              <div className="flex flex-col items-center justify-center py-20 text-center rounded-[8px] border border-white/5 bg-[#0a0a0a]">
                <MapPin className="mb-4 h-10 w-10 text-white/10" strokeWidth={1} />
                <p className="font-roboto text-[14px] text-white/30">No service centers found for &quot;{search}&quot;</p>
                <button onClick={() => setSearch("")} className="mt-3 font-roboto text-[13px] text-brand-primary hover:underline">
                  Clear search
                </button>
              </div>
            )}
          </div>
        </div>

        {/* Right Panel: sticky outer (no overflow) · clipped inner */}
        <aside className="w-full shrink-0 lg:sticky lg:top-32 lg:w-[42%] lg:self-start lg:pt-2 xl:w-[45%]">
          <div className="relative h-[320px] overflow-hidden rounded-[16px] border border-white/10 sm:h-[360px] lg:h-[min(620px,calc(100vh-11rem))]">
            {!activeCenter && (
              <div className="pointer-events-none absolute bottom-4 left-1/2 z-10 -translate-x-1/2">
                <div className="rounded-full bg-[#0a0a0a]/90 px-4 py-2 font-roboto text-[12px] text-white/50 backdrop-blur-md">
                  Click a service center card to zoom in
                </div>
              </div>
            )}
            <div className="absolute inset-0">
              <DynamicMap dealers={filteredCenters} activeDealer={activeCenter} />
            </div>
          </div>
        </aside>
      </div>
    </section>
  );
}
