"use client";

import { useMemo, useState, useCallback } from "react";
import { Building2, Phone, Navigation, Clock, CalendarCheck, MapPin, Search, X, Mail } from "lucide-react";
import dynamic from "next/dynamic";
import FlipButton from "@/components/ui/FlipButton";

function WhatsAppIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden>
      <path d="M20.5 3.5A11 11 0 0 0 2.1 17.8L1 23l5.3-1.1A11 11 0 0 0 12 23a11 11 0 0 0 8.5-19.5zM12 21a9 9 0 0 1-4.6-1.3l-.3-.2-3.1.7.7-3-.2-.3A9 9 0 1 1 12 21zm5-6.7c-.3-.1-1.6-.8-1.8-.9s-.4-.1-.6.1-.7.9-.8 1-.3.2-.6.1a7.4 7.4 0 0 1-2.2-1.4 8.2 8.2 0 0 1-1.5-1.9c-.2-.3 0-.4.1-.6l.4-.5.2-.3a.5.5 0 0 0 0-.5c0-.1-.6-1.4-.8-1.9s-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.8 11.8 11.8 0 0 0 4.5 4 15 15 0 0 0 1.5.6 3.6 3.6 0 0 0 1.7.1 2.7 2.7 0 0 0 1.8-1.2 2.2 2.2 0 0 0 .2-1.2c-.1-.1-.3-.2-.6-.3z" />
    </svg>
  );
}

export type Dealer = {
  name: string;
  address: string;
  phones: string[];
  email?: string;
  hours?: string;
  serviceCenter?: boolean;
  mapQuery?: string;
  mapLink?: string;
  coordinates?: [number, number];
};

export const CITIES = [
  "Karachi",
  "Hyderabad",
  "Khairpur Mir's",
  "Lahore",
  "Multan",
  "Rahim Yar Khan",
  "Rawalpindi",
  "Sahiwal",
  "Peshawar",
  "Bannu",
  "Gilgit",
] as const;

export type City = (typeof CITIES)[number];

export const dealersByCity: Record<City, Dealer[]> = {
  Karachi: [
    {
      name: "Flagship Store Karachi",
      address: "Plot 1-A, Shahra-e-Faisal, PECHS Extension Block 6, Karachi 74400",
      phones: ["021-111-113-532"],
      hours: "Mon – Sun, 11:00 am – 10:00 pm",
      mapQuery: "ELFA Electric Flagship Store Shahra-e-Faisal Karachi",
    },
    {
      name: "Smart Electric Wheels",
      address: "Shop No. U3, Al Fizza Glass Tower, Gulshan-e-Iqbal, Block 10A, Rashid Minhas Road, Karachi",
      phones: ["0315 8847869"],
      mapQuery: "Smart Electric Wheels Gulshan-e-Iqbal Karachi",
    },
    {
      name: "Hilal Motors",
      address: "Showroom No. 3, Hamza Homes, Main Khalid Bin Walid Road, Maniya Society, MCHS, Karachi",
      phones: ["0321-8959370"],
      mapQuery: "Hilal Motors Khalid Bin Walid Road Karachi",
    },
    {
      name: "Laox Electronics",
      address: "Yousaf Plaza, Pakistan Ave, Block 16, Federal B Area, Gulberg Town, Karachi",
      phones: ["0312-3440196", "021-36811407"],
      mapQuery: "Laox Electronics Federal B Area Karachi",
    },
    {
      name: "Mubashira Motors",
      address: "Shop No. 1, O-34, Korangi No. 3, Karachi",
      phones: ["0339-2399000"],
      mapQuery: "Mubashira Motors Korangi Karachi",
    },
    {
      name: "Auto Power",
      address: "Shop No. 05 & 06, Ruby Arcade, A.M.20 Shahrah-e-Liaquat, Off Akbar Road, Saddar, Karachi",
      phones: ["021-32717777", "0322-2578859"],
      email: "sales@autopower.com.pk",
      mapQuery: "Auto Power Saddar Karachi",
    },
    {
      name: "Green Wheels",
      address: "Shop #A40, National Complex, B-2 Rashid Minhas Rd, Block 10-A Gulshan-e-Iqbal, Karachi",
      phones: ["0333-8224263"],
      mapQuery: "Green Wheels Gulshan-e-Iqbal Karachi",
    },
    {
      name: "TK Dealership",
      address: "24 Commercial Street, DHA Phase 2 Commercial Area, Defence Housing Authority, Karachi",
      phones: ["0331-3617793"],
      mapQuery: "TK Dealership DHA Phase 2 Karachi",
    },
    {
      name: "Solàrizè Malir",
      address: "Shop No. 1, C-43/6 Malir Tanki, Kalaboard, Malir",
      phones: ["0333 2236876"],
      email: "Irfanafnan@hotmail.com",
      mapLink: "https://maps.app.goo.gl/kCDiVGtJFEhykhWf7",
    },
    {
      name: "Solàrizè Landhi",
      address: "Shop 2, House No. 60, Sector 1-C, Jaam Nagar, Landhi No. 1, Karachi",
      phones: ["0333 2236876"],
      email: "Irfanafnan@hotmail.com",
      mapLink: "https://maps.app.goo.gl/eixgH1rzk6mCyUxw5",
    },
    {
      name: "Al Noor Traders",
      address: "Shop No.27, Al-Burhan Arcade, Block-E, North Nazimabad, Karachi",
      phones: ["0345-2234827", "0345-2234857"],
      mapQuery: "Al Noor Traders North Nazimabad Karachi",
    },
    {
      name: "Bangash Green Energy",
      address: "B-30, Sunlay Arcade, Near Safoora Chowrangi, Kiran Hospital Road, Scheme 33, Karachi",
      phones: ["0330-2323264"],
      mapQuery: "Bangash Green Energy Scheme 33 Karachi",
    },
    {
      name: "Visdom EV",
      address: "Shop No. 6, Haroon Royal City Phase 1, Gulistan-e-Johar, Block 17, Karachi",
      phones: ["0331-0009579", "0301-2129910"],
      mapQuery: "Visdom EV Gulistan-e-Johar Karachi",
    },
    {
      name: "GreenWood Power 3S Service Center",
      address: "Shop no. G-16 Rufi Shopping Mall, Gulistan-e-Johar Block 18, Near Johar Chowrangi, Karachi",
      phones: ["0348-2037861"],
      mapQuery: "GreenWood Power Gulistan-e-Johar Karachi",
    },
    {
      name: "AGW Auto Solutions",
      address: "R-407, Incholi Cooperative Housing Society, Sector 24/A Scheme 33, Gulzar-e-Hijri, Karachi",
      phones: ["0318-2509267"],
      mapQuery: "AGW Auto Solutions Gulzar-e-Hijri Karachi",
    },
    {
      name: "BlueChip Technologies",
      address: "Showroom #29, Crown Garden, Block 4, Gulistan-e-Jauhar, Main University Road, Karachi",
      phones: ["0370-1335134"],
      mapQuery: "BlueChip Technologies Gulistan-e-Jauhar Karachi",
    },
    {
      name: "Dost EV",
      address: "Shop No. 3, SB-37, Usman Plaza, Block 13B, Main University Road, Karachi, opposite Bait-ul-Mukarram Masjid",
      phones: ["+92 336 2210388"],
      mapLink: "https://www.google.com/maps/place/24%C2%B054'26.9%22N+67%C2%B004'55.2%22E/@24.9074638,67.0794115,17z/data=!3m1!4b1!4m4!3m3!8m2!3d24.9074638!4d67.0819864",
      coordinates: [24.9074638, 67.0819864],
    },
    {
      name: "Mustafa Autos",
      address: "Shop D-4/1, Abid Square, Federal B Area, Naseerabad Block 7, Gulberg Town, Karachi, 75950, Pakistan",
      phones: ["0339-4045050"],
      email: "Mustafaautos2025@gmail.com",
      mapLink: "https://maps.app.goo.gl/4JzH6zXev3Jm2bgD6",
      coordinates: [24.929044, 67.066393],
    },
    {
      name: "Gen-Z Motors",
      address: "Shop No. A-10, KDA Flats, Phase 2, Shadman Town No. 1, Karachi Central, North Karachi Town",
      phones: ["0371-8092332"],
      email: "info@genzmotors.com",
      mapLink: "https://maps.app.goo.gl/BcXbWid93gH2Dck7A",
      coordinates: [24.9571342, 67.0600357],
    },
    {
      name: "Factory Price Shop",
      address: "Plot No. D-20, Manghopir Road, Karachi",
      phones: ["0300-1032091"],
      email: "shahzad.batla@gmail.com",
      mapLink: "https://maps.app.goo.gl/8ZkgbiFMByUfD2Bx7",
      coordinates: [24.9196789, 67.0161043],
    },
  ],
  Hyderabad: [
    {
      name: "ELFA Flagship Store",
      address: "G-14, Signature Tower & Mall, opposite Diplai Memon Society, beside Hyderabad Bakery, Jamshoro Road, Hyderabad",
      phones: ["0311-4863532"],
      mapQuery: "ELFA Flagship Store Hyderabad Signature Tower",
    },
    {
      name: "Future Bike EV",
      address: "Shop No. 27, New Saddar, Phase 2, Bond Street, Qasimabad, Hyderabad, Sindh",
      phones: ["0300-3010432"],
      mapQuery: "Future Bike EV Qasimabad Hyderabad",
    },
    {
      name: "Hyderabad EV's",
      address: "101, Doctors Lane, Bohra Bazar, Saddar, Hyderabad, Sindh",
      phones: ["0333-2601652", "0333-0323669"],
      mapQuery: "Hyderabad EVs Saddar Hyderabad",
    },
    {
      name: "AF Autos",
      address: "Main Bike Market, Khokhar Muhalla, near Gol Building, Hyderabad.",
      phones: ["0300-3048485"],
      email: "mfaisalmmemon@gmail.com",
      mapLink: "https://maps.app.goo.gl/wB98ad3dRzn8ixf17?g_st=aw",
      coordinates: [25.388503, 68.366879],
    },
    {
      name: "Abdullah EVs",
      address: "Shop # 1, Memon Heights, Near Wadhu Wah Gate, Wadhu Wah, Qasimabad, Hyderabad, 71000, Pakistan",
      phones: ["0311-3468433"],
      email: "waheedmemon596@gmail.com",
      mapLink: "https://maps.app.goo.gl/No4oKnk4MUWuSLdC6",
      coordinates: [25.413666, 68.33876],
    },
  ],
  "Khairpur Mir's": [
    {
      name: "Hasnain Motors",
      address: "Old National Highway, Karachi Road, Near Hyder Departmental Store, Khairpur Mir's, Sindh, Pakistan",
      phones: ["0300-2685138"],
      email: "fidahussain7356@gmail.com",
      mapLink: "https://maps.app.goo.gl/uysTAttCtZv9NEET9",
      coordinates: [27.531868, 68.764071],
    },
  ],
  Lahore: [
    {
      name: "ROZ Shopping Center",
      address: "3/15 B Opp. Al Fatah Electronics, Shalamar Link Road, Lahore",
      phones: ["03250769769"],
      mapQuery: "ROZ Shopping Center Shalamar Link Road Lahore",
    },
    {
      name: "Minhaj Traders – Workshop Stop",
      address: "Minhaj Traders, Workshop Stop, Walton Road, Lahore",
      phones: ["0345-4796204", "0322-090444"],
      email: "dildarhussainmughal77@gmail.com",
      mapLink: "https://maps.app.goo.gl/ow7zALuFMFA5gQWo6",
      coordinates: [31.4769444, 74.3595278],
    },
    {
      name: "Minhaj Traders – Koray Stop",
      address: "Minhaj Traders, Koray Stop, Walton Road, Lahore Cantt",
      phones: ["0345-4107546", "0301-7838457"],
      email: "sajidhussain221133@gmail.com",
      mapLink: "https://maps.app.goo.gl/5phZQhYmS6HaNW657",
      coordinates: [31.4928056, 74.3717222],
    },
    {
      name: "Minhaj Traders – Ghazi Road",
      address: "Minhaj Traders, Punjab Society, Near Malmo Bakery, Ghazi Road, Lahore",
      phones: ["0300-4893731", "0334-5912125"],
      email: "faroqshah700@gmail.com",
      mapLink: "https://maps.app.goo.gl/3G8vxDcX85sgKJFe6",
      coordinates: [31.4575, 74.3654167],
    },
    {
      name: "Minhaj Traders – Bedian Road",
      address: "Minhaj Traders, Bedian Road, Nadirabad, Lahore Cantt",
      phones: ["0313-4682020", "0333-1482080"],
      email: "Ahmayousafm@gmail.com",
      mapLink: "https://maps.app.goo.gl/76ypApFg2CsmrPMt6",
      coordinates: [31.4942222, 74.4047222],
    },
    {
      name: "SA Traders",
      address: "Gattah Factory, Sector D2, Near Mian Chowk, Green Town, Lahore",
      phones: ["0321-8420535", "0300-8420535"],
      email: "muhammadsaadbuttar81@gmail.com",
      mapLink: "https://maps.app.goo.gl/8vaYbDMjwXMEmqAP6",
      coordinates: [31.42980313563894, 74.3064279576718],
    },
  ],
  Multan: [
    {
      name: "Usama Autoz",
      address: "Usama Autoz, Near New Katchery, Matital Road, Multan",
      phones: ["0322 6680014"],
      email: "rajpoot.hamza9988@gmail.com",
      serviceCenter: true,
      mapLink: "https://maps.app.goo.gl/BWmaJB51KGhXHKN16",
    },
  ],
  "Rahim Yar Khan": [
    {
      name: "New Madina Auto Centre",
      address: "Near Ali Motor, Shahbazpur Road, Shalimar Town, Rahim Yar Khan",
      phones: ["0300-6743738"],
      mapLink: "https://maps.app.goo.gl/5N2T56gEv4ZKt5nP9?g_st=iw",
    },
  ],
  Rawalpindi: [
    {
      name: "The EV Store",
      address: "N-119, North Circular Road, Near Islamiya School No. 2, Waris Khan, Rawalpindi",
      phones: ["0343-5629919", "0333-5559645"],
      mapQuery: "The EV Store Waris Khan Rawalpindi",
    },
  ],
  Sahiwal: [
    {
      name: "AMZ Traders",
      address: "Shop No. 24, Opposite Rana Property Advisor, Main Market, Johar Town, Sahiwal.",
      phones: ["+92 315 9692974"],
      mapLink: "https://maps.app.goo.gl/9L2siT9yeew8tc766?g_st=iw",
    },
  ],
  Peshawar: [
    {
      name: "ELFA Electric Khyber 3S Center",
      address: "Khyber Plaza, Ground Floor, Opposite Allied Bank Limited, Dalazak Link Road, Main Kabotar Chowk, Peshawar.",
      phones: ["+92 326 0782827"],
      mapLink: "https://maps.app.goo.gl/4KnpWipJABJRLZkr9?g_st=ac",
    },
  ],
  Bannu: [
    {
      name: "FK Business Solution",
      address: "Plot 10, Industrial Area Township, Distt. Bannu, KPK",
      phones: ["0334-8860536", "0320-9158410"],
      email: "faheemkhan789@gmail.com",
      mapLink: "https://maps.app.goo.gl/HtmGNsvTEooohBpw8",
      coordinates: [33.013856, 70.69323],
    },
  ],
  Gilgit: [
    {
      name: "Everest Traders",
      address: "Everest Traders, W983+9PH, Naveed Shaheed Rd, near Salman Garments, Gilgit",
      phones: ["0343-5130001"],
      email: "naeem.hunzai@gmail.com",
      mapLink: "https://maps.app.goo.gl/qeTaNboCvZp5uCwV8",
      coordinates: [35.916075, 74.354325],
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

function getCityForDealer(dealer: Dealer): string {
  for (const [city, dealers] of Object.entries(dealersByCity)) {
    if (dealers.some((d) => d.name === dealer.name)) return city;
  }
  return "";
}

function DealerCard({
  dealer,
  isActive,
  onClick,
}: {
  dealer: Dealer;
  isActive: boolean;
  onClick: (d: Dealer) => void;
}) {
  const city = getCityForDealer(dealer);
  const whatsappNum = dealer.phones[0].replace(/[\s-]/g, "").replace(/^0/, "92");
  const mapsUrl = dealer.mapLink || `https://maps.google.com/?q=${encodeURIComponent(dealer.mapQuery || dealer.address)}`;

  return (
    <article
      onClick={() => onClick(dealer)}
      className={`group relative flex cursor-pointer flex-col gap-2.5 border-b border-white/[0.07] p-4 transition-all duration-200 sm:p-5 ${isActive
        ? "bg-[#0d1a0d] border-l-2 border-l-brand-primary"
        : "hover:bg-[#0a0a0a] hover:border-l-2 hover:border-l-brand-primary/40"
        }`}
    >
      {/* City tag */}
      <div className="flex items-center gap-2">
        <MapPin className="h-3.5 w-3.5 text-brand-primary" strokeWidth={2.5} />
        <span className="font-roboto text-[11px] font-bold uppercase tracking-[2px] text-brand-primary">
          {city}{dealer.serviceCenter && " · Service Center"}
        </span>
      </div>

      {/* Name */}
      <h3 className="font-montserrat text-[17px] font-bold uppercase tracking-wide text-white sm:text-[19px]">
        {dealer.name}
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
            {dealer.address}
          </a>
        </div>

        <div className="flex items-center gap-3">
          <Phone className="h-4 w-4 shrink-0 text-white/30" strokeWidth={1.5} />
          <div className="flex flex-wrap gap-x-3 gap-y-0.5">
            {dealer.phones.map((p) => (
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

        {!dealer.serviceCenter && (
          <div className="flex items-center gap-3">
            <Clock className="h-4 w-4 shrink-0 text-white/30" strokeWidth={1.5} />
            <span className="font-roboto text-[13px] leading-snug text-white/50">
              {dealer.hours ?? "Mon – Sat, 11:00 am – 8:00 pm"}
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
        {!dealer.serviceCenter && (
          <FlipButton
            shape="cut"
            href="/book-a-test-ride"
            onClick={(e) => e.stopPropagation()}
            variant="primary"
            icon={<CalendarCheck className="h-3 w-3" strokeWidth={2.5} />}
            className="rounded-[3px] px-3 py-1.5 text-[11px] tracking-wider"
          >
            Test Ride
          </FlipButton>
        )}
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
        {dealer.email && (
          <FlipButton
            shape="cut"
            href={`mailto:${dealer.email}`}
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

export default function DealersDirectory() {
  const [search, setSearch] = useState("");
  const [activeDealer, setActiveDealer] = useState<Dealer | null>(null);

  const allDealers = useMemo(() => Object.values(dealersByCity).flat(), []);

  const filteredDealers = useMemo(() => {
    if (!search.trim()) return allDealers;
    const q = search.toLowerCase();
    return allDealers.filter(
      (d) =>
        d.name.toLowerCase().includes(q) ||
        d.address.toLowerCase().includes(q) ||
        Object.keys(dealersByCity).some(
          (city) =>
            city.toLowerCase().includes(q) && dealersByCity[city as City].includes(d)
        )
    );
  }, [search, allDealers]);

  const handleCardClick = useCallback((dealer: Dealer) => {
    setActiveDealer((prev) => (prev?.name === dealer.name ? null : dealer));
  }, []);

  return (
    <section className="bg-[#050505] py-10 lg:py-16" id="find-dealer">
      {/* Section Header - Full width */}
      <div className="mx-auto w-full max-w-[1200px] px-4 sm:px-6 mb-8 lg:mb-12 text-center lg:text-left">
        <h2 className="font-montserrat mb-2 text-[32px] font-black italic uppercase leading-none tracking-tight text-white sm:text-[44px]">
          Find Your Nearest Location
        </h2>
        <p className="font-roboto mb-6 text-[15px] leading-relaxed text-white/70 sm:text-[16px]">
          Explore ELFA Electric locations in Karachi, Lahore, Peshawar, Hyderabad, Rahim Yar Khan, Rawalpindi and other cities.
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
              placeholder="Search by city, area or dealer name…"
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
            {filteredDealers.length} dealer{filteredDealers.length !== 1 ? "s" : ""} found
          </div>

          {/* Dealer list */}
          <div className="flex flex-col">
            {filteredDealers.length > 0 ? (
              filteredDealers.map((d, idx) => (
                <DealerCard
                  key={`${d.name}-${idx}`}
                  dealer={d}
                  isActive={activeDealer?.name === d.name}
                  onClick={handleCardClick}
                />
              ))
            ) : (
              <div className="flex flex-col items-center justify-center py-20 text-center rounded-[8px] border border-white/5 bg-[#0a0a0a]">
                <MapPin className="mb-4 h-10 w-10 text-white/10" strokeWidth={1} />
                <p className="font-roboto text-[14px] text-white/30">No dealers found for &quot;{search}&quot;</p>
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
            {!activeDealer && (
              <div className="pointer-events-none absolute bottom-4 left-1/2 z-10 -translate-x-1/2">
                <div className="rounded-full bg-[#0a0a0a]/90 px-4 py-2 font-roboto text-[12px] text-white/50 backdrop-blur-md">
                  Click a dealer card to zoom in
                </div>
              </div>
            )}
            <div className="absolute inset-0">
              <DynamicMap dealers={filteredDealers} activeDealer={activeDealer} />
            </div>
          </div>
        </aside>
      </div>
    </section>
  );
}
