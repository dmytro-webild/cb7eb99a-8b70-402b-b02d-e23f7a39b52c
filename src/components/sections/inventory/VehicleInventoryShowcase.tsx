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
  tag: "JUST ARRIVED" | "FEATURED FLEET" | "IN STOCK" | "EXECUTIVE SPEC";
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
    id: "bmw-740i",
    title: "BMW 740i xDrive Executive Sedan",
    make: "BMW",
    category: "Executive Sedans",
    price: "Inquire",
    tag: "FEATURED FLEET",
    imageSrc: "https://img.b2bpic.net/free-photo/modern-white-hatchback-driving-highway_169016-72413.jpg",
    imageAlt: "Modern white hatchback driving on a highway",
    specs: {
      engine: "3.0L BMW TwinPower Turbo Inline 6",
      hp: "TwinPower Turbo I6",
      acceleration: "High Performance Sprint",
      mileage: "Delivery Miles",
      drivetrain: "xDrive Intelligent AWD",
      transmission: "8-Speed Sport Automatic",
      exteriorColor: "Mineral White Metallic",
      interiorColor: "Amarone Extension Merino Leather",
      stockId: "NART-EXEC-740",
    },
    highlights: [
      "Executive Rear Seating Package with Theatre Screen",
      "Bowers & Wilkins Diamond Surround Sound System",
      "M Sport Professional Package with Black Kidney Grille",
      "Panoramic Sky Lounge LED Roof & Automatic Soft-Close Doors",
    ],
    description: "The flagship BMW 740i xDrive combines executive elegance with modern powertrain innovation. Finished in Mineral White over Merino Leather, fully equipped with rear theatre suite and M Sport Pro trims.",
  },
  {
    id: "porsche-gt3",
    title: "Porsche GT3 RS",
    make: "Porsche",
    category: "Supercars & Exotics",
    price: "Inquire",
    tag: "JUST ARRIVED",
    imageSrc: "https://images.pexels.com/photos/1179863/pexels-photo-1179863.jpeg?auto=compress&cs=tinysrgb&w=1600&_wi=1",
    imageAlt: "Porsche GT3 RS sports car in showroom",
    specs: {
      engine: "4.0L Naturally Aspirated Flat-6",
      hp: "Naturally Aspirated Flat-6",
      acceleration: "Track Performance Sprint",
      mileage: "Low Mileage",
      drivetrain: "Rear-Wheel Drive (RWD)",
      transmission: "7-Speed Porsche Doppelkupplung (PDK)",
      exteriorColor: "GT Silver Metallic / Acid Green accents",
      interiorColor: "Black Race-Tex with Guards Red stitching",
      stockId: "NART-GT3-RS",
    },
    highlights: [
      "Weissach Package with Exposed Carbon Fiber Aerodynamics",
      "Porsche Ceramic Composite Brakes (PCCB)",
      "Active DRS Rear Wing with Downforce Telemetry",
      "Magnesium Lightweight Forged Center-Lock Wheels",
    ],
    description: "Uncompromised track engineering refined for the street. Featuring the Weissach Package, carbon bucket seats, and telemetry recording for the ultimate supercar collector.",
  },
  {
    id: "amg-gt63",
    title: "Mercedes-AMG GT 63 Coupe",
    make: "Mercedes-AMG",
    category: "Supercars & Exotics",
    price: "Inquire",
    tag: "IN STOCK",
    imageSrc: "https://img.b2bpic.net/free-photo/futuristic-sports-car_23-2151955580.jpg",
    imageAlt: "Futuristic sports car",
    specs: {
      engine: "4.0L Handcrafted AMG V8 Biturbo",
      hp: "Handcrafted AMG V8 Biturbo",
      acceleration: "V8 Biturbo Sprint",
      mileage: "Low Mileage",
      drivetrain: "AMG Performance 4MATIC+ AWD",
      transmission: "AMG SPEEDSHIFT MCT 9-Speed",
      exteriorColor: "MANUFAKTUR Patagonia Red Metallic",
      interiorColor: "Nappa Leather Black with Yellow Stitching",
      stockId: "NART-AMG-GT63",
    },
    highlights: [
      "AMG ACTIVE RIDE CONTROL Suspension with Active Roll Stabilization",
      "AMG Aerodynamic Package with Active Air Control System",
      "Burmester 3D High-End Surround Sound",
      "Head-Up Display with AMG Track Pace Telemetry",
    ],
    description: "The AMG GT 63 delivers pure V8 Biturbo muscle paired with intelligent all-wheel drive, active aero, and luxury coupe proportions.",
  },
  {
    id: "rangerover-sv",
    title: "Range Rover SV Autobiography",
    make: "Range Rover",
    category: "Luxury SUVs",
    price: "Inquire",
    tag: "EXECUTIVE SPEC",
    imageSrc: "https://images.pexels.com/photos/1179863/pexels-photo-1179863.jpeg?auto=compress&cs=tinysrgb&w=1600&_wi=2",
    imageAlt: "Range Rover SV luxury SUV black in showroom",
    specs: {
      engine: "4.4L Twin-Turbo V8 Mild-Hybrid",
      hp: "Twin-Turbo V8 Mild-Hybrid",
      acceleration: "Smooth Executive Sprint",
      mileage: "Delivery Miles",
      drivetrain: "All-Wheel Drive (AWD)",
      transmission: "8-Speed Automatic with CommandShift",
      exteriorColor: "Ligurian Black Satin",
      interiorColor: "SV Serenity Near-Aniline Leather",
      stockId: "NART-RR-SV",
    },
    highlights: [
      "SV Signature Suite with Deployable Club Table & Refrigerated Compartment",
      "SV Forged Dark Grey Alloy Wheels",
      "Meridian Signature Sound System",
      "Executive Class Comfort Plus Rear Seats with Hot Stone Massage",
    ],
    description: "The peak of bespoke SUV luxury. SV Signature 4-seat configuration with deployable desk, champagne cooler, and whisper-quiet active noise cancellation.",
  },
  {
    id: "bentley-continental",
    title: "Bentley Continental GT Speed W12",
    make: "Bentley",
    category: "Grand Tourers",
    price: "Inquire",
    tag: "FEATURED FLEET",
    imageSrc: "https://images.pexels.com/photos/1179863/pexels-photo-1179863.jpeg?auto=compress&cs=tinysrgb&w=1600&_wi=3",
    imageAlt: "Bentley Continental GT grand tourer in showroom",
    specs: {
      engine: "6.0L Twin-Turbocharged W12",
      hp: "Twin-Turbocharged W12",
      acceleration: "Grand Tourer Sprint",
      mileage: "Low Mileage",
      drivetrain: "Active All-Wheel Drive",
      transmission: "8-Speed Dual-Clutch Transmission",
      exteriorColor: "Glacier White Satin",
      interiorColor: "Beluga Leather with Hotspur Diamond Quill",
      stockId: "NART-BENT-GT",
    },
    highlights: [
      "Bentley Rotating Display with Touchscreen & Analog Dials",
      "Electronic All-Wheel Steering & Torque Vectoring by eLSD",
      "Naim for Bentley Audio System",
      "Mulliner Driving Specification with Speed Black Wheels",
    ],
    description: "A testament to grand touring perfection. Equipped with the legendary W12 twin-turbo engine, Bentley Rotating Display, and Mulliner custom quilting.",
  },
  {
    id: "audi-rs7",
    title: "Audi RS7 Sportback Performance",
    make: "Audi",
    category: "Executive Sedans",
    price: "Inquire",
    tag: "IN STOCK",
    imageSrc: "https://images.pexels.com/photos/1179863/pexels-photo-1179863.jpeg?auto=compress&cs=tinysrgb&w=1600&_wi=4",
    imageAlt: "Audi RS7 Sportback gray luxury performance car",
    specs: {
      engine: "4.0L Twin-Turbo V8 TFSI",
      hp: "Twin-Turbo V8 TFSI",
      acceleration: "quattro Launch Control",
      mileage: "Low Mileage",
      drivetrain: "quattro Permanent AWD with Sport Differential",
      transmission: "8-Speed Tiptronic Automatic",
      exteriorColor: "Nardo Gray",
      interiorColor: "Black Valcona Leather with RS Red Stitching",
      stockId: "NART-RS7-PERF",
    },
    highlights: [
      "RS Design Package in Crimson Red",
      "Bang & Olufsen Advanced 3D Sound System",
      "RS Dynamic Package Plus with Speed Limiter",
      "Carbon Optic Package with Matte Black Wheels",
    ],
    description: "Form meets extreme performance. The RS7 Sportback Performance pumps twin-turbo horsepower through quattro AWD while providing 5-door executive versatility.",
  },
  {
    id: "aston-db12",
    title: "Aston Martin DB12 GT",
    make: "Aston Martin",
    category: "Grand Tourers",
    price: "Inquire",
    tag: "JUST ARRIVED",
    imageSrc: "https://images.pexels.com/photos/1179863/pexels-photo-1179863.jpeg?auto=compress&cs=tinysrgb&w=1600&_wi=5",
    imageAlt: "Aston Martin DB12 GT sports car blue",
    specs: {
      engine: "4.0L Twin-Turbo V8",
      hp: "Twin-Turbo V8 Engine",
      acceleration: "Super Tourer Sprint",
      mileage: "Low Mileage",
      drivetrain: "Rear-Wheel Drive with Electronic Rear Differential",
      transmission: "8-Speed Automatic",
      exteriorColor: "Iridescent Emerald",
      interiorColor: "Onyx Black & Metallic Blue Bridge of Weir Leather",
      stockId: "NART-DB12-GT",
    },
    highlights: [
      "Bespoke Bowers & Wilkins Surround Audio",
      "Next-Generation Infotainment with Touch Display",
      "Michelin Pilot Sport AML Spec Tires",
      "Carbon Fiber Exterior Lower Package",
    ],
    description: "The world's first Super Tourer. Twin-turbo V8, revolutionary infotainment system, and handcrafted British leather tailoring.",
  },
  {
    id: "porsche-cayenne",
    title: "Porsche Cayenne Turbo E-Hybrid",
    make: "Porsche",
    category: "Luxury SUVs",
    price: "Inquire",
    tag: "IN STOCK",
    imageSrc: "https://images.pexels.com/photos/1179863/pexels-photo-1179863.jpeg?auto=compress&cs=tinysrgb&w=1600&_wi=6",
    imageAlt: "Porsche Cayenne Turbo SUV luxury in showroom",
    specs: {
      engine: "4.0L V8 Twin-Turbo + Electric Motor",
      hp: "V8 Twin-Turbo Hybrid",
      acceleration: "E-Hybrid Turbo Boost",
      mileage: "Low Mileage",
      drivetrain: "Porsche Traction Management (PTM) AWD",
      transmission: "8-Speed Tiptronic S",
      exteriorColor: "Algarve Blue Metallic",
      interiorColor: "Smooth-Finish Black Leather",
      stockId: "NART-CAY-HYBRID",
    },
    highlights: [
      "Adaptive Air Suspension with Dual-Chamber Technology",
      "HD-Matrix LED Headlights with Precision Optics",
      "Porsche Dynamic Chassis Control (PDCC) Active Anti-Roll",
      "Sport Chrono Package with Mode Switch & Off-Road Modes",
    ],
    description: "Combined hybrid power makes this the most capable Cayenne ever built, balancing zero-emission electric range with supercar SUV sprint capability.",
  },
];

const categories = [
  "All Fleet",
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
  title = "INVENTORY",
  subtitle = "Explore our curated multi-brand inventory of hand-selected luxury sedans, exotic supercars, high-performance SUVs, and grand tourers. Ready for immediate delivery nationwide.",
  className,
}: VehicleInventoryShowcaseProps) {
  const reduce = useReducedMotion();
  const kit = useKitMotion();

  const [activeCategory, setActiveCategory] = useState<string>("All Fleet");
  const [searchQuery, setSearchQuery] = useState("");
  const [sortBy, setSortBy] = useState<"featured" | "name">("featured");
  const [selectedVehicle, setSelectedVehicle] = useState<VehicleItem | null>(null);

  const filteredVehicles = useMemo(() => {
    return vehicles
      .filter((v) => {
        const matchesCategory = activeCategory === "All Fleet" || v.category === activeCategory;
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
      aria-label="Vehicle Inventory & Listings"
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
                    FLAGSHIP SPOTLIGHT
                  </span>
                  <span className="px-3 py-1 bg-foreground/10 text-foreground text-[length:var(--text-label)] font-mono uppercase">
                    {featuredSpotlight.specs.stockId}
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
                    <p className="text-[length:var(--text-label)] text-foreground/50 uppercase font-mono">Engine</p>
                    <p className="text-xs font-medium text-foreground truncate">{featuredSpotlight.specs.engine}</p>
                  </div>
                  <div>
                    <p className="text-[length:var(--text-label)] text-foreground/50 uppercase font-mono">Powertrain</p>
                    <p className="text-xs font-medium text-foreground">{featuredSpotlight.specs.hp}</p>
                  </div>
                  <div>
                    <p className="text-[length:var(--text-label)] text-foreground/50 uppercase font-mono">Performance</p>
                    <p className="text-xs font-medium text-foreground">{featuredSpotlight.specs.acceleration}</p>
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
                    <span className="btn-label">Explore Full Specs</span>
                  </button>
                  <a href="#contact" className="btn-secondary">
                    <span className="btn-label">Inquire About Vehicle</span>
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
                  placeholder="Search model, V8, AWD..."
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

        {/* Listings Grid */}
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
                      <span>View Specifications</span>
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
            <p className="text-base font-medium">No inventory listings match your search criteria.</p>
            <p className="text-xs text-foreground/60 max-w-md">
              Try adjusting your category filter or search keywords. You can also contact our sales team to source a custom vehicle.
            </p>
            <button
              onClick={() => {
                setActiveCategory("All Fleet");
                setSearchQuery("");
              }}
              className="btn-secondary mt-2"
            >
              <span className="btn-label">Clear Filters</span>
            </button>
          </div>
        )}
      </div>

      {/* Vehicle Specification Modal */}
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
                aria-label="Close vehicle details"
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
                    <span className="text-xs text-foreground/60 font-mono">Stock #: {selectedVehicle.specs.stockId}</span>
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
                    <h3 className="text-base font-semibold border-b border-border pb-2 [font-family:var(--font-heading)] uppercase">Technical Overview</h3>
                    <dl className="grid grid-cols-1 gap-2 text-xs font-sans">
                      <div className="flex justify-between py-1 border-b border-border/60">
                        <dt className="text-foreground/60">Engine</dt>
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
                        <dt className="text-foreground/60">Exterior</dt>
                        <dd className="font-medium text-right text-foreground">{selectedVehicle.specs.exteriorColor}</dd>
                      </div>
                      <div className="flex justify-between py-1 border-b border-border/60">
                        <dt className="text-foreground/60">Interior</dt>
                        <dd className="font-medium text-right text-foreground">{selectedVehicle.specs.interiorColor}</dd>
                      </div>
                    </dl>
                  </div>
                </div>

                {/* Highlights */}
                <div className="flex flex-col gap-3 pt-4 border-t border-border">
                  <h3 className="text-sm font-semibold uppercase tracking-wider font-mono">Key Options & Equipment</h3>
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
                    Includes 150-Point Inspection & Nationwide Enclosed Transport.
                  </p>
                  <div className="flex items-center gap-3">
                    <button
                      onClick={() => setSelectedVehicle(null)}
                      className="btn-secondary"
                    >
                      <span className="btn-label">Back to Listings</span>
                    </button>
                    <a
                      href="#contact"
                      onClick={() => setSelectedVehicle(null)}
                      className="btn-primary"
                    >
                      <span className="btn-label">Inquire For Purchase</span>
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
