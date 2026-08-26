// Single API service layer.
//
// Every component reads data through the exported functions below. Today they
// resolve mock data; when the Django REST Framework backend is ready, replace
// only the bodies of these functions with `fetch(`${API_BASE}/...`)` calls —
// the signatures and return types already match the REST response shapes.
//
// export const API_BASE = import.meta.env.VITE_API_BASE_URL ?? "/api";

import type { BlogPost, Category, Product, Testimonial } from "./types";

import catAata from "@/assets/cat-aata.jpg";
import catMasala from "@/assets/cat-masala.jpg";
import heroMachine from "@/assets/hero-machine.jpg";
import product1 from "@/assets/product-1.jpg";
import product2 from "@/assets/product-2.jpg";
import product3 from "@/assets/product-3.jpg";
import blog1 from "@/assets/blog-1.jpg";
import blog2 from "@/assets/blog-2.jpg";
import blog3 from "@/assets/blog-3.jpg";

const categories: Category[] = [
  {
    id: 1,
    slug: "aata-pulverizer",
    name: "Aata Pulverizer",
    tagline: "Flour milling built for daily production",
    description:
      "Heavy-duty flour pulverizers engineered for wheat, maize, rice and millet. Balanced rotors and hardened beaters hold a consistent particle size hour after hour, whether you run a neighbourhood chakki or a commercial flour unit.",
    hp_range: "2 HP – 30 HP",
    image: catAata,
    product_count: 3,
  },
  {
    id: 2,
    slug: "masala-pulverizer",
    name: "Masala Pulverizer",
    tagline: "Cool grinding that protects aroma",
    description:
      "Spice pulverizers with food-grade SS 304 contact parts and low-heat chambers, so turmeric, chilli, coriander and cumin keep their colour and volatile oils. Quick-open chambers make changeovers between spices fast and clean.",
    hp_range: "1 HP – 20 HP",
    image: catMasala,
    product_count: 3,
  },
];

const products: Product[] = [
  {
    id: 1,
    slug: "pn-aata-1200",
    name: "PN Aata Pulverizer 1200",
    model: "PN-A1200",
    category: "aata-pulverizer",
    category_name: "Aata Pulverizer",
    hp: "10 HP",
    capacity: "120–150 kg/hr",
    short_description: "Commercial flour mill for continuous daily output.",
    description:
      "The PN-A1200 is our workhorse commercial flour pulverizer, built around a dynamically balanced rotor and a double-walled grinding chamber that keeps vibration and noise low even on a full ten-hour shift. Hardened beaters and a replaceable liner mean the wear parts, not the machine, take the punishment — and both can be changed on site in under an hour.",
    images: [heroMachine, product2, product1],
    video_url: "https://www.youtube.com/embed/ScMzIvxBSi4",
    specifications: {
      power: [
        { label: "Power Type", value: "Three Phase Electric" },
        { label: "Voltage", value: "400–440 V" },
        { label: "Current", value: "18 A" },
        { label: "Power Consumption", value: "7.5 kW" },
        { label: "Motor", value: "10 HP, 1440 RPM, copper wound" },
      ],
      build: [
        { label: "Material", value: "Mild steel body, SS 304 contact parts" },
        { label: "Automation Grade", value: "Semi-automatic" },
        { label: "Coating", value: "Powder coated, food-safe interior finish" },
      ],
      dimensions: [
        { label: "Chamber Type", value: "Double chamber, quick-open" },
        { label: "Machine Dimension", value: "1500 × 900 × 1650 mm" },
        { label: "Chamber Dimension", value: "460 × 220 mm" },
        { label: "Back Chamber", value: "380 × 200 mm" },
      ],
    },
  },
  {
    id: 2,
    slug: "pn-aata-600",
    name: "PN Aata Pulverizer 600",
    model: "PN-A600",
    category: "aata-pulverizer",
    category_name: "Aata Pulverizer",
    hp: "5 HP",
    capacity: "60–80 kg/hr",
    short_description: "Compact chakki-grade mill for shops and small units.",
    description:
      "A compact single-phase-capable flour pulverizer sized for neighbourhood chakki shops. Small footprint, simple belt drive and easily sourced wear parts make it the machine most of our first-time buyers start with.",
    images: [product1, product3, catAata],
    video_url: "https://www.youtube.com/embed/ScMzIvxBSi4",
    specifications: {
      power: [
        { label: "Power Type", value: "Single / Three Phase" },
        { label: "Voltage", value: "220 V / 400 V" },
        { label: "Current", value: "11 A" },
        { label: "Power Consumption", value: "3.7 kW" },
        { label: "Motor", value: "5 HP, 1440 RPM" },
      ],
      build: [
        { label: "Material", value: "Mild steel body, SS 304 grinding chamber" },
        { label: "Automation Grade", value: "Manual feed" },
        { label: "Coating", value: "Powder coated" },
      ],
      dimensions: [
        { label: "Chamber Type", value: "Single chamber" },
        { label: "Machine Dimension", value: "1100 × 700 × 1350 mm" },
        { label: "Chamber Dimension", value: "360 × 180 mm" },
        { label: "Back Chamber", value: "300 × 160 mm" },
      ],
    },
  },
  {
    id: 3,
    slug: "pn-aata-2400",
    name: "PN Aata Pulverizer 2400",
    model: "PN-A2400",
    category: "aata-pulverizer",
    category_name: "Aata Pulverizer",
    hp: "25 HP",
    capacity: "300–400 kg/hr",
    short_description: "Industrial line mill for high-volume flour plants.",
    description:
      "Our largest flour pulverizer, designed for plant installation with hopper feeding and cyclone collection. Reinforced base frame, oversized bearings and a serviceable rotor assembly built for multi-shift running.",
    images: [product2, heroMachine, product1],
    video_url: "https://www.youtube.com/embed/ScMzIvxBSi4",
    specifications: {
      power: [
        { label: "Power Type", value: "Three Phase Electric" },
        { label: "Voltage", value: "400–440 V" },
        { label: "Current", value: "42 A" },
        { label: "Power Consumption", value: "18.5 kW" },
        { label: "Motor", value: "25 HP, 1440 RPM, IE2" },
      ],
      build: [
        { label: "Material", value: "Heavy MS frame, SS 304 chamber" },
        { label: "Automation Grade", value: "Automatic feed with cyclone" },
        { label: "Coating", value: "Two-coat industrial epoxy" },
      ],
      dimensions: [
        { label: "Chamber Type", value: "Double chamber with air classifier" },
        { label: "Machine Dimension", value: "2100 × 1200 × 2100 mm" },
        { label: "Chamber Dimension", value: "610 × 300 mm" },
        { label: "Back Chamber", value: "500 × 260 mm" },
      ],
    },
  },
  {
    id: 4,
    slug: "pn-masala-800",
    name: "PN Masala Pulverizer 800",
    model: "PN-M800",
    category: "masala-pulverizer",
    category_name: "Masala Pulverizer",
    hp: "7.5 HP",
    capacity: "80–100 kg/hr",
    short_description: "Low-heat spice grinder with full SS contact parts.",
    description:
      "Built for masala units that grind chilli and turmeric back to back. The cooled chamber and controlled feed rate keep product temperature down, so colour and aroma survive the grind. Every contact surface is SS 304 and the chamber opens fully for washdown between batches.",
    images: [catMasala, product3, product1],
    video_url: "https://www.youtube.com/embed/ScMzIvxBSi4",
    specifications: {
      power: [
        { label: "Power Type", value: "Three Phase Electric" },
        { label: "Voltage", value: "400–440 V" },
        { label: "Current", value: "14 A" },
        { label: "Power Consumption", value: "5.5 kW" },
        { label: "Motor", value: "7.5 HP, 1440 RPM" },
      ],
      build: [
        { label: "Material", value: "Full SS 304 construction" },
        { label: "Automation Grade", value: "Semi-automatic" },
        { label: "Coating", value: "Mirror-polished food grade finish" },
      ],
      dimensions: [
        { label: "Chamber Type", value: "Cooled single chamber" },
        { label: "Machine Dimension", value: "1350 × 850 × 1550 mm" },
        { label: "Chamber Dimension", value: "420 × 200 mm" },
        { label: "Back Chamber", value: "340 × 180 mm" },
      ],
    },
  },
  {
    id: 5,
    slug: "pn-masala-300",
    name: "PN Masala Pulverizer 300",
    model: "PN-M300",
    category: "masala-pulverizer",
    category_name: "Masala Pulverizer",
    hp: "3 HP",
    capacity: "25–40 kg/hr",
    short_description: "Table-top spice pulverizer for small batches.",
    description:
      "A compact spice pulverizer for home industries, restaurants and specialty masala brands producing small, frequent batches. Light enough to move, strong enough to run all day.",
    images: [product3, catMasala, product1],
    video_url: "https://www.youtube.com/embed/ScMzIvxBSi4",
    specifications: {
      power: [
        { label: "Power Type", value: "Single Phase" },
        { label: "Voltage", value: "220 V" },
        { label: "Current", value: "9 A" },
        { label: "Power Consumption", value: "2.2 kW" },
        { label: "Motor", value: "3 HP, 2800 RPM" },
      ],
      build: [
        { label: "Material", value: "SS 304 body and chamber" },
        { label: "Automation Grade", value: "Manual feed" },
        { label: "Coating", value: "Brushed stainless finish" },
      ],
      dimensions: [
        { label: "Chamber Type", value: "Single chamber, hinged door" },
        { label: "Machine Dimension", value: "800 × 550 × 1050 mm" },
        { label: "Chamber Dimension", value: "280 × 140 mm" },
        { label: "Back Chamber", value: "220 × 120 mm" },
      ],
    },
  },
  {
    id: 6,
    slug: "pn-masala-1600",
    name: "PN Masala Pulverizer 1600",
    model: "PN-M1600",
    category: "masala-pulverizer",
    category_name: "Masala Pulverizer",
    hp: "20 HP",
    capacity: "200–260 kg/hr",
    short_description: "Plant-scale masala line with dust collection.",
    description:
      "A plant-scale spice pulverizer supplied with cyclone separator, dust collection bag filter and vibrating sieve. Configured per order for the spice mix and mesh size you produce.",
    images: [product2, catMasala, heroMachine],
    video_url: "https://www.youtube.com/embed/ScMzIvxBSi4",
    specifications: {
      power: [
        { label: "Power Type", value: "Three Phase Electric" },
        { label: "Voltage", value: "400–440 V" },
        { label: "Current", value: "34 A" },
        { label: "Power Consumption", value: "15 kW" },
        { label: "Motor", value: "20 HP, 1440 RPM, IE2" },
      ],
      build: [
        { label: "Material", value: "SS 304 chamber, MS painted frame" },
        { label: "Automation Grade", value: "Automatic with sieve line" },
        { label: "Coating", value: "Epoxy coated frame, polished chamber" },
      ],
      dimensions: [
        { label: "Chamber Type", value: "Double chamber with cyclone" },
        { label: "Machine Dimension", value: "1900 × 1100 × 2000 mm" },
        { label: "Chamber Dimension", value: "560 × 280 mm" },
        { label: "Back Chamber", value: "460 × 240 mm" },
      ],
    },
  },
];

const blogPosts: BlogPost[] = [
  {
    id: 1,
    slug: "choosing-the-right-hp-for-your-flour-mill",
    title: "Choosing the right HP for your flour mill",
    excerpt:
      "Most buyers over-buy or under-buy motor power. Here is how we size a pulverizer against real daily output, grain type and the power supply you actually have.",
    content: [
      "Motor horsepower is the first number every buyer asks about, and it is also the number most often chosen badly. A 25 HP machine in a shop that grinds 80 kg a day will cost you in electricity every single month; a 5 HP machine pushed to 200 kg a day will cost you in bearings, belts and downtime.",
      "Start from daily output, not peak capacity. Take the kilograms you genuinely need in a working day, divide by the hours you are willing to run the machine, and add roughly 20% headroom for feed variation and harder grains like maize.",
      "Then check your supply. Much of Nepal outside the Kathmandu and Pokhara corridors runs on single phase, and a three-phase 10 HP machine on an unstable line will trip more than it grinds. If phase conversion is not practical, we will quote a lower-HP twin-chamber configuration that reaches similar daily output at a gentler electrical load.",
      "Finally, think about the next three years. Upgrading a motor later is cheap; replacing an undersized frame is not. When a customer is on the edge between two sizes, we usually recommend the larger frame with the smaller motor.",
    ],
    cover_image: blog1,
    author: "Rajan Shrestha",
    published_at: "2026-07-18",
    read_time: "6 min read",
  },
  {
    id: 2,
    slug: "keeping-masala-cool-during-grinding",
    title: "Keeping masala cool during grinding",
    excerpt:
      "Heat is what dulls colour and strips aroma from ground spice. Three chamber and feed adjustments that measurably lower product temperature.",
    content: [
      "Every pulverizer converts a share of its motor energy into heat. In flour that mostly does not matter. In masala it decides whether your chilli stays bright red and your cumin still smells like cumin two weeks after packing.",
      "The first fix is feed discipline. A choked chamber grinds against itself, and temperature climbs fast. A steady, slightly under-rated feed rate produces cooler powder and, counter-intuitively, more output per shift.",
      "The second is chamber design. Our cooled chambers add an air gap and larger discharge area so ground material leaves quickly instead of recirculating. On a 7.5 HP machine that alone is worth eight to twelve degrees at the outlet.",
      "The third is scheduling. Grind your most heat-sensitive spice first, while the machine is still cold, and leave hard, dry material like coriander stem for the end of the shift.",
    ],
    cover_image: blog3,
    author: "Sunita Karki",
    published_at: "2026-06-02",
    read_time: "5 min read",
  },
  {
    id: 3,
    slug: "monthly-maintenance-checklist",
    title: "The monthly maintenance checklist we give every buyer",
    excerpt:
      "Ten minutes a month on bearings, belts and beaters is the difference between a machine that lasts four years and one that lasts fifteen.",
    content: [
      "Nothing on this list needs a technician. It needs a spanner, a grease gun and someone who will actually do it on the first of every month.",
      "Check belt tension first — a belt you can twist more than 90 degrees is slipping, and a slipping belt is quietly costing you output. Grease the bearings to the schedule on the plate, no more: over-greasing kills as many bearings as neglect.",
      "Open the chamber and look at the beater tips. Rounded tips mean coarser powder and higher current draw. Beaters are a consumable; treat them like one and replace them before the quality complaints arrive.",
      "Finally, log your current draw once a month with a clamp meter. A slow upward drift over several months is the earliest warning you will ever get that something inside needs attention.",
    ],
    cover_image: blog2,
    author: "Rajan Shrestha",
    published_at: "2026-04-24",
    read_time: "4 min read",
  },
  {
    id: 4,
    slug: "installing-a-pulverizer-line-in-a-small-space",
    title: "Installing a pulverizer line in a small space",
    excerpt:
      "Foundation, clearance, dust and power — what to prepare before the truck arrives so installation takes a day instead of a week.",
    content: [
      "Most delayed installations we see have nothing to do with the machine. They are foundations that were not cured, doorways too narrow for the frame, or a supply line that could not carry starting current.",
      "Pour the foundation at least seven days before delivery and keep it level within 3 mm. Leave 600 mm of clearance on the chamber side for opening and beater changes, and 400 mm behind the motor.",
      "Plan dust from day one. Even a well-sealed machine releases fines at the collection point; a simple cyclone plus bag filter keeps your workspace and your inspection reports clean.",
      "Send us photographs of the space before you order. We have redesigned base frames and discharge directions for dozens of tight Kathmandu ground-floor units, and it costs nothing at quotation stage.",
    ],
    cover_image: blog2,
    author: "Bikash Thapa",
    published_at: "2026-03-11",
    read_time: "5 min read",
  },
];

const testimonials: Testimonial[] = [
  {
    id: 1,
    name: "Hari Prasad Adhikari",
    company: "Adhikari Flour Mills, Butwal",
    location: "Butwal",
    rating: 5,
    quote:
      "We have run the 25 HP machine two shifts a day for four years. Beaters and belts get changed, nothing else. Their service team reached Butwal within two days the one time we needed them.",
    photo: null,
  },
  {
    id: 2,
    name: "Sabina Maharjan",
    company: "Everest Masala Udyog, Lalitpur",
    location: "Lalitpur",
    rating: 5,
    quote:
      "The colour of our chilli powder improved noticeably after we switched to their cooled chamber. Our buyers commented on it before we even told them we had changed machines.",
    photo: null,
  },
  {
    id: 3,
    name: "Deepak Rai",
    company: "Rai Traders, Dharan",
    location: "Dharan",
    rating: 5,
    quote:
      "I asked for a single phase option because our line is weak. Instead of selling me the bigger machine they quoted a smaller frame that suits our supply. That honesty is why I have sent them six customers.",
    photo: null,
  },
  {
    id: 4,
    name: "Ram Kumar Gurung",
    company: "Annapurna Chakki, Pokhara",
    location: "Pokhara",
    rating: 4,
    quote:
      "Delivery took a week longer than promised, but the installation team stayed until every setting was right and trained two of my staff properly. The machine has not stopped since.",
    photo: null,
  },
  {
    id: 5,
    name: "Nisha Shrestha",
    company: "Himalayan Spice Co., Biratnagar",
    location: "Biratnagar",
    rating: 5,
    quote:
      "Spare parts arrive by bus within 48 hours, every time. For a production unit that reliability matters more than the price on the invoice.",
    photo: null,
  },
];

const delay = <T>(data: T): Promise<T> => Promise.resolve(data);

export async function getCategories(): Promise<Category[]> {
  return delay(categories);
}

export async function getCategoryBySlug(slug: string): Promise<Category | null> {
  return delay(categories.find((c) => c.slug === slug) ?? null);
}

export async function getProducts(params?: { category?: string }): Promise<Product[]> {
  const list = params?.category ? products.filter((p) => p.category === params.category) : products;
  return delay(list);
}

export async function getProductBySlug(slug: string): Promise<Product | null> {
  return delay(products.find((p) => p.slug === slug) ?? null);
}

export async function getBlogPosts(): Promise<BlogPost[]> {
  return delay([...blogPosts].sort((a, b) => b.published_at.localeCompare(a.published_at)));
}

export async function getBlogPostBySlug(slug: string): Promise<BlogPost | null> {
  return delay(blogPosts.find((p) => p.slug === slug) ?? null);
}

export async function getTestimonials(): Promise<Testimonial[]> {
  return delay(testimonials);
}
