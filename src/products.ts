// Store products, kept in one place so price, photo and status can be filled
// in later without touching the Shop page layout.
//
// RULES (owner, 12/4): no invented prices, specs, fitment, materials,
// finishes, load ratings or lead times. Leave price and image null until the
// owner gives them. Product photos must be real shop photos, never CAD renders.

export type ProductStatus = "available" | "coming-soon" | "quote";

export type ProductCategory = "Auto / Race" | "Outdoor / Home" | "Shop & Gas";

export interface Product {
  name: string;
  slug: string;
  category: ProductCategory;
  status: ProductStatus;
  /** Display price, e.g. "$249". null = not set by the owner (none shown). */
  price: string | null;
  shortDescription: string;
  /**
   * Real product photo. null = "Photo coming soon" tile.
   * To add one: put the file in src/images/, import it at the top of this
   * file (e.g. `import generatorStand from "./images/GeneratorStand.jpg";`)
   * and set `image: generatorStand`. Also set `imageAlt`.
   */
  image: string | null;
  imageAlt?: string;
  seoTitle: string;
  seoDescription: string;
}

// Category order on the Shop page.
export const CATEGORIES: ProductCategory[] = [
  "Auto / Race",
  "Outdoor / Home",
  "Shop & Gas",
];

export const PRODUCTS: Product[] = [
  {
    name: "F-Body Door Hinges (Camaro / Firebird)",
    slug: "f-body-door-hinges",
    category: "Auto / Race",
    status: "coming-soon",
    price: null,
    shortDescription:
      "We're building a door hinge set for F-body Camaros and Firebirds in our Ferndale shop. It's in testing now. Join the waitlist and we'll let you know when it's ready.",
    image: null, // PHOTO: real shop photo after release only. No CAD renders.
    seoTitle: "F-Body Camaro & Firebird Door Hinges - Coming Soon | Anytime Fab",
    seoDescription:
      "F-body door hinges in testing at our Ferndale, MI shop. Join the waitlist to hear when they're ready.",
  },
  {
    name: "Generator Stand",
    slug: "generator-stand",
    category: "Outdoor / Home",
    status: "quote",
    price: null,
    shortDescription:
      "A stand that gets your generator up off the ground, built in our Ferndale shop. Not sure it fits your unit? Send us the make and model and we'll tell you straight.",
    image: null, // PHOTO: real shop photo of the stand goes here.
    seoTitle: "Generator Stand | Made in Ferndale, MI | Anytime Fab",
    seoDescription:
      "Generator stand built in Ferndale, MI. Send us your generator's make and model and ask for a quote.",
  },
  {
    name: "Solar Lantern",
    slug: "solar-lantern",
    category: "Outdoor / Home",
    status: "coming-soon",
    price: null,
    shortDescription:
      "A solar lantern we're developing in-house. It's still in testing. Join the waitlist and we'll tell you when it's ready.",
    image: null, // PHOTO: real shop photo after release only. No concept renders.
    seoTitle: "Solar Lantern - Coming Soon | Anytime Fab",
    seoDescription:
      "A solar lantern made in Ferndale, MI. In testing now. Join the waitlist to hear when it's ready.",
  },
  {
    name: "CO2 Bottle Quick-Release Bracket",
    slug: "co2-bottle-quick-release-bracket",
    category: "Shop & Gas",
    status: "quote",
    price: null,
    shortDescription:
      "A quick-release bracket that holds a CO2 bottle in place and lets it come out fast when you need it. Built in our Ferndale shop. Ask us about bottle sizes and mounting.",
    image: null, // PHOTO: real shop photo of the bracket goes here.
    seoTitle: "CO2 Bottle Quick-Release Bracket | Anytime Fab, Ferndale MI",
    seoDescription:
      "Quick-release CO2 bottle bracket built in Ferndale, MI. Ask about bottle sizes and mounting options.",
  },
];
