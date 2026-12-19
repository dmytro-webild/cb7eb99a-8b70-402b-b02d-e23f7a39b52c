import { useState, useMemo } from "react";
import { motion, useReducedMotion, AnimatePresence } from "motion/react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import {
  Search,
  Gauge,
  Zap,
  ShieldCheck,
  ChevronRight,
  X,
  Car,
  Filter,
  CheckCircle2,
} from "lucide-react";
import { useKitMotion } from "@/components/kit/kitMotion";
import Media from "@/components/kit/Media";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

export type VehicleItem = {
  id: string;
  title: string;
  make: string;
  category: "Executive Sedans" | "Supercars & Exotics" | "Luxury SUVs" | "Grand Tourers";
  price: string;
  tag: "SOURCED TO ORDER" | "FEATURED FLEET" | "ON-DEMAND" | "CUSTOM SPEC";
  imageSrc: string;
  imageAlt: string;
  specs: {
    engine: string;
    hp: string;
    acceleration: string;
    mileage: string;
    drivetrain: string;
    transmission: string;
    exteriorColor: string;
    interiorColor: string;
    stockId: string;
  };
  highlights: string[];
  description: string;
};

const defaultVehicles: VehicleItem[] = [
  {
    id: "executive-fleet",
    title: "Executive Sedan Fleet Sourcing",
    make: "BMW & Mercedes",
    category: "Executive Sedans",
    price: "Sourced to Order",
    tag: "FEATURED FLEET",
    imageSrc: "https://img.b2bpic.net/free-photo/modern-white-hatchback-driving-highway_169016-72413.jpg?_wi=2",
    imageAlt: "Executive sedan fleet luxury vehicle",
    specs: {
      engine: "3.0L Turbo I6 / V8 Options",
      hp: "Bespoke Powertrains",
      acceleration: "Executive Fleet Spec",
      mileage: "Factory New / Delivery Miles",
      drivetrain: "Intelligent AWD / RWD",
      transmission: "8-Speed Automatic",
      exteriorColor: "Custom Order Palette",
      interiorColor: "Executive Leather Suite",
      stockId: "FLEET-EXEC-01",
    },
    highlights: [
      "Bespoke corporate and executive transport fleet procurement",
      "Executive Rear Seating Suites & Theatre entertainment packages",
      "Tailored lease, purchase, and multi-vehicle delivery agreements",
      "Full factory warranty and white-glove enclosed delivery",
    ],
    description: "We procure and deliver executive flagship sedans (BMW 7 Series, Mercedes-Maybach S-Class, Audi A8) configured precisely to corporate or executive transport specifications.",
  },
  {
    id: "exotic-fleet",
    title: "Supercar & Exotic Fleet Acquisition",
    make: "Porsche & Ferrari",
    category: "Supercars & Exotics",
    price: "Sourced to Order",
    tag: "SOURCED TO ORDER",
    imageSrc: "https://images.pexels.com/photos/1179863/pexels-photo-1179863.jpeg?auto=compress&cs=tinysrgb&w=1600&_wi=1",
    imageAlt: "Porsche GT3 RS exotic supercar fleet sourcing",
    specs: {
      engine: "Naturally Aspirated / Twin-Turbo V8/V10",
      hp: "High-Output Performance",
      acceleration: "Track Performance Spec",
      mileage: "Collector / Mint Spec",
      drivetrain: "Rear-Wheel Drive / Performance AWD",
      transmission: "Dual-Clutch PDK / Sequential",
      exteriorColor: "Heritage & PTS Color Specs",
      interiorColor: "Race-Tex / Lightweight Carbon Buckets",
      stockId: "FLEET-EXOTIC-02",
    },
    highlights: [
      "Access to off-market and limited-production exotic sports cars",
      "Weissach, Clubsport, and aero-package sourcing",
      "Comprehensive multi-point mechanical inspection & history verification",
      "Worldwide enclosed transport and door-to-door concierge delivery",
    ],
    description: "Curated exotic vehicle procurement for private collectors and enthusiast fleets. We locate hard-to-find build slots, Weissach packages, and mint-condition supercars.",
  },
  {
    id: "amg-performance-fleet",
    title: "AMG & Performance Coupe Fleet",
    make: "Mercedes-AMG",
    category: "Supercars & Exotics",
    price: "Sourced to Order",
    tag: "ON-DEMAND",
    imageSrc: "https://img.b2bpic.net/free-photo/futuristic-sports-car_23-2151955580.jpg",
    imageAlt: "Mercedes AMG GT performance sports car",
    specs: {
      engine: "4.0L Handcrafted AMG V8 Biturbo",
      hp: "V8 Biturbo Power",
      acceleration: "Sub-3.5s Sprint Spec",
      mileage: "Low Miles / New",
      drivetrain: "AMG Performance 4MATIC+",
      transmission: "AMG SPEEDSHIFT MCT 9-Speed",
      exteriorColor: "MANUFAKTUR Custom Paint",
      interiorColor: "Nappa Leather / Contrast Stitching",
      stockId: "FLEET-PERF-03",
    },
    highlights: [
      "Active Roll Stabilization and active aerodynamics configuration",
      "AMG Track Pace telemetry & Burmester high-end sound options",
      "Complete multi-vehicle fleet matching for luxury rental or corporate showcase",
      "Direct factory network procurement across North America and Europe",
    ],
    description: "Handcrafted V8 Biturbo performance coupes procured on demand. Engineered for clients seeking aggressive styling, all-wheel drive stability, and luxury refinement.",
  },
  {
    id: "luxury-suv-fleet",
    title: "Luxury & VIP SUV Fleet Sourcing",
    make: "Range Rover & Porsche",
    category: "Luxury SUVs",
    price: "Sourced to Order",
    tag: "CUSTOM SPEC",
    imageSrc: "https://images.pexels.com/photos/1179863/pexels-photo-1179863.jpeg?auto=compress&cs=tinysrgb&w=1600&_wi=2",
    imageAlt: "Range Rover SV luxury SUV fleet sourcing",
    specs: {
      engine: "Twin-Turbo V8 / Mild-Hybrid Options",
      hp: "High-Capacity V8",
      acceleration: "Executive SUV Power",
      mileage: "Delivery Miles",
      drivetrain: "Intelligent All-Wheel Drive",
      transmission: "8-Speed Automatic",
      exteriorColor: "Satin / Gloss Custom Finishes",
      interiorColor: "SV Serenity 4-Seat Executive Suite",
    stockId: "FLEET-SUV-04",
    },
    highlights: [
      "4-Seat Executive Class suites with deployable tables and massage",
      "Armored and VIP security transport preparation options",
      "Multi-vehicle executive fleet orders for corporate escorts",
      "Active noise cancellation and acoustic luxury cabin packages",
    ],
    description: "Ultra-luxury SUV fleets (Range Rover SV, Porsche Cayenne Turbo, Escalade IQ) tailored for high-profile client transport, executive mobility, and VIP fleets.",
  },
  {
    id: "grand-tourer-fleet",
    title: "Grand Tourer Fleet Procurement",
    make: "Bentley & Aston Martin",
    category: "Grand Tourers",
    price: "Sourced to Order",
    tag: "FEATURED FLEET",
    imageSrc: "https://images.pexels.com/photos/1179863/pexels-photo-1179863.jpeg?auto=compress&cs=tinysrgb&w=1600&_wi=3",
    imageAlt: "Bentley Continental GT grand tourer",
    specs: {
      engine: "W12 / Twin-Turbo V8 Engine",
      hp: "High-Torque Grand Tourer",
      acceleration: "Sub-3.8s Sprint Spec",
      mileage: "Delivery Miles",
      drivetrain: "Active All-Wheel Drive",
      transmission: "8-Speed Dual-Clutch",
      exteriorColor: "Satin Pearl & Metallic Custom",
      interiorColor: "Mulliner Diamond Quill Leather",
      stockId: "FLEET-GT-05",
    },
    highlights: [
      "Bentley Rotating Display & Naim Audio system options",
      "Mulliner bespoke leather tailoring and trim finishes",
      "Long-distance high-comfort performance capability",
      "Concierge procurement across verified global dealer channels",
    ],
    description: "The peak of bespoke long-distance luxury. We source bespoke Continental GT W12 and Aston Martin DB12 models to complete high-end private vehicle collections.",
  },
  {
    id: "performance-sedan-fleet",
    title: "High-Performance Fleet Options",
    make: "Audi RS & BMW M",
    category: "Executive Sedans",
    price: "Sourced to Order",
    tag: "ON-DEMAND",
    imageSrc: "https://images.pexels.com/photos/1179863/pexels-photo-1179863.jpeg?auto=compress&cs=tinysrgb&w=1600&_wi=4",
    imageAlt: "Audi RS7 performance sedan fleet",
    specs: {
      engine: "4.0L Twin-Turbo V8 TFSI",
      hp: "quattro Launch Spec",
      acceleration: "Track-Tested Sprint",
      mileage: "Mint / Delivery Miles",
      drivetrain: "quattro Permanent AWD / Sport Diff",
      transmission: "8-Speed Tiptronic",
      exteriorColor: "Nardo Gray & Custom Colors",
      interiorColor: "RS Valcona Leather Suite",
      stockId: "FLEET-RS-06",
    },
    highlights: [
      "Dynamic Package Plus and ceramic brake options",
      "Bang & Olufsen Advanced 3D surround sound",
      "Versatile 5-door executive sportback versatility",
      "Immediate acquisition assistance through dealer network",
    ],
    description: "Extreme performance combined with 5-door utility. Ideal for clients requiring everyday usability with track-ready power and all-weather traction.",
  },
];

const categories = [
  "All Fleet Lineup",
  "Executive Sedans",
  "Supercars & Exotics",
  "Luxury SUVs",
  "Grand Tourers",
] as const;

type VehicleInventoryShowcaseProps = {
  vehicles?: VehicleItem[];
  label?: string;
  title?: string;
  subtitle?: string;
  className?: string;
};

const ease: [number, number, number, number] = [0.215, 0.61, 0.355, 1];

export default function VehicleInventoryShowcase({
  vehicles = defaultVehicles,
  label = "DEALER FLEET",
  title = "FLEET LINEUP & SOURCING",
  subtitle = "NART Auto procures, manages, and delivers custom luxury dealer fleets on demand. We do not publish static inventory—every vehicle is acquired and tailored to your exact specification.",
  className,
}: VehicleInventoryShowcaseProps) {
  const reduce = useReducedMotion();
  const kit = useKitMotion();

  const [activeCategory, setActiveCategory] = useState<string>("All Fleet Lineup");
  const [searchQuery, setSearchQuery] = useState("");
  const [sortBy, setSortBy] = useState<"featured" | "name">("featured");
  const [selectedVehicle, setSelectedVehicle] = useState<VehicleItem | null>(null);

  const filteredVehicles = useMemo(() => {
    return vehicles
      .filter((v) => {
        const matchesCategory = activeCategory === "All Fleet Lineup" || v.category === activeCategory;
        const matchesSearch =
          v.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
          v.make.toLowerCase().includes(searchQuery.toLowerCase()) ||
          v.specs.engine.toLowerCase().includes(searchQuery.toLowerCase()) ||
          v.specs.drivetrain.toLowerCase().includes(searchQuery.toLowerCase());
        return matchesCategory && matchesSearch;
      })
      .sort((a, b) => {
        if (sortBy === "name") return a.title.localeCompare(b.title);
        return 0;
      });
  }, [vehicles, activeCategory, searchQuery, sortBy]);

  const featuredSpotlight = useMemo(() => {
    return vehicles.find((v) => v.tag === "FEATURED FLEET") || vehicles[0];
  }, [vehicles]);

  return (
    <section
      id="inventory"
      aria-label="Dealer Fleet & Procurement Capabilities"
      className={cn("relative py-[var(--section-space)] text-foreground overflow-hidden", className)}
    >
      <div className="mx-auto w-[var(--container)] flex flex-col gap-[clamp(2rem,4vw,3.5rem)]">
        {/* Section Header */}
        <div className="flex flex-col gap-3 max-w-3xl">
          <motion.div
            initial={reduce ? false : { opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: kit.base, ease }}
            className="flex items-center gap-2"
          >
            <span className="inline-block size-2 rounded-full bg-accent" />
            <p className="text-[length:var(--text-label)] tracking-[var(--label-tracking)] uppercase text-accent font-mono">
              {label}
            </p>
          </motion.div>

          <motion.h2
            initial={reduce ? false : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: kit.slow, ease, delay: 0.1 }}
            className="text-[length:var(--text-h1)] [font-family:var(--font-heading)] [text-transform:var(--display-case,uppercase)] [font-weight:var(--heading-weight)] leading-[var(--heading-leading)] tracking-[var(--heading-tracking)]"
          >
            {title}
          </motion.h2>

          {subtitle && (
            <motion.p
              initial={reduce ? false : { opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: kit.base, ease, delay: 0.2 }}
              className="text-[length:var(--text-body-lg)] text-foreground/70"
            >
              {subtitle}
            </motion.p>
          )}

          {/* On-Demand Notice Banner */}
          <motion.div
            initial={reduce ? false : { opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: kit.base, ease, delay: 0.25 }}
            className="mt-2 p-4 border border-accent/40 bg-card flex items-start gap-3"
          >
            <ShieldCheck className="size-5 text-accent shrink-0 mt-0.5" />
            <div className="text-xs text-foreground/80 leading-relaxed font-sans">
              <span className="font-semibold text-foreground uppercase font-mono block mb-0.5">On-Demand Fleet Model</span>
              We do not display public vehicle inventory. Our concierge team acquires, inspects, and transports vehicles directly matching your desired brand, trim, and spec.
            </div>
          </motion.div>
        </div>

        {/* Featured Flagship Spotlight */}
        {featuredSpotlight && (
          <motion.div
            initial={reduce ? false : { opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: kit.slow, ease }}
            className="kit-card relative border border-border bg-card p-6 lg:p-10"
          >
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-7 flex flex-col gap-6">
                <div className="flex flex-wrap items-center gap-3">
                  <span className="px-3 py-1 bg-accent text-accent-foreground text-[length:var(--text-label)] font-mono tracking-wider uppercase">
                    FLEET CAPABILITY SPOTLIGHT
                  </span>
                  <span className="px-3 py-1 bg-foreground/10 text-foreground text-[length:var(--text-label)] font-mono uppercase">
                    ON-DEMAND SOURCING
                  </span>
                </div>

                <div className="flex flex-col gap-2">
                  <h3 className="text-[length:var(--text-h2)] [font-family:var(--font-heading)] [text-transform:var(--display-case,uppercase)] leading-tight">
                    {featuredSpotlight.title}
                  </h3>
                  <p className="text-foreground/70 text-sm">{featuredSpotlight.description}</p>
                </div>

                {/* Specs quick grid */}
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-4 border-t border-border">
                  <div>
                    <p className="text-[length:var(--text-label)] text-foreground/50 uppercase font-mono">Engine Options</p>
                    <p className="text-xs font-medium text-foreground truncate">{featuredSpotlight.specs.engine}</p>
                  </div>
                  <div>
                    <p className="text-[length:var(--text-label)] text-foreground/50 uppercase font-mono">Powertrain</p>
                    <p className="text-xs font-medium text-foreground">{featuredSpotlight.specs.hp}</p>
                  </div>
                  <div>
                    <p className="text-[length:var(--text-label)] text-foreground/50 uppercase font-mono">Delivery</p>
                    <p className="text-xs font-medium text-foreground">{featuredSpotlight.specs.mileage}</p>
                  </div>
                  <div>
                    <p className="text-[length:var(--text-label)] text-foreground/50 uppercase font-mono">Pricing</p>
                    <p className="text-sm font-semibold text-accent">{featuredSpotlight.price}</p>
                  </div>
                </div>

                <div className="flex flex-wrap gap-4 pt-2">
                  <button
                    onClick={() => setSelectedVehicle(featuredSpotlight)}
                    className="btn-primary"
                  >
                    <span className="btn-label">Request Fleet Spec</span>
                  </button>
                  <a href="#contact" className="btn-secondary">
                    <span className="btn-label">Inquire About Fleet</span>
                  </a>
                </div>
              </div>

              <div className="lg:col-span-5 relative group overflow-hidden border border-border">
                <Media
                  src={featuredSpotlight.imageSrc}
                  alt={featuredSpotlight.imageAlt}
                  className="w-full aspect-[16/10] object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute top-4 right-4 bg-background/90 backdrop-blur px-3 py-1 text-xs font-semibold text-foreground border border-border font-mono">
                  {featuredSpotlight.price}
                </div>
              </div>
            </div>
          </motion.div>
        )}

        {/* Filter & Search Bar */}
        <div className="flex flex-col gap-6 pt-4 border-t border-border">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            {/* Category Tabs */}
            <div className="flex flex-wrap items-center gap-2">
              {categories.map((cat) => {
                const isActive = activeCategory === cat;
                return (
                  <button
                    key={cat}
                    onClick={() => setActiveCategory(cat)}
                    className={cn(
                      "px-4 py-2 text-xs font-mono uppercase transition-colors border",
                      isActive
                        ? "bg-primary text-primary-foreground border-primary"
                        : "bg-card text-foreground/80 border-border hover:border-foreground/40"
                    )}
                  >
                    {cat}
                  </button>
                );
              })}
            </div>

            {/* Search & Sort */}
            <div className="flex items-center gap-3 w-full lg:w-auto">
              <div className="relative flex-1 lg:w-64">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-foreground/40" />
                <input
                  type="text"
                  placeholder="Search fleet, V8, AWD..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-9 pr-3 py-2 bg-card text-xs text-foreground border border-border font-sans placeholder:text-foreground/40 focus:border-foreground focus:outline-none"
                />
                {searchQuery && (
                  <button
                    onClick={() => setSearchQuery("")}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-foreground/40 hover:text-foreground"
                  >
                    <X className="size-3.5" />
                  </button>
                )}
              </div>

              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as "featured" | "name")}
                className="bg-card text-xs text-foreground border border-border px-3 py-2 font-sans focus:border-foreground focus:outline-none"
              >
                <option value="featured">Sort: Featured</option>
                <option value="name">Sort: Model Name</option>
              </select>
            </div>
          </div>
        </div>

        {/* Fleet Capabilities Grid */}
        {filteredVehicles.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
            {filteredVehicles.map((vehicle, index) => (
              <motion.div
                key={vehicle.id}
                initial={reduce ? false : { opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.1 }}
                transition={{ duration: kit.base, ease, delay: (index % 3) * 0.1 }}
                className="kit-card group flex flex-col border border-border bg-card hover:border-accent/60 transition-colors duration-300"
              >
                {/* Vehicle Image */}
                <div className="relative aspect-[16/10] w-full overflow-hidden border-b border-border">
                  <Media
                    src={vehicle.imageSrc}
                    alt={vehicle.imageAlt}
                    className="size-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute top-3 left-3 flex flex-wrap gap-2">
                    <span className="bg-foreground text-background px-2.5 py-1 text-[0.625rem] font-mono uppercase tracking-wider">
                      {vehicle.tag}
                    </span>
                  </div>
                  <div className="absolute bottom-3 right-3 bg-background/95 backdrop-blur px-3 py-1 text-xs font-semibold text-foreground border border-border font-mono">
                    {vehicle.price}
                  </div>
                </div>

                {/* Card Content */}
                <div className="p-6 flex flex-col flex-1 gap-4">
                  <div>
                    <p className="text-[length:var(--text-label)] uppercase tracking-[var(--label-tracking)] text-accent font-mono mb-1">
                      {vehicle.category}
                    </p>
                    <h3 className="text-[length:var(--text-h3)] [font-family:var(--font-heading)] [text-transform:var(--display-case,uppercase)] leading-tight text-foreground">
                      {vehicle.title}
                    </h3>
                  </div>

                  {/* Quick specs list */}
                  <div className="grid grid-cols-2 gap-2 text-[0.75rem] py-3 border-y border-border">
                    <div className="flex items-center gap-1.5 text-foreground/80">
                      <Zap className="size-3.5 text-accent shrink-0" />
                      <span className="truncate font-sans">{vehicle.specs.hp}</span>
                    </div>
                    <div className="flex items-center gap-1.5 text-foreground/80">
                      <Gauge className="size-3.5 text-accent shrink-0" />
                      <span className="truncate font-sans">{vehicle.specs.acceleration}</span>
                    </div>
                    <div className="flex items-center gap-1.5 text-foreground/80">
                      <Car className="size-3.5 text-accent shrink-0" />
                      <span className="truncate font-sans">{vehicle.specs.drivetrain}</span>
                    </div>
                    <div className="flex items-center gap-1.5 text-foreground/80">
                      <ShieldCheck className="size-3.5 text-accent shrink-0" />
                      <span className="truncate font-sans">{vehicle.specs.mileage}</span>
                    </div>
                  </div>

                  {/* Card actions */}
                  <div className="mt-auto flex items-center justify-between gap-3 pt-2">
                    <button
                      onClick={() => setSelectedVehicle(vehicle)}
                      className="text-xs font-medium text-foreground hover:text-accent flex items-center gap-1 group/btn font-sans"
                    >
                      <span>Sourcing Options</span>
                      <ChevronRight className="size-3.5 transition-transform group-hover/btn:translate-x-0.5" />
                    </button>

                    <a
                      href="#contact"
                      className="btn-secondary text-xs !min-h-[2.25rem] !px-3"
                    >
                      <span className="btn-label">Inquire</span>
                    </a>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        ) : (
          <div className="p-12 text-center border border-dashed border-border bg-card flex flex-col items-center gap-3">
            <Filter className="size-8 text-foreground/40" />
            <p className="text-base font-medium">No fleet categories match your search criteria.</p>
            <p className="text-xs text-foreground/60 max-w-md">
              Try adjusting your category filter or search keywords. You can also contact our concierge team to submit a custom vehicle sourcing request.
            </p>
            <button
              onClick={() => {
                setActiveCategory("All Fleet Lineup");
                setSearchQuery("");
              }}
              className="btn-secondary mt-2"
            >
              <span className="btn-label">Clear Filters</span>
            </button>
          </div>
        )}
      </div>

      {/* Fleet Specification & Sourcing Modal */}
      <AnimatePresence>
        {selectedVehicle && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-background/80 backdrop-blur-md">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.2 }}
              className="relative w-full max-w-4xl max-h-[90vh] overflow-y-auto border border-border bg-card p-6 lg:p-8 shadow-2xl kit-card"
            >
              {/* Modal Close Button */}
              <button
                onClick={() => setSelectedVehicle(null)}
                className="absolute top-4 right-4 p-2 text-foreground/60 hover:text-foreground border border-border bg-background transition-colors"
                aria-label="Close fleet details"
              >
                <X className="size-5" />
              </button>

              <div className="flex flex-col gap-6">
                {/* Header */}
                <div className="flex flex-col gap-1 pr-8">
                  <div className="flex items-center gap-2">
                    <span className="px-2.5 py-0.5 bg-accent text-accent-foreground text-[0.625rem] font-mono uppercase">
                      {selectedVehicle.tag}
                    </span>
                    <span className="text-xs text-foreground/60 font-mono">Ref ID: {selectedVehicle.specs.stockId}</span>
                  </div>
                  <h2 className="text-[length:var(--text-h2)] [font-family:var(--font-heading)] [text-transform:var(--display-case,uppercase)] leading-tight">
                    {selectedVehicle.title}
                  </h2>
                  <p className="text-xl font-bold text-accent font-mono">{selectedVehicle.price}</p>
                </div>

                {/* Main Media & Overview */}
                <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-start">
                  <div className="md:col-span-7 border border-border overflow-hidden">
                    <Media
                      src={selectedVehicle.imageSrc}
                      alt={selectedVehicle.imageAlt}
                      className="w-full aspect-[16/10] object-cover"
                    />
                  </div>

                  <div className="md:col-span-5 flex flex-col gap-4">
                    <h3 className="text-base font-semibold border-b border-border pb-2 [font-family:var(--font-heading)] uppercase">Sourcing Overview</h3>
                    <dl className="grid grid-cols-1 gap-2 text-xs font-sans">
                      <div className="flex justify-between py-1 border-b border-border/60">
                        <dt className="text-foreground/60">Engine Options</dt>
                        <dd className="font-medium text-right text-foreground">{selectedVehicle.specs.engine}</dd>
                      </div>
                      <div className="flex justify-between py-1 border-b border-border/60">
                        <dt className="text-foreground/60">Powertrain</dt>
                        <dd className="font-medium text-right text-foreground">{selectedVehicle.specs.hp}</dd>
                      </div>
                      <div className="flex justify-between py-1 border-b border-border/60">
                        <dt className="text-foreground/60">Performance</dt>
                        <dd className="font-medium text-right text-foreground">{selectedVehicle.specs.acceleration}</dd>
                      </div>
                      <div className="flex justify-between py-1 border-b border-border/60">
                        <dt className="text-foreground/60">Drivetrain</dt>
                        <dd className="font-medium text-right text-foreground">{selectedVehicle.specs.drivetrain}</dd>
                      </div>
                      <div className="flex justify-between py-1 border-b border-border/60">
                        <dt className="text-foreground/60">Transmission</dt>
                        <dd className="font-medium text-right text-foreground">{selectedVehicle.specs.transmission}</dd>
                      </div>
                      <div className="flex justify-between py-1 border-b border-border/60">
                        <dt className="text-foreground/60">Exterior Finish</dt>
                        <dd className="font-medium text-right text-foreground">{selectedVehicle.specs.exteriorColor}</dd>
                      </div>
                      <div className="flex justify-between py-1 border-b border-border/60">
                        <dt className="text-foreground/60">Interior Spec</dt>
                        <dd className="font-medium text-right text-foreground">{selectedVehicle.specs.interiorColor}</dd>
                      </div>
                    </dl>
                  </div>
                </div>

                {/* Highlights */}
                <div className="flex flex-col gap-3 pt-4 border-t border-border">
                  <h3 className="text-sm font-semibold uppercase tracking-wider font-mono">Fleet Procurement Services</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-2 text-xs">
                    {selectedVehicle.highlights.map((h, i) => (
                      <div key={i} className="flex items-start gap-2 bg-background/50 p-2.5 border border-border">
                        <CheckCircle2 className="size-4 text-accent shrink-0 mt-0.5" />
                        <span className="text-foreground/90 font-sans">{h}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Action footer */}
                <div className="flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-border">
                  <p className="text-xs text-foreground/60 font-sans">
                    Includes 150-Point Inspection & Nationwide Enclosed Delivery.
                  </p>
                  <div className="flex items-center gap-3">
                    <button
                      onClick={() => setSelectedVehicle(null)}
                      className="btn-secondary"
                    >
                      <span className="btn-label">Back to Lineup</span>
                    </button>
                    <a
                      href="#contact"
                      onClick={() => setSelectedVehicle(null)}
                      className="btn-primary"
                    >
                      <span className="btn-label">Submit Fleet Request</span>
                    </a>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
