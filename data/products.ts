export type ProductCategory =
  | "Lighting & Lanterns"
  | "Planters & Vases"
  | "Tableware"
  | "Wall Art";

export type FilterCategory = "All" | ProductCategory;

export interface Product {
  sku: string;
  name: string;
  category: ProductCategory;
  material: string;
  finish: string;
  moq: string;
  dimensions: string;
  weight: string;
  leadTime: string;
  packaging: string;
  customization: string;
  description: string;
  imageUrl: string;
  imageAlt: string;
}

export const WHATSAPP_NUMBER = "917078911600";
export const PHONE_DISPLAY = "+91 70789 11600";
export const PHONE_TEL_URL = "tel:+917078911600";
export const CONTACT_EMAIL = "bhaskarsharma2905@gmail.com";

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

export function buildMailtoUrl(subject: string, body?: string): string {
  const query = body
    ? `subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
    : `subject=${encodeURIComponent(subject)}`;
  return `mailto:${CONTACT_EMAIL}?${query}`;
}

export const HERO_WHATSAPP_URL = buildWhatsAppUrl(
  "Hi Kashiwal Exports, I would like to request your B2B export catalogue."
);

export const HERO_IMAGE_URL =
  "https://images.unsplash.com/photo-1760727467204-981086f6adfc?auto=format&fit=crop&w=1800&q=85";

export function buildProductWhatsAppUrl(
  product: Pick<Product, "name" | "sku" | "moq">
): string {
  const message = `Hi Kashiwal Exports, I would like a B2B bulk quote for ${product.name} (SKU: ${product.sku}, ${product.moq}). Please share FOB pricing, tier pricing, customization options, and lead time.`;
  return buildWhatsAppUrl(message);
}

export function buildProductMailtoUrl(
  product: Pick<Product, "name" | "sku" | "moq">
): string {
  return buildMailtoUrl(
    `B2B Bulk Quote Request: ${product.name} (${product.sku})`,
    `Hi Kashiwal Exports,\n\nI would like a B2B FOB quotation for ${product.name} (SKU: ${product.sku}, ${product.moq}).\n\nPlease share tier pricing, customization options, and estimated lead time.\n\nThank you.`
  );
}

export const PRODUCT_CATEGORIES: FilterCategory[] = [
  "All",
  "Lighting & Lanterns",
  "Planters & Vases",
  "Tableware",
  "Wall Art",
];

export const PRODUCTS: Product[] = [
  {
    sku: "KB-101",
    name: "Noor Pierced Brass Hanging Lantern",
    category: "Lighting & Lanterns",
    material: "Solid Cast Brass, Antique Patina Finish",
    finish: "Hand-Aged Antique Brass (Clear Lacquer Sealed)",
    moq: "MOQ: 50 Pieces",
    dimensions: "38 × 22 × 22 cm",
    weight: "2.4 kg / unit",
    leadTime: "25–30 Days FOB",
    packaging: "5-ply corrugated master carton, foam-molded, private label barcode",
    customization: "UL/CE wiring kit, chain length, antique or matte black patina",
    description:
      "Hand-pierced Moradabad lattice lantern engineered for boutique hospitality lobbies, resort verandas, and luxury retail lighting assortments.",
    imageUrl:
      "https://images.unsplash.com/photo-1760727467204-981086f6adfc?auto=format&fit=crop&w=1400&q=85",
    imageAlt: "Handcrafted solid brass hanging candle lantern with intricate filigree",
  },
  {
    sku: "KB-102",
    name: "Aurelia Geometric Brass Cage Pendant",
    category: "Lighting & Lanterns",
    material: "Heavy-Gauge Brass Wire, Warm Burnished Finish",
    finish: "Brushed Champagne Brass / Matte Bronze",
    moq: "MOQ: 40 Pieces",
    dimensions: "32 × 28 × 28 cm",
    weight: "1.8 kg / unit",
    leadTime: "21–28 Days FOB",
    packaging: "Drop-tested export box with E27/E26 brass socket assembly",
    customization: "Cord color, ceiling canopy branding, custom cage proportions",
    description:
      "Architectural geometric pendant light fabricated from precision-brazed solid brass rods, suited for international café chains and home lighting retailers.",
    imageUrl:
      "https://images.unsplash.com/photo-1733493520076-56882ea21085?auto=format&fit=crop&w=1400&q=85",
    imageAlt: "Warm geometric metal cage pendant lamps suspended in hospitality interior",
  },
  {
    sku: "KB-201",
    name: "Zari Hammered Honeycomb Copper & Brass Vase",
    category: "Planters & Vases",
    material: "Hand-Spun Copper-Brass Alloy, Satin Lustre",
    finish: "Satin Burnished Copper & Brass with Food-Safe Interior Seal",
    moq: "MOQ: 60 Pieces",
    dimensions: "30 × 12 × 12 cm",
    weight: "1.15 kg / unit",
    leadTime: "20–25 Days FOB",
    packaging: "Individual velvet-wrapped sleeve inside export-grade master box",
    customization: "Custom embossing pattern, laser-engraved base logo, height variants",
    description:
      "Signature hand-beaten honeycomb vessel showcasing traditional Moradabad repoussé metalwork for floral boutiques and department store giftware.",
    imageUrl:
      "https://images.unsplash.com/photo-1762548470420-49f55dee86df?auto=format&fit=crop&w=1400&q=85",
    imageAlt: "Hammered honeycomb metallic copper and brass tall flower vase",
  },
  {
    sku: "KB-202",
    name: "Veranda Spun Brass Cachepot Planter Trio",
    category: "Planters & Vases",
    material: "Heavy-Gauge Spun Brass, Mirror-Buffed Finish",
    finish: "Brushed & Polished Gold Brass (Anti-Tarnish Coat)",
    moq: "MOQ: 50 Sets",
    dimensions: "Ø 24 × 22 cm (Large)",
    weight: "3.1 kg / 3-pc nested set",
    leadTime: "25–30 Days FOB",
    packaging: "Nested space-saving export carton (reduces container CBM by 40%)",
    customization: "Optional powder-coated iron stands, drainage plug, custom diameters",
    description:
      "Tapered spun-brass indoor planters engineered with nested shipping geometry to optimize ocean freight volume for global garden and homeware chains.",
    imageUrl:
      "https://images.unsplash.com/photo-1580064141068-f42c18d153f5?auto=format&fit=crop&w=1400&q=85",
    imageAlt: "Set of three spun brass indoor planter pots with metallic watering pitcher",
  },
  {
    sku: "KB-301",
    name: "Maharaja Hand-Hammered Brass Centerpiece Bowl",
    category: "Tableware",
    material: "Solid Sheet Brass, Hand-Planished Satin Gold",
    finish: "Artisan Hammered Raw Brass, Lead-Free Clear Coat",
    moq: "MOQ: 80 Pieces",
    dimensions: "Ø 28 × 10 cm",
    weight: "0.95 kg / unit",
    leadTime: "18–25 Days FOB",
    packaging: "Tissue & bubble wrap in die-cut OEM gift box",
    customization: "Food-grade tin lining, matte charcoal exterior, monogram stamping",
    description:
      "Sculptural organic-rim brass bowl crafted by master metalsmiths for fine-dining table styling, hotel concierge welcome displays, and retail gift sets.",
    imageUrl:
      "https://images.unsplash.com/photo-1786840228836-137f4f9ad61c?auto=format&fit=crop&w=1400&q=85",
    imageAlt: "Hand-hammered golden solid brass sculptural serving bowl",
  },
  {
    sku: "KB-302",
    name: "Heritage Cast Brass Pedestal Candle Holders",
    category: "Tableware",
    material: "Sand-Cast Solid Brass, Heirloom Antique Finish",
    finish: "Aged Brass Patina (Hand-Rubbed Wax Seal)",
    moq: "MOQ: 100 Pieces",
    dimensions: "14 × 10 × 10 cm",
    weight: "0.65 kg / unit",
    leadTime: "18–22 Days FOB",
    packaging: "Compartmentalized 12-pc export tray with felt base pads",
    customization: "Assorted height sets (3-tier), hammered or smooth rim, gift boxing",
    description:
      "Timeless lathe-turned and sand-cast pedestal votive holders ideal for banquet hospitality tables, seasonal retail collections, and spa interiors.",
    imageUrl:
      "https://images.unsplash.com/photo-1729087176894-778570ba2bf8?auto=format&fit=crop&w=1400&q=85",
    imageAlt: "Collection of lit handcrafted solid brass pedestal candle holders",
  },
  {
    sku: "KB-401",
    name: "Royal Filigree Gilded Brass Wall Mirror",
    category: "Wall Art",
    material: "Cast Brass Scrollwork Frame, Beveled Mirror Glass",
    finish: "Antique Champagne Gilding with Hand-Distressed Highlights",
    moq: "MOQ: 25 Pieces",
    dimensions: "92 × 56 × 4.5 cm",
    weight: "6.8 kg / unit",
    leadTime: "30–35 Days FOB",
    packaging: "ISTA-3A drop-tested wooden crate / honeycomb corner protection",
    customization: "Custom mirror shapes, antique silver or blackened brass leafing",
    description:
      "Heirloom-quality ornate scrollwork frame sand-cast in Moradabad and hand-chiseled for luxury hotel suites, architectural specifiers, and gallery showrooms.",
    imageUrl:
      "https://images.unsplash.com/photo-1585033120874-0300a04ded70?auto=format&fit=crop&w=1400&q=85",
    imageAlt: "Ornate gilded cast brass wall mirror with intricate handcrafted scrollwork",
  },
  {
    sku: "KB-402",
    name: "Kala Fluted Architectural Brass Wall Sculpture",
    category: "Wall Art",
    material: "Solid Formed Brass Relief, Brushed Architectural Gold",
    finish: "Directional Satin Brass with UV-Resistant Clear Coat",
    moq: "MOQ: 30 Pieces",
    dimensions: "65 × 42 × 6 cm",
    weight: "4.2 kg / unit",
    leadTime: "25–32 Days FOB",
    packaging: "Custom EPE foam cavity box with concealed French-cleat wall bracket",
    customization: "Bespoke hospitality wall dimensions, anodized bronze or pewter tones",
    description:
      "Contemporary fluted dimensional brass wall relief designed for commercial hospitality corridors, executive lounges, and modern design-led retail.",
    imageUrl:
      "https://images.unsplash.com/photo-1612392549386-b6969764af6f?auto=format&fit=crop&w=1400&q=85",
    imageAlt: "Sculptural fluted brushed brass architectural wall art relief",
  },
];

export interface TrustStat {
  value: string;
  label: string;
  detail: string;
}

export const TRUST_STATS: TrustStat[] = [
  {
    value: "15+ Years",
    label: "15+ Years Export Experience",
    detail: "Serving international importers, department stores, and hospitality procurement teams since 2011.",
  },
  {
    value: "25+ Countries",
    label: "25+ Countries Served",
    detail: "Consistent shipments across USA, UK, Germany, France, UAE, Australia, and Japan.",
  },
  {
    value: "50,000+ Units",
    label: "50,000+ Units Monthly Capacity",
    detail: "In-house foundry casting, metal spinning, electroplating, and lacquering lines in Moradabad.",
  },
  {
    value: "100% Custom",
    label: "100% Custom OEM/ODM Packaging",
    detail: "Private-label hangtags, EAN/UPC barcodes, ISTA drop-tested cartons, and bespoke CAD prototyping.",
  },
];

export interface ExportStep {
  step: string;
  title: string;
  description: string;
  deliverable: string;
}

export const EXPORT_STEPS: ExportStep[] = [
  {
    step: "01",
    title: "Sample & Design Approval",
    description:
      "Share your target SKUs, custom CAD drawings, or finish swatches. Our Moradabad prototyping studio ships physical pre-production samples via DHL/FedEx within 7–10 days.",
    deliverable: "Approved Golden Sample & Spec Sheet",
  },
  {
    step: "02",
    title: "Quality-Checked Production",
    description:
      "Mass production across our ISO 9001 workshops undergoes 3-stage QC—raw alloy gauging, finish & lacquer adhesion testing, and AQL 2.5 pre-shipment inspection.",
    deliverable: "AQL Inspection & Drop-Test Ready Cartons",
  },
  {
    step: "03",
    title: "Sea/Air Freight & Documentation",
    description:
      "Seamless dispatch via Mundra, Nhava Sheva, or Delhi IGI with complete export paperwork: Commercial Invoice, Packing List, Bill of Lading, and Certificate of Origin.",
    deliverable: "FOB / CIF / DDP Global Delivery",
  },
];
