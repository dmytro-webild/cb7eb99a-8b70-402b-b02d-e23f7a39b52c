"use client";

import { useState } from "react";
import Reveal from "@/components/kit/Reveal";
import Media from "@/components/kit/Media";

type SaleRecord = {
  id: string;
  makeModel: string;
  category: "Supercars & Exotics" | "Grand Tourers" | "Luxury SUVs" | "Executive Sedans";
  soldDate: string;
  mileage: string;
  engine: string;
  location: string;
  status: "SOLD" | "DELIVERED";
  imageSrc: string;
  imageAlt: string;
  highlights: string[];
  description: string;
};

const SALE_HISTORY_DATA: SaleRecord[] = [
  {
    id: "sale-gt3rs",
    makeModel: "Porsche GT3 RS",
    category: "Supercars & Exotics",
    soldDate: "Recently Sold",
    mileage: "Low Mileage",
    engine: "4.0L Naturally Aspirated Flat-6",
    location: "Miami, FL",
    status: "SOLD",
    imageSrc: "https://img.b2bpic.net/free-photo/happy-buyer-sitting-new-vehicle-holding-car-keys_342744-750.jpg",
    imageAlt: "Happy buyer sitting in new vehicle and holding car keys",
    highlights: ["Weissach Package", "PTS Paint-to-Sample", "Ceramic Composite Brakes"],
    description: "Sourced for a private collector in Florida. Complete with full stealth paint protection film and factory carbon bucket seats.",
  },
  {
    id: "sale-amg-gt",
    makeModel: "Mercedes-AMG GT Coupe",
    category: "Grand Tourers",
    soldDate: "Delivered",
    mileage: "Low Mileage",
    engine: "4.0L Biturbo V8 Hybrid",
    location: "Beverly Hills, CA",
    status: "DELIVERED",
    imageSrc: "https://img.b2bpic.net/free-photo/happy-customers-car-dealership_23-2149106171.jpg",
    imageAlt: "Happy customers in car dealership",
    highlights: ["Magno Matte Finish", "Burmester High-End Sound", "Carbon Exterior Package"],
    description: "Acquired directly through our executive concierge network and delivered in enclosed white-glove transport to Beverly Hills.",
  },
  {
    id: "sale-rangerover-sv",
    makeModel: "Range Rover SV Edition",
    category: "Luxury SUVs",
    soldDate: "Recently Sold",
    mileage: "Low Mileage",
    engine: "4.4L Twin-Turbo V8",
    location: "Aspen, CO",
    status: "SOLD",
    imageSrc: "https://img.b2bpic.net/free-photo/woman-enjoying-her-financially-independence-while-buying-car_23-2149434345.jpg",
    imageAlt: "Woman enjoying her financially independence while buying car",
    highlights: ["SV Bespoke Ceramic Controls", "Executive Class Rear Seating", "Custom Forged Wheels"],
    description: "Custom ordered and outfitted for winter climate travel. Delivered directly to private residence in Aspen with ceramic coating application.",
  },
  {
    id: "sale-ferrari-pista",
    makeModel: "Ferrari Pista Coupe",
    category: "Supercars & Exotics",
    soldDate: "Recently Sold",
    mileage: "Low Mileage",
    engine: "3.9L Twin-Turbo V8",
    location: "Scottsdale, AZ",
    status: "SOLD",
    imageSrc: "https://images.pexels.com/photos/1179863/pexels-photo-1179863.jpeg?auto=compress&cs=tinysrgb&w=1600",
    imageAlt: "red ferrari supercar sports car side view",
    highlights: ["Rosso Corsa Exterior", "Alcantara Racing Seats", "Ferrari Certification"],
    description: "Single-owner pristine specification with full main dealer service records and original factory accessories included.",
  },
  {
    id: "sale-bentley-cont",
    makeModel: "Bentley Continental GT Speed",
    category: "Grand Tourers",
    soldDate: "Delivered",
    mileage: "Low Mileage",
    engine: "6.0L Twin-Turbo W12",
    location: "Dallas, TX",
    status: "DELIVERED",
    imageSrc: "https://img.b2bpic.net/free-photo/modern-white-hatchback-driving-highway_169016-72413.jpg?_wi=1",
    imageAlt: "blue bentley continental gt luxury coupe",
    highlights: ["Mulliner Driving Specification", "Rotating Display", "Diamond Quilting"],
    description: "Transacted seamlessly for an executive client in Texas, featuring rare W12 powertrain and bespoke interior trim.",
  },
  {
    id: "sale-bmw-m5",
    makeModel: "BMW M5 Competition CS",
    category: "Executive Sedans",
    soldDate: "Recently Sold",
    mileage: "Low Mileage",
    engine: "4.4L Twin-Turbo V8",
    location: "New York, NY",
    status: "SOLD",
    imageSrc: "https://img.b2bpic.net/free-photo/happy-customers-car-dealership_23-2149106161.jpg",
    imageAlt: "Happy customers in car dealership",
    highlights: ["Limited Production Variant", "Gold Bronze Wheels", "Carbon Bucket Seats"],
    description: "Extremely rare CS variant procured through our private network and delivered to Manhattan collector.",
  },
];

const CATEGORIES = ["All Sales", "Supercars & Exotics", "Grand Tourers", "Luxury SUVs", "Executive Sedans"] as const;

export default function CarSaleHistory() {
  const [selectedCategory, setSelectedCategory] = useState<string>("All Sales");
  const [activeModalItem, setActiveModalItem] = useState<SaleRecord | null>(null);

  const filteredSales = selectedCategory === "All Sales"
    ? SALE_HISTORY_DATA
    : SALE_HISTORY_DATA.filter((s) => s.category === selectedCategory);

  return (
    <section id="history" className="py-[var(--section-space)] bg-background text-foreground relative overflow-hidden" aria-label="Car Sale History">
      <div className="w-[var(--container)] mx-auto">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 border-b border-border/60 pb-8">
          <div>
            <Reveal variant="blur" delay={0.05}>
              <span className="text-[length:var(--text-label)] uppercase tracking-[0.1em] text-accent font-medium block mb-2 font-sans">
                PROVENANCE & LEDGER
              </span>
            </Reveal>
            <Reveal variant="up" delay={0.1}>
              <h2 className="text-[length:var(--text-h1)] [font-family:var(--font-heading)] font-light tracking-[var(--heading-tracking)] leading-[var(--heading-leading)] uppercase">
                CAR SALE HISTORY
              </h2>
            </Reveal>
          </div>
          <Reveal variant="fade" delay={0.2} className="max-w-md">
            <p className="text-[length:var(--text-body)] text-foreground/70 font-sans leading-relaxed">
              A curated archive of high-value luxury motorcars, supercars, and limited editions successfully acquired, verified, and delivered to clients across North America.
            </p>
          </Reveal>
        </div>

        {/* Stats Row */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-12">
          <Reveal variant="up" delay={0.15} className="p-6 bg-card border border-border/70 rounded-none">
            <span className="text-[length:var(--text-label)] uppercase tracking-[0.06em] text-foreground/50 block mb-1 font-sans">Sales Volume</span>
            <p className="text-2xl lg:text-3xl [font-family:var(--font-heading)] font-light text-foreground">Verified</p>
            <span className="text-[length:var(--text-label)] uppercase tracking-[0.06em] text-accent mt-1 block font-sans">Private Transactions</span>
          </Reveal>

          <Reveal variant="up" delay={0.2} className="p-6 bg-card border border-border/70 rounded-none">
            <span className="text-[length:var(--text-label)] uppercase tracking-[0.06em] text-foreground/50 block mb-1 font-sans">Vehicles Delivered</span>
            <p className="text-2xl lg:text-3xl [font-family:var(--font-heading)] font-light text-foreground">Nationwide</p>
            <span className="text-[length:var(--text-label)] uppercase tracking-[0.06em] text-accent mt-1 block font-sans">Enclosed Transport</span>
          </Reveal>

          <Reveal variant="up" delay={0.25} className="p-6 bg-card border border-border/70 rounded-none">
            <span className="text-[length:var(--text-label)] uppercase tracking-[0.06em] text-foreground/50 block mb-1 font-sans">Inspection Standard</span>
            <p className="text-2xl lg:text-3xl [font-family:var(--font-heading)] font-light text-foreground">Multi-Point</p>
            <span className="text-[length:var(--text-label)] uppercase tracking-[0.06em] text-accent mt-1 block font-sans">Certified Provenance</span>
          </Reveal>

          <Reveal variant="up" delay={0.3} className="p-6 bg-card border border-border/70 rounded-none">
            <span className="text-[length:var(--text-label)] uppercase tracking-[0.06em] text-foreground/50 block mb-1 font-sans">Client Satisfaction</span>
            <p className="text-2xl lg:text-3xl [font-family:var(--font-heading)] font-light text-foreground">Premium</p>
            <span className="text-[length:var(--text-label)] uppercase tracking-[0.06em] text-accent mt-1 block font-sans">Collector Preferred</span>
          </Reveal>
        </div>

        {/* Category Filters */}
        <Reveal variant="fade" delay={0.25} className="flex flex-wrap items-center gap-2 mb-10">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-4 py-2 text-[length:var(--text-small)] font-sans uppercase tracking-wider transition-colors rounded-[var(--radius-button)] ${
                selectedCategory === cat
                  ? "bg-primary text-primary-foreground font-medium"
                  : "bg-card text-foreground/70 hover:text-foreground border border-border/80 hover:border-foreground/40"
              }`}
            >
              {cat}
            </button>
          ))}
        </Reveal>

        {/* Sales Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {filteredSales.map((item, idx) => (
            <Reveal key={item.id} variant="up" delay={0.1 + idx * 0.05}>
              <div className="group bg-card border border-border/80 rounded-none overflow-hidden flex flex-col h-full hover:border-accent/60 transition-colors duration-300">
                {/* Image Container */}
                <div className="relative aspect-[16/10] bg-muted overflow-hidden">
                  <Media
                    src={item.imageSrc}
                    alt={item.imageAlt}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                  />
                  <div className="absolute top-3 left-3 bg-primary/90 backdrop-blur-md text-primary-foreground px-2.5 py-1 text-[length:var(--text-label)] uppercase tracking-wider font-sans font-medium rounded-none">
                    {item.status} • {item.soldDate}
                  </div>
                  <div className="absolute top-3 right-3 bg-background/80 backdrop-blur-md text-foreground px-2.5 py-1 text-[length:var(--text-label)] font-sans rounded-none border border-border/50">
                    {item.location}
                  </div>
                </div>

                {/* Content */}
                <div className="p-6 flex flex-col flex-grow justify-between">
                  <div>
                    <div className="flex items-center justify-between text-[length:var(--text-label)] uppercase tracking-[0.06em] text-foreground/50 font-sans mb-2">
                      <span>{item.category}</span>
                      <span>{item.mileage}</span>
                    </div>

                    <h3 className="text-[length:var(--text-h3)] [font-family:var(--font-heading)] font-light uppercase tracking-[var(--heading-tracking)] mb-3 group-hover:text-accent transition-colors">
                      {item.makeModel}
                    </h3>

                    <p className="text-[length:var(--text-body)] text-foreground/70 font-sans line-clamp-2 mb-4 leading-relaxed">
                      {item.description}
                    </p>

                    {/* Highlights chips */}
                    <div className="flex flex-wrap gap-1.5 mb-6">
                      {item.highlights.map((h, i) => (
                        <span key={i} className="text-[length:var(--text-label)] uppercase tracking-[0.06em] bg-background text-foreground/80 border border-border/80 px-2.5 py-1 rounded-none font-sans">
                          {h}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="pt-4 border-t border-border/50 flex items-center justify-between gap-2">
                    <span className="text-[length:var(--text-label)] uppercase tracking-[0.06em] text-foreground/50 font-sans truncate">Engine: {item.engine}</span>
                    <button
                      onClick={() => setActiveModalItem(item)}
                      className="btn-secondary !py-1 !px-3.5 text-xs shrink-0"
                    >
                      <span className="btn-label">Provenance</span>
                    </button>
                  </div>
                </div>
              </div>
            </Reveal>
          ))}
        </div>

        {/* Provenance Details Modal */}
        {activeModalItem && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-background/80 backdrop-blur-md animate-in fade-in">
            <div className="bg-card border border-border max-w-lg w-full p-6 sm:p-8 rounded-none shadow-2xl relative">
              <button
                onClick={() => setActiveModalItem(null)}
                className="absolute top-4 right-4 text-foreground/50 hover:text-foreground p-1 transition-colors"
                aria-label="Close modal"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>

              <div className="mb-4">
                <span className="text-[length:var(--text-label)] font-sans text-accent uppercase tracking-widest block mb-1">
                  SOLD RECORD #{activeModalItem.id.toUpperCase()}
                </span>
                <h3 className="text-[length:var(--text-h2)] [font-family:var(--font-heading)] font-light uppercase tracking-[var(--heading-tracking)]">
                  {activeModalItem.makeModel}
                </h3>
              </div>

              <div className="relative aspect-video rounded-none overflow-hidden mb-5 border border-border/70">
                <Media src={activeModalItem.imageSrc} alt={activeModalItem.imageAlt} className="w-full h-full object-cover" />
              </div>

              <div className="grid grid-cols-2 gap-3 text-[length:var(--text-small)] font-sans bg-background p-4 rounded-none border border-border/60 mb-5">
                <div>
                  <span className="text-foreground/50 block text-[length:var(--text-label)] uppercase tracking-wider">Sale Period:</span>
                  <span className="font-medium text-foreground">{activeModalItem.soldDate}</span>
                </div>
                <div>
                  <span className="text-foreground/50 block text-[length:var(--text-label)] uppercase tracking-wider">Delivery Region:</span>
                  <span className="font-medium text-foreground">{activeModalItem.location}</span>
                </div>
                <div>
                  <span className="text-foreground/50 block text-[length:var(--text-label)] uppercase tracking-wider">Odometer:</span>
                  <span className="font-medium text-foreground">{activeModalItem.mileage}</span>
                </div>
                <div>
                  <span className="text-foreground/50 block text-[length:var(--text-label)] uppercase tracking-wider">Powertrain:</span>
                  <span className="font-medium text-foreground">{activeModalItem.engine}</span>
                </div>
              </div>

              <p className="text-[length:var(--text-body)] text-foreground/70 font-sans leading-relaxed mb-6">
                {activeModalItem.description}
              </p>

              <div className="flex justify-end gap-3">
                <button
                  onClick={() => setActiveModalItem(null)}
                  className="btn-secondary !py-1.5 !px-4 text-xs"
                >
                  <span className="btn-label">Close Record</span>
                </button>
                <a
                  href="#contact"
                  onClick={() => setActiveModalItem(null)}
                  className="btn-primary !py-1.5 !px-4 text-xs"
                >
                  <span className="btn-label">Inquire Similar Model</span>
                </a>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
