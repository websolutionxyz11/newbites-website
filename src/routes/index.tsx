import { createFileRoute } from "@tanstack/react-router";
import { motion, useScroll, useTransform, useInView, useMotionValue, animate, AnimatePresence } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import {
  Phone, MapPin, Clock, Star, ChevronRight, ChevronLeft, Flame, Award, ShieldCheck, X, Utensils, Leaf, Drumstick, ChevronDown, HelpCircle,
} from "lucide-react";
import { AmbientBackground } from "@/components/newbites/AmbientBackground";
import { ConfettiHost, fireConfetti } from "@/components/newbites/Confetti";
import { ScratchCardPopup } from "@/components/newbites/ScratchCard";
import { Gallery } from "@/components/newbites/Gallery";
import { SteamLines } from "@/components/newbites/SteamLines";
import { TiltCard } from "@/components/newbites/TiltCard";
import { MagneticButton } from "@/components/newbites/MagneticButton";
import { FlameMeter } from "@/components/newbites/FlameMeter";
import { SectionDivider } from "@/components/newbites/SectionDivider";
import { ScrollProgress } from "@/components/newbites/ScrollProgress";
import { BackToTop } from "@/components/newbites/BackToTop";
import { AdsPopup } from "@/components/newbites/AdsPopup";
// import { SideFlames } from "@/components/newbites/SideFlames";
import { useDayMood } from "@/hooks/use-day-mood";

const InstagramIcon = (p: React.SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...p}>
    <rect x="2" y="2" width="20" height="20" rx="5" /><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" /><line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
  </svg>
);
const FacebookIcon = (p: React.SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...p}>
    <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
  </svg>
);

import mascot from "@/assets/mascot.png";
import heroPizza from "@/assets/hero-pizza.jpg";
import bucket from "@/assets/chicken-bucket.jpg";
import burger from "@/assets/burger.jpg";
import frankie from "@/assets/frankie.jpg";
import wings from "@/assets/wings.jpg";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "New Bites — Penumur, Chittoor | Pizza, Burgers & Fried Chicken" },
      { name: "description", content: "Explore New Bites in Penumur, Chittoor — premium pizzas, juicy burgers, crispy fried chicken, frankies & wings. Real photos, honest reviews. Rich Quality, Rich Taste." },
      { property: "og:title", content: "New Bites — Penumur, Chittoor | Rich Quality, Rich Taste" },
      { property: "og:description", content: "Penumur's most-loved food destination. Discover pizzas, burgers, fried chicken & more across Chittoor district." },
      { property: "og:url", content: "/" },
      { property: "og:image", content: heroPizza },
      { name: "twitter:title", content: "New Bites — Penumur, Chittoor" },
      { name: "twitter:description", content: "Premium food exploration in Penumur, Chittoor. Pizza, burgers, fried chicken & more." },
      { name: "twitter:image", content: heroPizza },
    ],
      links: [
        { rel: "canonical", href: "/" },
         { rel: "icon", href: "/favicon.png" }


      ],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Restaurant",
          name: "New Bites",
          description: "Premium fast food & pizza outlet in Penumur, Chittoor — Rich Quality, Rich Taste.",
          servesCuisine: ["Pizza", "Burgers", "Fried Chicken", "Frankie", "Fast Food"],
          priceRange: "₹₹",
          address: {
            "@type": "PostalAddress",
            addressLocality: "Penumur",
            addressRegion: "Andhra Pradesh",
            addressCountry: "IN",
          },
          aggregateRating: {
            "@type": "AggregateRating",
            ratingValue: "4.8",
            reviewCount: "300",
          },
        }),
      },
    ],
  }),
  component: Home,
});


// ---------- Reveal helper ----------
function Reveal({ children, delay = 0, y = 30 }: { children: React.ReactNode; delay?: number; y?: number }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}

// ---------- Counter ----------
function Counter({ to, suffix = "", decimals = 0 }: { to: number; suffix?: string; decimals?: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true });
  const value = useMotionValue(0);
  useEffect(() => {
    if (!inView) return;
    const controls = animate(value, to, {
      duration: 1.8, ease: "easeOut",
      onUpdate: (v) => { if (ref.current) ref.current.textContent = v.toFixed(decimals) + suffix; },
    });
    return controls.stop;
  }, [inView, to, suffix, decimals, value]);
  return <span ref={ref}>0{suffix}</span>;
}

// ---------- Types ----------
type Review = { name: string; rating: number; text: string };
type FoodItem = {
  name: string;
  veg: boolean;
  img: string;
  tagline: string;
  description: string;
  ingredients: string[];
  spice: 1 | 2 | 3;
  prepTime: string;
  rating: number;
  reviews: Review[];
};

// ---------- Header ----------
function Header() {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  return (
    <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
      scrolled ? "bg-brand-black/80 backdrop-blur-lg border-b border-border py-2" : "py-4"
    }`}>
      <div className="container mx-auto px-4 flex items-center justify-between gap-3">
        <a href="#top" className="flex items-center gap-2 min-w-0">
          <img src={mascot} alt="New Bites mascot" className="h-10 w-10 sm:h-12 sm:w-12 shrink-0" />
          <div className="leading-none">
            <div className="font-display text-2xl sm:text-3xl tracking-wider">
              <span className="text-brand-yellow">NEW</span>{" "}
              <span className="text-brand-red">BITES</span>
            </div>
            <div className="text-[10px] sm:text-xs text-muted-foreground uppercase tracking-[0.2em]">Explore · Discover · Crave</div>
          </div>
        </a>
        <nav className="hidden md:flex items-center gap-7 text-sm font-medium">
          <a href="#featured" className="hover:text-brand-yellow transition">Featured</a>
          <a href="#menu" className="hover:text-brand-yellow transition">Explore</a>
          <a href="#visit" className="hover:text-brand-yellow transition">Visit</a>
          <a href="#reviews" className="hover:text-brand-yellow transition">Reviews</a>
        </nav>
        <a href="#menu" className="hidden sm:inline-flex items-center gap-2 bg-gradient-brand text-white font-bold px-4 py-2 rounded-full text-sm shadow-[var(--shadow-glow-red)] hover:scale-105 transition-transform">
          <Utensils className="h-4 w-4" /> Explore
        </a>
      </div>
    </header>
  );
}

// ---------- Hero ----------
function Hero() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [0, 200]);
  const scale = useTransform(scrollYProgress, [0, 1], [1.05, 1.2]);

  const title = "Rich Quality... Rich Taste";
  const words = title.split(" ");

  return (
    <section ref={ref} id="top" className="relative min-h-[100svh] flex items-center justify-center overflow-hidden pt-20">
      <motion.div style={{ y, scale }} className="absolute inset-0 -z-10">
        <img src={heroPizza} alt="Hot cheesy pizza" className="w-full h-full object-cover" width={1920} height={1080} />
        <div className="absolute inset-0 bg-gradient-to-b from-brand-black/70 via-brand-black/60 to-brand-black" />
        <div className="absolute inset-0 bg-[var(--gradient-radial-red)] opacity-50 mix-blend-overlay" />
      </motion.div>

      {/* Steam over the hero food image */}
      <SteamLines className="absolute inset-x-0 bottom-1/3 h-64 z-[1]" />

      {/* Heat-shimmer behind the headline */}
      <div aria-hidden className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[80vw] max-w-[900px] h-[400px] -z-0 animate-heat-pulse pointer-events-none"
        style={{ background: "radial-gradient(ellipse, oklch(0.65 0.22 30 / 0.45) 0%, transparent 65%)", filter: "blur(40px)" }} />

      <motion.div
        initial={{ scale: 1.04, opacity: 0 }} animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
        className="container mx-auto px-4 text-center relative z-10 py-12"
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.2, duration: 0.6 }}
          className="inline-flex items-center gap-2 bg-brand-yellow/15 border border-brand-yellow/40 backdrop-blur-sm rounded-full px-4 py-1.5 mb-6"
        >
          <Star className="h-4 w-4 fill-brand-yellow text-brand-yellow" />
          <span className="text-sm font-semibold">
            <Counter to={4.8} decimals={1} />★ Rated · <Counter to={300} suffix="+" /> Reviews
          </span>
        </motion.div>

        <h1 className="font-display text-5xl sm:text-7xl md:text-8xl lg:text-9xl leading-[0.95] mb-6 flex flex-wrap justify-center gap-x-4 gap-y-1">
          {words.map((w, i) => (
            <motion.span key={i}
              initial={{ opacity: 0, y: 60, rotateX: -90 }}
              animate={{ opacity: 1, y: 0, rotateX: 0 }}
              transition={{ delay: 0.4 + i * 0.12, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
              className={i === 1 || i === 3 ? "text-gradient-brand" : "text-foreground"}
            >{w}</motion.span>
          ))}
        </h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.1, duration: 0.6 }}
          className="text-base sm:text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto mb-8"
        >
          A premium food discovery experience. Browse Penumur's tastiest pizzas, burgers, frankies & wings —
          <span className="text-foreground"> with real photos and honest reviews.</span>
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.3, duration: 0.6 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-3"
        >
          <MagneticButton href="#menu" className="group inline-flex items-center justify-center gap-2 bg-gradient-brand text-white font-bold px-7 py-3.5 rounded-full text-base shadow-[var(--shadow-glow-red)] w-full sm:w-auto">
            Explore the Menu <ChevronRight className="h-5 w-5 group-hover:translate-x-1 transition-transform" />
          </MagneticButton>
          <MagneticButton href="#featured" className="inline-flex items-center justify-center gap-2 border-2 border-brand-yellow text-brand-yellow font-bold px-7 py-3.5 rounded-full text-base hover:bg-brand-yellow hover:text-brand-black transition w-full sm:w-auto">
            <Flame className="h-5 w-5" /> See What's Hot
          </MagneticButton>
        </motion.div>

        <motion.img src={mascot} alt="" aria-hidden
          initial={{ opacity: 0, scale: 0 }} animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 1.5, type: "spring", stiffness: 200 }}
          className="hidden lg:block absolute right-4 bottom-8 h-44 animate-float pointer-events-none"
        />
      </motion.div>
    </section>
  );
}

// ---------- Food Data ----------
const sharedReviews: Review[] = [
  { name: "Priya R.", rating: 5, text: "Absolutely delicious. The flavours hit just right!" },
  { name: "Rakesh K.", rating: 5, text: "My family's favourite — fresh, hot, and full of taste." },
  { name: "Anjali M.", rating: 4, text: "Lovely portion size and great quality ingredients." },
];

const allItems: Record<string, FoodItem[]> = {
  "Pizzas": [
    {
      name: "Cheese Burst Margherita", veg: true, img: heroPizza,
      tagline: "Italy's classic, Penumur's obsession",
      description: "A hand-stretched dough base topped with our slow-cooked San Marzano tomato sauce, layered with stringy mozzarella and finished with fresh basil. Baked at 280°C for that signature crisp-yet-chewy crust.",
      ingredients: ["Hand-stretched dough", "San Marzano tomato sauce", "Mozzarella", "Fresh basil", "Olive oil"],
      spice: 1, prepTime: "12 min", rating: 4.9,
      reviews: [
        { name: "Sneha P.", rating: 5, text: "The cheese pull is unreal. Best margherita in town!" },
        { name: "Vikram S.", rating: 5, text: "Perfectly baked, super fresh basil. 10/10." },
        ...sharedReviews.slice(0, 1),
      ],
    },
    {
      name: "BBQ Chicken Pizza", veg: false, img: heroPizza,
      tagline: "Smoky, saucy, unforgettable",
      description: "Tender grilled chicken tossed in our house BBQ glaze, layered over mozzarella and red onion rings, with a hint of smoked paprika finish.",
      ingredients: ["Grilled chicken", "House BBQ sauce", "Mozzarella", "Red onion", "Smoked paprika"],
      spice: 2, prepTime: "14 min", rating: 4.8,
      reviews: sharedReviews,
    },
    {
      name: "Paneer Tikka Pizza", veg: true, img: heroPizza,
      tagline: "Desi flavour, Italian soul",
      description: "Marinated paneer cubes charred in the tandoor, paired with bell peppers, onions, and a creamy tikka glaze on a thin crust.",
      ingredients: ["Tandoori paneer", "Bell peppers", "Onion", "Tikka glaze", "Mozzarella"],
      spice: 2, prepTime: "13 min", rating: 4.7,
      reviews: sharedReviews,
    },
    {
      name: "Veg Supreme", veg: true, img: heroPizza,
      tagline: "Every veggie you love, on one slice",
      description: "Loaded with mushrooms, capsicum, sweet corn, black olives, jalapeños and red onions on a generous bed of mozzarella.",
      ingredients: ["Mushrooms", "Capsicum", "Sweet corn", "Black olives", "Jalapeños", "Onions"],
      spice: 2, prepTime: "13 min", rating: 4.6,
      reviews: sharedReviews,
    },
  ],
  "Burgers": [
    {
      name: "Chicken King Burger", veg: false, img: burger,
      tagline: "A double-decker beast",
      description: "Two juicy crispy chicken patties stacked with cheddar, smoked mayo, fresh lettuce, tomato and pickles in a toasted brioche bun.",
      ingredients: ["Crispy chicken patties ×2", "Cheddar", "Smoked mayo", "Lettuce", "Tomato", "Pickles", "Brioche bun"],
      spice: 2, prepTime: "10 min", rating: 4.9,
      reviews: [
        { name: "Mohan T.", rating: 5, text: "Massive burger, super juicy. Worth every bite!" },
        ...sharedReviews.slice(0, 2),
      ],
    },
    {
      name: "Tandoori Veg Burger", veg: true, img: burger,
      tagline: "Smoky tandoor in a bun",
      description: "A char-grilled tandoori veg patty with mint chutney, crunchy onions and melted cheese — pure Indian comfort.",
      ingredients: ["Tandoori veg patty", "Mint chutney", "Onions", "Cheese slice", "Sesame bun"],
      spice: 2, prepTime: "8 min", rating: 4.7,
      reviews: sharedReviews,
    },
    {
      name: "Special Paneer Burger", veg: true, img: burger,
      tagline: "Pillowy paneer perfection",
      description: "Thick paneer slab marinated in masala, pan-grilled and stacked with creamy slaw and tangy schezwan mayo.",
      ingredients: ["Masala paneer", "Creamy slaw", "Schezwan mayo", "Bun"],
      spice: 2, prepTime: "9 min", rating: 4.6,
      reviews: sharedReviews,
    },
    {
      name: "Crispy Chicken Burger", veg: false, img: burger,
      tagline: "Crunch in every bite",
      description: "Golden buttermilk-fried chicken with shredded lettuce and signature sauce — simple, addictive.",
      ingredients: ["Buttermilk chicken", "Lettuce", "Signature sauce", "Bun"],
      spice: 1, prepTime: "8 min", rating: 4.8,
      reviews: sharedReviews,
    },
  ],
  "Frankies": [
    {
      name: "BBQ Chicken Frankie", veg: false, img: frankie,
      tagline: "Bombay-style, smoky twist",
      description: "Soft handmade paratha rolled around BBQ-glazed chicken, crisp onions, and a drizzle of garlic mayo.",
      ingredients: ["Paratha", "BBQ chicken", "Onion", "Garlic mayo", "Coriander"],
      spice: 2, prepTime: "7 min", rating: 4.8,
      reviews: sharedReviews,
    },
    {
      name: "Cheese & Corn Frankie", veg: true, img: frankie,
      tagline: "Cheesy, gooey, comforting",
      description: "Sweet corn kernels and stringy cheese folded into a warm paratha with a hint of chilli flakes.",
      ingredients: ["Paratha", "Sweet corn", "Mozzarella", "Chilli flakes"],
      spice: 1, prepTime: "6 min", rating: 4.6,
      reviews: sharedReviews,
    },
    {
      name: "Schezwan Paneer Frankie", veg: true, img: frankie,
      tagline: "Indo-Chinese kick",
      description: "Spicy schezwan paneer rolled in a buttery paratha with crunchy capsicum and onion.",
      ingredients: ["Paratha", "Paneer", "Schezwan sauce", "Capsicum", "Onion"],
      spice: 3, prepTime: "7 min", rating: 4.7,
      reviews: sharedReviews,
    },
  ],
  "Wings ": [
    {
      name: "Hot Wings — 12pc", veg: false, img: wings,
      tagline: "Set your taste buds on fire",
      description: "A dozen wings double-fried for max crunch, tossed in our house-blend hot sauce. Served with cool ranch dip.",
      ingredients: ["Chicken wings", "House hot sauce", "Ranch dip"],
      spice: 3, prepTime: "12 min", rating: 4.9,
      reviews: [
        { name: "Sneha P.", rating: 5, text: "Mind-blowing! The crunch and heat are perfect." },
        ...sharedReviews.slice(0, 2),
      ],
    },
    {
      name: "Crispy Wings — 6pc", veg: false, img: wings,
      tagline: "Golden, crunchy, irresistible",
      description: "Buttermilk-brined wings, double-coated and fried until shatter-crisp. Served plain so the seasoning sings.",
      ingredients: ["Chicken wings", "Buttermilk brine", "Signature seasoning"],
      spice: 1, prepTime: "10 min", rating: 4.7,
      reviews: sharedReviews,
    },
    {
      name: "Big Bucket — 8+1pc", veg: false, img: bucket,
      tagline: "The family classic",
      description: "Nine pieces of crispy fried chicken cooked in our 11-spice blend. The bucket that started it all.",
      ingredients: ["Bone-in chicken", "11-spice blend", "Buttermilk batter"],
      spice: 2, prepTime: "15 min", rating: 4.9,
      reviews: sharedReviews,
    },
    {
      name: "Chicken Popcorn", veg: false, img: bucket,
      tagline: "Snackable & shareable",
      description: "Bite-sized chicken nuggets, seasoned and fried — the perfect crunchy companion.",
      ingredients: ["Boneless chicken", "Crispy coating", "Signature spice"],
      spice: 1, prepTime: "8 min", rating: 4.6,
      reviews: sharedReviews,
    },
  ],
};

// ---------- Featured Bites (replaces Offers) ----------
const featured: { item: FoodItem; category: string; badge: string; accent: "red" | "yellow" }[] = [
  { item: allItems["Wings "][0], category: "Wings ", badge: "FAN FAVOURITE", accent: "red" },
  { item: allItems["Pizzas"][0], category: "Pizzas", badge: "MOST LOVED", accent: "yellow" },
  { item: allItems["Burgers"][0], category: "Burgers", badge: "TOP RATED", accent: "red" },
  { item: allItems["Frankies"][0], category: "Frankies", badge: "TRENDING", accent: "yellow" },
  { item: allItems["Wings "][2], category: "Wings ", badge: "CLASSIC", accent: "red" },
];

function Featured({ onOpen }: { onOpen: (item: FoodItem) => void }) {
  return (
    <section id="featured" className="py-20 sm:py-28 relative">
      <div className="container mx-auto px-4">
        <Reveal>
          <div className="text-center mb-10">
            <div className="inline-flex items-center gap-2 text-brand-yellow text-sm font-bold uppercase tracking-widest mb-2">
              <Flame className="h-4 w-4" /> Featured Bites
            </div>
            <h2 className="font-display text-4xl sm:text-6xl">What's <span className="text-gradient-brand">Hot Right Now</span></h2>
            <p className="text-muted-foreground mt-3 max-w-xl mx-auto">Curated picks our community can't stop talking about.</p>
          </div>
        </Reveal>

        <div className="relative -mx-4">
          <div className="flex gap-5 overflow-x-auto snap-x snap-mandatory pb-6 px-4 scrollbar-none scroll-smooth">
            {featured.map((f, i) => (
              <Reveal key={i} delay={i * 0.08}>
                <TiltCard className="snap-start shrink- 0 w-[280px] sm:w-[340px] rounded-3xl">
                  <article className="bg-card rounded-3xl overflow-hidden border border-border group hover:border-brand-red/60 transition-all hover:shadow-[var(--shadow-glow-red)] shine-sweep">
                    <div className="relative h-44 overflow-hidden">
                      <img src={f.item.img} alt={f.item.name} loading="lazy" className="h-full w-full object-cover group-hover:scale-110 transition-transform duration-700" />
                      <div className="absolute inset-0 bg-gradient-to-t from-card via-card/30 to-transparent" />
                      <div className={`absolute top-3 right-3 px-3 py-1.5 rounded-full text-xs font-black tracking-wider animate-pulse-glow ${
                        f.accent === "red" ? "bg-brand-red text-white" : "bg-brand-yellow text-brand-black"
                      }`}>{f.badge}</div>
                    </div>
                    <div className="p-5">
                      <div className="text-[11px] uppercase tracking-widest text-muted-foreground mb-1">{f.category}</div>
                      <h3 className="font-display text-2xl tracking-wide mb-1">{f.item.name}</h3>
                      <p className="text-muted-foreground text-sm mb-4">{f.item.tagline}</p>
                      <button onClick={(e) => { fireConfetti(e.clientX, e.clientY); onOpen(f.item); }} className="inline-flex items-center gap-1.5 text-brand-yellow font-bold text-sm hover:gap-2.5 transition-all">
                        View More <ChevronRight className="h-4 w-4" />
                      </button>
                    </div>
                  </article>
                </TiltCard>
              </Reveal>
            ))}
          </div>
          <div className="pointer-events-none absolute top-0 right-0 h-full w-12 bg-gradient-to-l from-background to-transparent" />
        </div>

      </div>
    </section>
  );
}

// ---------- Menu ----------
function Menu({ onOpen }: { onOpen: (item: FoodItem) => void }) {
  const tabs = Object.keys(allItems);
  const [active, setActive] = useState<string>(tabs[0]);
  useEffect(() => {
    const onSet = (e: Event) => {
      const ce = e as CustomEvent<string>;
      if (tabs.includes(ce.detail)) setActive(ce.detail);
    };
    window.addEventListener("newbites:setCategory", onSet as EventListener);
    return () => window.removeEventListener("newbites:setCategory", onSet as EventListener);
  }, [tabs]);
  const items = allItems[active];

  return (
    <section id="menu" className="py-20 sm:py-28 bg-brand-charcoal/40">
      <div className="container mx-auto px-4">
        <Reveal>
          <div className="text-center mb-10">
            <div className="inline-flex items-center gap-2 text-brand-yellow text-sm font-bold uppercase tracking-widest mb-2">
              <Award className="h-4 w-4" /> Explore the Menu
            </div>
            <h2 className="font-display text-4xl sm:text-6xl">Discover Your <span className="text-gradient-brand">Next Favourite</span></h2>
            <p className="text-muted-foreground mt-3 max-w-xl mx-auto">Tap any dish to dive into ingredients, photos, and what diners are saying.</p>
          </div>
        </Reveal>

        <Reveal delay={0.1}>
          <div className="flex flex-wrap justify-center gap-2 sm:gap-3 mb-10">
            {tabs.map((t) => {
              const isActive = active === t;
              return (
                <button key={t} onClick={() => setActive(t)}
                  className={`relative px-4 sm:px-5 py-2.5 rounded-full font-bold text-sm transition ${
                    isActive ? "text-brand-black" : "text-muted-foreground hover:text-foreground"
                  }`}
                >
                  {isActive && (
                    <motion.div layoutId="menuPill" className="absolute inset-0 bg-gradient-brand rounded-full"
                      transition={{ type: "spring", stiffness: 300, damping: 30 }} />
                  )}
                  <span className="relative">{t}</span>
                </button>
              );
            })}
          </div>
        </Reveal>

        <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {items.map((it, i) => {
            const fromLeft = i % 2 === 0;
            return (
            <motion.div key={`${active}-${it.name}`}
              initial={{ opacity: 0, y: 28, x: fromLeft ? -12 : 12 }}
              whileInView={{ opacity: 1, y: 0, x: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.55, delay: (i % 8) * 0.06, ease: [0.22, 1, 0.36, 1] }}
            >
              <TiltCard className="rounded-2xl h-full">
                <article className="group bg-card rounded-2xl overflow-hidden border border-border hover:border-brand-yellow/60 hover:shadow-[var(--shadow-glow-yellow)] transition-all flex flex-col h-full">
                 <div className="relative aspect-[2/1] sm:aspect-[2/1] aspect-[1/0] overflow-hidden">
                    <img src={it.img} alt={it.name} loading="lazy" className="h-full w-full object-cover group-hover:scale-105 transition-transform duration-500" />
                    <div className="absolute inset-0 bg-gradient-to-t from-card/90 via-transparent to-transparent" />
                    <div className="absolute top-3 left-3 flex items-center gap-1.5 bg-brand-black/70 backdrop-blur-sm rounded-full px-2.5 py-1 text-xs font-bold">
                      {it.veg ? <Leaf className="h-3 w-3 text-green-500" /> : <Drumstick className="h-3 w-3 text-brand-red" />}
                      <span>{it.veg ? "Veg" : "Non-Veg"}</span>
                    </div>
                    <div className="absolute top-3 right-3 flex items-center gap-1 bg-brand-yellow text-brand-black rounded-full px-2 py-1 text-xs font-black">
                      <Star className="h-3 w-3 fill-current" /> {it.rating}
                    </div>
                  </div>
                  <div className="p-3 sm:p-5 flex-1 flex flex-col">
                    <div className="flex items-start justify-between gap-2">
                      <h3 className="font-display text-xl sm:text-2xl tracking-wide leading-tight">{it.name}</h3>
                      {it.spice >= 2 && <FlameMeter level={it.spice} size={14} />}
                    </div>
                    <p className="text-sm text-muted-foreground mt-1 mb-4 flex-1">{it.tagline}</p>
                    <button onClick={(e) => { fireConfetti(e.clientX, e.clientY); onOpen(it); }}
                      className="inline-flex items-center justify-center gap-2 bg-gradient-brand text-white font-bold px-3 py-2 rounded-full text-xs sm:text-sm">
                      View More <ChevronRight className="h-4 w-4" />
                    </button>
                  </div>
                </article>
              </TiltCard>
            </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

// ---------- Detail Modal ----------

function DetailModal({ item, onClose }: { item: FoodItem | null; onClose: () => void }) {
  useEffect(() => {
    if (!item) return;
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") onClose(); };
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => { window.removeEventListener("keydown", onKey); document.body.style.overflow = ""; };
  }, [item, onClose]);

  return (
    <AnimatePresence>
      {item && (
        <motion.div
          className="fixed inset-0 z-[100] flex items-end sm:items-center justify-center p-0 sm:p-6 bg-brand-black/80 backdrop-blur-sm"
          initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
          onClick={onClose}
        >
          <motion.div
            initial={{ y: 60, opacity: 0, scale: 0.98 }}
            animate={{ y: 0, opacity: 1, scale: 1 }}
            exit={{ y: 40, opacity: 0, scale: 0.98 }}
            transition={{ type: "spring", stiffness: 260, damping: 28 }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full sm:max-w-3xl max-h-[92vh] overflow-y-auto bg-card border border-border rounded-t-3xl sm:rounded-3xl shadow-2xl"
          >
            <button onClick={onClose} aria-label="Close"
              className="absolute top-4 right-4 z-10 h-10 w-10 rounded-full bg-brand-black/70 backdrop-blur text-white flex items-center justify-center hover:bg-brand-red transition">
              <X className="h-5 w-5" />
            </button>

            <div className="relative h-64 sm:h-80 overflow-hidden">
              <img src={item.img} alt={item.name} className="h-full w-full object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-card via-card/30 to-transparent" />
              <div className="absolute bottom-4 left-5 right-5">
                <div className="flex items-center gap-2 mb-2">
                  <span className="inline-flex items-center gap-1.5 bg-brand-black/70 backdrop-blur-sm rounded-full px-2.5 py-1 text-xs font-bold">
                    {item.veg ? <Leaf className="h-3 w-3 text-green-500" /> : <Drumstick className="h-3 w-3 text-brand-red" />}
                    {item.veg ? "Veg" : "Non-Veg"}
                  </span>
                  <span className="inline-flex items-center gap-1 bg-brand-yellow text-brand-black rounded-full px-2.5 py-1 text-xs font-black">
                    <Star className="h-3 w-3 fill-current" /> {item.rating}
                  </span>
                </div>
                <h3 className="font-display text-3xl sm:text-5xl tracking-wide leading-tight">{item.name}</h3>
                <p className="text-brand-yellow font-semibold text-sm sm:text-base mt-1">{item.tagline}</p>
              </div>
            </div>

            <div className="p-5 sm:p-8 space-y-7">
              <div className="grid grid-cols-3 gap-3">
                <div className="bg-brand-charcoal/60 border border-border rounded-2xl p-3 text-center">
                  <div className="text-[10px] uppercase tracking-widest text-muted-foreground mb-1">Spice</div>
                  <div className="flex justify-center"><FlameMeter level={item.spice} /></div>
                </div>
                <div className="bg-brand-charcoal/60 border border-border rounded-2xl p-3 text-center">
                  <div className="text-[10px] uppercase tracking-widest text-muted-foreground mb-1">Prep Time</div>
                  <div className="font-bold text-sm">{item.prepTime}</div>
                </div>
                <div className="bg-brand-charcoal/60 border border-border rounded-2xl p-3 text-center">
                  <div className="text-[10px] uppercase tracking-widest text-muted-foreground mb-1">Reviews</div>
                  <div className="font-bold text-sm">{item.reviews.length}+</div>
                </div>
              </div>

              <div>
                <h4 className="text-xs uppercase tracking-widest text-brand-yellow font-bold mb-2">About this dish</h4>
                <p className="text-foreground/90 leading-relaxed">{item.description}</p>
              </div>

              <div>
                <h4 className="text-xs uppercase tracking-widest text-brand-yellow font-bold mb-3">Ingredients</h4>
                <div className="flex flex-wrap gap-2">
                  {item.ingredients.map((ing) => (
                    <span key={ing} className="text-sm bg-brand-charcoal/60 border border-border rounded-full px-3 py-1.5">{ing}</span>
                  ))}
                </div>
              </div>

              <div>
                <h4 className="text-xs uppercase tracking-widest text-brand-yellow font-bold mb-3">What people say</h4>
                <div className="space-y-3">
                  {item.reviews.map((r, i) => (
                    <motion.div key={i}
                      initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: i * 0.08 }}
                      className="bg-brand-charcoal/40 border border-border rounded-2xl p-4"
                    >
                      <div className="flex items-center gap-3 mb-2">
                        <div className="h-9 w-9 rounded-full bg-gradient-brand flex items-center justify-center font-bold text-white text-sm shrink-0">
                          {r.name[0]}
                        </div>
                        <div>
                          <div className="font-bold text-sm">{r.name}</div>
                          <div className="flex gap-0.5">
                            {Array.from({ length: r.rating }).map((_, j) => (
                              <Star key={j} className="h-3 w-3 fill-brand-yellow text-brand-yellow" />
                            ))}
                          </div>
                        </div>
                      </div>
                      <p className="text-sm text-foreground/90 leading-relaxed">"{r.text}"</p>
                    </motion.div>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

// ---------- Visit ----------
function Visit() {
  return (
    <section id="visit" className="py-20 sm:py-28">
      <div className="container mx-auto px-4">
        <Reveal>
          <div className="text-center mb-12">
            <div className="inline-flex items-center gap-2 text-brand-yellow text-sm font-bold uppercase tracking-widest mb-2">
              <MapPin className="h-4 w-4" /> Visit Us
            </div>
            <h2 className="font-display text-4xl sm:text-6xl">Come <span className="text-gradient-brand">Taste It Yourself</span></h2>
          </div>
        </Reveal>

        <div className="grid lg:grid-cols-2 gap-6 max-w-6xl mx-auto">
          <Reveal>
            <div className="bg-card border border-border rounded-3xl p-6 sm:p-8 h-full">
              <motion.div
                initial={{ y: -40, opacity: 0 }} whileInView={{ y: 0, opacity: 1 }}
                viewport={{ once: true }} transition={{ type: "spring", stiffness: 200, damping: 14 }}
                className="inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-brand mb-5"
              >
                <MapPin className="h-7 w-7 text-white" />
              </motion.div>
              <h3 className="font-display text-3xl tracking-wide mb-3">NEW BITES Penumur</h3>
              <p className="text-muted-foreground mb-6 leading-relaxed">
                Penumur, Chittoor District,<br />Andhra Pradesh – 517126
              </p>

              <div className="space-y-3 mb-6">
                <div className="flex items-center gap-3">
                  <div className="h-10 w-10 rounded-full bg-brand-red/15 text-brand-red flex items-center justify-center shrink-0">
                    <Phone className="h-4 w-4" />
                  </div>
                  <div className="min-w-0">
                    <div className="text-xs text-muted-foreground uppercase tracking-wider">Reach Us</div>
                    <div className="font-bold truncate">+91 93470 66382</div>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <div className="h-10 w-10 rounded-full bg-brand-yellow/15 text-brand-yellow flex items-center justify-center shrink-0">
                    <Clock className="h-4 w-4" />
                  </div>
                  <div>
                    <div className="text-xs text-muted-foreground uppercase tracking-wider">Open Daily</div>
                    <div className="font-bold">11 AM – 11 PM</div>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <div className="h-10 w-10 rounded-full bg-green-500/15 text-green-500 flex items-center justify-center shrink-0">
                    <ShieldCheck className="h-4 w-4" />
                  </div>
                  <div>
                    <div className="text-xs text-muted-foreground uppercase tracking-wider">Certified</div>
                    <div className="font-bold">Halal · Hygienic Kitchen</div>
                  </div>
                </div>
              </div>

              <MagneticButton href="https://www.google.com/maps/search/?api=1&query=Penumur+Chittoor+Andhra+Pradesh+517126"
                target="_blank" rel="noreferrer"
                className="inline-flex items-center gap-2 bg-gradient-brand text-white font-bold px-6 py-3 rounded-full">
                Get Directions <ChevronRight className="h-4 w-4" />
              </MagneticButton>
            </div>
          </Reveal>

          <Reveal delay={0.15}>
            <div className="rounded-3xl overflow-hidden border border-border h-full min-h-[360px] bg-card">
              <iframe title="Penumur map"
                src="https://www.google.com/maps?q=Penumur+Chittoor+Andhra+Pradesh+517126&output=embed"
                className="w-full h-full min-h-[360px] grayscale-[30%] contrast-110"
                loading="lazy" />
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

// ---------- Reviews ----------
const reviews: Review[] = [
  { name: "Priya R.", rating: 5, text: "Really taste was extremely superb! The chicken bucket is unbeatable in Penumur." },
  { name: "Rakesh K.", rating: 5, text: "Delicious food, excellent service, hygiene properly maintained. My family's favourite spot." },
  { name: "Anjali M.", rating: 5, text: "Tasty items available with good service and maintenance. The frankies are addictive!" },
  { name: "Vikram S.", rating: 4, text: "Best pizza in town. Cheese is loaded, crust is perfect. Will come back again and again." },
  { name: "Sneha P.", rating: 5, text: "Spicy hot wings are mind-blowing 🔥 Great value for the experience. Highly recommend!" },
  { name: "Mohan T.", rating: 5, text: "Brought the family — fresh, hot, and everyone left smiling." },
];

function Reviews() {
  const [active, setActive] = useState(0);
  const total = reviews.length;
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const goTo = (idx: number) => {
    setActive(((idx % total) + total) % total);
  };

  const next = () => goTo(active + 1);
  const prev = () => goTo(active - 1);

  useEffect(() => {
    timerRef.current = setInterval(next, 4000);
    return () => { if (timerRef.current) clearInterval(timerRef.current); };
  }, [active]);

  const getCard = (offset: number) => {
    const idx = ((active + offset) % total + total) % total;
    return reviews[idx];
  };

  return (
    <section id="reviews" className="py-20 sm:py-28 bg-brand-charcoal/40 overflow-hidden">
      <div className="container mx-auto px-4 mb-12">
        <Reveal>
          <div className="text-center">
            <div className="inline-flex items-center gap-2 text-brand-yellow text-sm font-bold uppercase tracking-widest mb-2">
              <Star className="h-4 w-4 fill-current" /> Loved By Locals
            </div>
            <h2 className="font-display text-4xl sm:text-6xl mb-6">What People <span className="text-gradient-brand">Say</span></h2>
            <div className="inline-flex flex-col sm:flex-row items-center gap-4 sm:gap-6 bg-card border border-border rounded-2xl px-6 py-4">
              <div className="text-6xl font-display text-gradient-brand leading-none">
                <Counter to={4.8} decimals={1} />
              </div>
              <div className="text-left">
                <div className="flex gap-0.5 mb-1">
                  {[0, 1, 2, 3, 4].map((i) => (
                    <motion.div key={i} initial={{ scale: 0, rotate: -180 }} whileInView={{ scale: 1, rotate: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1, type: "spring" }}>
                      <Star className="h-5 w-5 fill-brand-yellow text-brand-yellow" />
                    </motion.div>
                  ))}
                </div>
                <div className="text-sm text-muted-foreground">
                  Based on <Counter to={300} suffix="+" /> Google reviews
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </div>

      {/* Desktop: 3 cards with center elevated */}
      <div className="hidden sm:block">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-center gap-4 lg:gap-6">
            <button onClick={prev} aria-label="Previous review"
              className="shrink-0 h-10 w-10 rounded-full border border-border bg-card hover:border-brand-red hover:text-brand-red flex items-center justify-center transition">
              <ChevronLeft className="h-5 w-5" />
            </button>

            <div className="flex items-end justify-center gap-4 lg:gap-6 flex-1 max-w-5xl">
              {[-1, 0, 1].map((offset) => {
                const r = getCard(offset);
                const isCenter = offset === 0;
                return (
                  <motion.div
                    key={`${active}-${offset}`}
                    layout
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                    className={`shrink-0 bg-card border rounded-2xl p-6 transition-all duration-500 ${
                      isCenter
                        ? "border-brand-red/60 shadow-[var(--shadow-glow-red)] w-[340px] lg:w-[400px] z-10"
                        : "border-border opacity-70 w-[280px] lg:w-[320px]"
                    }`}
                  >
                    <div className="flex items-center gap-3 mb-4">
                      <div className="h-12 w-12 rounded-full bg-gradient-brand flex items-center justify-center font-bold text-white text-lg shrink-0">
                        {r.name[0]}
                      </div>
                      <div>
                        <div className="font-bold text-sm">{r.name}</div>
                        <div className="flex gap-0.5">
                          {Array.from({ length: r.rating }).map((_, j) => (
                            <Star key={j} className="h-3.5 w-3.5 fill-brand-yellow text-brand-yellow" />
                          ))}
                        </div>
                      </div>
                    </div>
                    <p className={`text-foreground/90 leading-relaxed ${isCenter ? "text-base" : "text-sm"}`}>"{r.text}"</p>
                  </motion.div>
                );
              })}
            </div>

            <button onClick={next} aria-label="Next review"
              className="shrink-0 h-10 w-10 rounded-full border border-border bg-card hover:border-brand-red hover:text-brand-red flex items-center justify-center transition">
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>
        </div>
      </div>

      {/* Mobile: single card carousel */}
      <div className="sm:hidden px-4">
        <div className="relative max-w-sm mx-auto">
          <AnimatePresence mode="wait">
            <motion.div
              key={active}
              initial={{ opacity: 0, x: 40 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -40 }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              className="bg-card border border-brand-red/40 rounded-2xl p-6 shadow-[var(--shadow-glow-red)]"
            >
              <div className="flex items-center gap-3 mb-4">
                <div className="h-12 w-12 rounded-full bg-gradient-brand flex items-center justify-center font-bold text-white text-lg shrink-0">
                  {reviews[active].name[0]}
                </div>
                <div>
                  <div className="font-bold text-sm">{reviews[active].name}</div>
                  <div className="flex gap-0.5">
                    {Array.from({ length: reviews[active].rating }).map((_, j) => (
                      <Star key={j} className="h-3.5 w-3.5 fill-brand-yellow text-brand-yellow" />
                    ))}
                  </div>
                </div>
              </div>
              <p className="text-foreground/90 leading-relaxed">"{reviews[active].text}"</p>
            </motion.div>
          </AnimatePresence>

          <div className="flex items-center justify-center gap-3 mt-6">
            <button onClick={prev} aria-label="Previous review"
              className="h-9 w-9 rounded-full border border-border bg-card hover:border-brand-red hover:text-brand-red flex items-center justify-center transition">
              <ChevronLeft className="h-4 w-4" />
            </button>
            <div className="flex gap-2">
              {reviews.map((_, i) => (
                <button
                  key={i}
                  onClick={() => goTo(i)}
                  aria-label={`Go to review ${i + 1}`}
                  className={`h-2 rounded-full transition-all ${
                    i === active ? "w-6 bg-brand-red" : "w-2 bg-border hover:bg-muted-foreground"
                  }`}
                />
              ))}
            </div>
            <button onClick={next} aria-label="Next review"
              className="h-9 w-9 rounded-full border border-border bg-card hover:border-brand-red hover:text-brand-red flex items-center justify-center transition">
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Desktop dots */}
      <div className="hidden sm:flex items-center justify-center gap-2 mt-8">
        {reviews.map((_, i) => (
          <button
            key={i}
            onClick={() => goTo(i)}
            aria-label={`Go to review ${i + 1}`}
            className={`h-2 rounded-full transition-all ${
              i === active ? "w-6 bg-brand-red" : "w-2 bg-border hover:bg-muted-foreground"
            }`}
          />
        ))}
      </div>
    </section>
  );
}

// ---------- Footer ----------
function Footer() {
  return (
    <footer className="border-t border-border pt-16 pb-8 bg-brand-black">
      <div className="container mx-auto px-4">
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-10 mb-12">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <img src={mascot} alt="" className="h-12 w-12" />
              <div className="font-display text-3xl tracking-wider">
                <span className="text-brand-yellow">NEW</span> <span className="text-brand-red">BITES</span>
              </div>
            </div>
            <p className="text-sm text-muted-foreground">A premium food discovery experience.<br />Rich Quality... Rich Taste.</p>
          </div>
          <div>
            <h4 className="font-bold mb-3 text-sm uppercase tracking-widest text-brand-yellow">Visit</h4>
            <p className="text-sm text-muted-foreground leading-relaxed">
              Penumur, Chittoor District,<br />Andhra Pradesh – 517126<br />Open 11 AM – 11 PM, all days
            </p>
          </div>
          <div>
            <h4 className="font-bold mb-3 text-sm uppercase tracking-widest text-brand-yellow">Follow</h4>
            <div className="flex gap-3 mb-4">
              <a href="#" aria-label="Instagram" className="h-10 w-10 rounded-full border border-border hover:border-brand-red hover:text-brand-red flex items-center justify-center transition"><InstagramIcon className="h-4 w-4" /></a>
              <a href="#" aria-label="Facebook" className="h-10 w-10 rounded-full border border-border hover:border-brand-red hover:text-brand-red flex items-center justify-center transition"><FacebookIcon className="h-4 w-4" /></a>
            </div>
            <div className="inline-flex items-center gap-1.5 text-xs font-bold border border-green-600/40 text-green-500 bg-green-600/10 rounded-full px-3 py-1">
              <ShieldCheck className="h-3.5 w-3.5" /> Halal Certified
            </div>
          </div>
        </div>
        <div className="border-t border-border pt-6 text-center text-xs text-muted-foreground">
          © {new Date().getFullYear()} NEW BITES Penumur. A food exploration experience — not an ordering platform.
        </div>
      </div>
    </footer>
  );
}

// ---------- Stats Banner ----------
function StatsBanner() {
  const stats = [
    { v: 300, suffix: "K+", label: "Happy Diners" },
    { v: 140, suffix: "+", label: "Expert Chefs" },
    { v: 4, suffix: "+", label: "Years of Experience" },
  ];
  return (
    <section className="relative overflow-hidden border-y border-border">
      <div className="absolute inset-0 -z-10">
        <img src={heroPizza} alt="" aria-hidden className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-brand-black/85" />
      </div>
      <div className="container mx-auto px-4 py-10 sm:py-14">
        <div className="grid grid-cols-3 gap-4 sm:gap-8 text-center">
          {stats.map((s, i) => (
            <Reveal key={i} delay={i * 0.1}>
              <div>
                <div className="font-display text-4xl sm:text-6xl text-foreground">
                  <Counter to={s.v} suffix={s.suffix} />
                </div>
                <div className="text-xs sm:text-sm text-muted-foreground mt-1 uppercase tracking-wider">{s.label}</div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

// ---------- Sub Nav (sticky) ----------
function SubNav() {
  const links = [
    { label: "Home", href: "#top" },
    { label: "Menu", href: "#menu" },
    { label: "Featured", href: "#featured" },
    { label: "Reviews", href: "#reviews" },
    { label: "Location", href: "#visit" },
  ];
  const categories = [
    { emoji: "🍕", label: "Pizzas", cat: "Pizzas" },
    { emoji: "🍔", label: "Burgers", cat: "Burgers" },
    { emoji: "🌯", label: "Frankies", cat: "Frankies" },
    { emoji: "🍗", label: "Wings ", cat: "Wings " },
    { emoji: "🔥", label: "Hot Picks", cat: "__featured" },
  ];
  const [active, setActive] = useState<string>("#top");
  useEffect(() => {
    const ids = links.map(l => l.href.slice(1));
    const onScroll = () => {
      const y = window.scrollY + 180;
      let current = "#top";
      for (const id of ids) {
        const el = document.getElementById(id);
        if (el && el.offsetTop <= y) current = "#" + id;
      }
      setActive(current);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const goCategory = (c: { cat: string; label: string }) => {
    if (c.cat === "__featured") {
      document.getElementById("featured")?.scrollIntoView({ behavior: "smooth" });
      return;
    }
    window.dispatchEvent(new CustomEvent("newbites:setCategory", { detail: c.cat }));
    setTimeout(() => document.getElementById("menu")?.scrollIntoView({ behavior: "smooth" }), 30);
  };

  return (
    <div className="sticky top-[64px] z-40 bg-brand-black/85 backdrop-blur-lg border-b border-border">
      <div className="container mx-auto px-4">
        {/* Row 1 — nav */}
        <div className="relative">
          <div className="flex items-center gap-1 overflow-x-auto scrollbar-none py-2.5">
            {links.map((l) => {
              const isActive = active === l.href;
              return (
                <a key={l.href} href={l.href}
                  className={`relative shrink-0 px-3 sm:px-4 py-1.5 text-sm font-semibold transition ${
                    isActive ? "text-brand-red" : "text-foreground/80 hover:text-foreground"
                  }`}>
                  {l.label}
                  {isActive && (
                    <motion.span layoutId="subnav-underline"
                      className="absolute left-2 right-2 -bottom-0.5 h-0.5 bg-brand-red rounded-full" />
                  )}
                </a>
              );
            })}
          </div>
        </div>
        {/* Row 2 — category quick chips */}
        <div className="">  {/*relative border-t border-border/60*/}
          <div className="flex gap-4 sm:gap-6 overflow-x-auto scrollbar-none py-3 -mx-1 px-1">
            {categories.map((c) => (
              <motion.button key={c.label} onClick={() => goCategory(c)}
                whileHover={{ scale: 1.06 }} whileTap={{ scale: 0.92 }}
                className="shrink-0 flex flex-col items-center gap-1.5 group">
                <span className="h-14 w-14 sm:h-16 sm:w-16 rounded-full bg-brand-yellow text-brand-black grid place-items-center text-2xl sm:text-3xl shadow-[var(--shadow-glow-yellow)] group-hover:shadow-[0_10px_30px_-5px_oklch(0.86_0.18_92/0.7)] transition-shadow">
                  {c.emoji}
                </span>
                <span className="text-[11px] sm:text-xs font-bold uppercase tracking-wider whitespace-nowrap">{c.label}</span>
              </motion.button>
            ))}
          </div>
          <div className="pointer-events-none absolute top-0 right-0 h-full w-10 bg-gradient-to-l from-brand-black to-transparent" />
        </div>
      </div>
    </div>
  );
}

// ---------- FAQ ----------
const faqs = [
  { q: "Do you offer student or birthday discounts?", a: "Yes! We offer a 10% discount for students and birthday parties — just mention it when ordering." },
  { q: "Is New Bites halal certified?", a: "Yes, New Bites is fully halal certified — quality and trust come first." },
  { q: "Can I order combo deals like the Chicken Dinner Combo?", a: "Absolutely — combos like the Chicken Dinner Combo (Fried Chicken + Sandwich + 250ml Coke) are available for just ₹299, dine-in or takeaway." },
  { q: "Do you offer home delivery?", a: "Yes, order directly via WhatsApp or call us, and we'll arrange delivery in and around Penumur." },
  { q: "Are franchise opportunities available?", a: "Yes! We're expanding — call 9676127900 or 9704907387 for franchise enquiries." },
];

function Faqs() {
  const [open, setOpen] = useState(0);
  return (
    <section id="faqs" className="py-20 sm:py-28 bg-brand-black">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-10 lg:gap-16 items-start">
          <Reveal>
            <div>
              <div className="inline-flex items-center gap-2 text-brand-red text-sm font-black uppercase tracking-[0.25em] mb-3">
                <HelpCircle className="h-4 w-4" /> FAQ's
              </div>
              <h2 className="font-display text-4xl sm:text-6xl leading-[1.05] mb-4">
                Frequently Asked <span className="text-brand-red">Questions</span>
              </h2>
              <p className="text-muted-foreground max-w-md mb-8">
                Got questions about ordering, offers, or dine-in at New Bites? Here are quick answers to what our customers ask most.
              </p>

              <div className="space-y-3">
                {faqs.map((f, i) => {
                  const isOpen = open === i;
                  return (
                    <div key={i} className={`rounded-2xl overflow-hidden border transition-colors ${
                      isOpen ? "border-brand-red" : "border-brand-yellow/40"
                    }`}>
                      <button onClick={() => setOpen(isOpen ? -1 : i)}
                        className={`w-full flex items-center justify-between gap-4 px-5 py-4 text-left font-bold transition-colors ${
                          isOpen ? "bg-brand-red text-white" : "bg-brand-yellow/90 text-brand-black hover:bg-brand-yellow"
                        }`}>
                        <span className="text-sm sm:text-base">{f.q}</span>
                        <ChevronDown className={`h-5 w-5 shrink-0 transition-transform duration-300 ${isOpen ? "rotate-180" : ""}`} />
                      </button>
                      <AnimatePresence initial={false}>
                        {isOpen && (
                          <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: "auto", opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                            className="overflow-hidden bg-brand-charcoal"
                          >
                            <p className="px-5 py-4 text-sm sm:text-base text-foreground/90 leading-relaxed">{f.a}</p>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  );
                })}
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.15}>
            <div className="relative rounded-[24px] overflow-hidden border border-border shadow-2xl aspect-[4/5] lg:aspect-[3/4] lg:sticky lg:top-32">
              <img src={heroPizza} alt="Inside New Bites" className="w-full h-full object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-brand-black/70 via-transparent to-transparent" />
              <div className="absolute bottom-5 left-5 right-5">
                <div className="inline-flex items-center gap-2 bg-brand-red text-white text-xs font-black uppercase tracking-widest px-3 py-1.5 rounded-full mb-2">
                  <Flame className="h-3.5 w-3.5" /> Rich Quality
                </div>
                <h3 className="font-display text-3xl sm:text-4xl">Taste the Difference</h3>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

function Home() {
  const [openItem, setOpenItem] = useState<FoodItem | null>(null);
  useDayMood();
  useEffect(() => {
    const onVis = () => document.documentElement.classList.toggle("nb-hidden", document.hidden);
    document.addEventListener("visibilitychange", onVis);
    return () => document.removeEventListener("visibilitychange", onVis);
  }, []);
  return (
    <div className="min-h-screen bg-background text-foreground relative">
      <ScrollProgress />
      {/* <SideFlames /> */}
      <AmbientBackground />
      <Header />
      <main>
        <Hero />
        <SectionDivider />
        <StatsBanner />
        <SubNav />
        <Featured onOpen={setOpenItem} />
        <Menu onOpen={setOpenItem} />
        <SectionDivider />
        <Gallery />
        <Visit />
        <Reviews />
        <Faqs />
      </main>
      <Footer />
      <DetailModal item={openItem} onClose={() => setOpenItem(null)} />
      <ScratchCardPopup />
      <AdsPopup />
      <BackToTop />
      <ConfettiHost />
    </div>
  );
}
