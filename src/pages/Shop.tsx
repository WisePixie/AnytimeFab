import { useEffect } from "react";
import { Link } from "react-router-dom";
import { ImageIcon } from "lucide-react";
import logo from "../images/logo.jpg";
import { CATEGORIES, PRODUCTS, type Product } from "../products";
import { productRfqMailto, waitlistMailto } from "../siteContact";

// Shown wherever a product has no real photo yet (image: null in products.ts).
const PhotoPlaceholder = ({ label }: { label: string }) => (
  <div
    className="mb-4 h-48 rounded-lg bg-light/60 border border-light flex flex-col items-center justify-center text-secondary"
    role="img"
    aria-label={`${label}: photo coming soon`}
  >
    <img
      src={logo}
      alt=""
      className="h-14 w-auto mb-3 object-contain opacity-70 rounded"
    />
    <span className="flex items-center text-sm font-medium">
      <ImageIcon className="h-4 w-4 mr-2 text-accent" />
      Photo coming soon
    </span>
  </div>
);

const ProductCard = ({ product }: { product: Product }) => {
  const comingSoon = product.status === "coming-soon";
  return (
    <div className="bg-white border border-light rounded-lg p-6 shadow-sm flex flex-col">
      {/* PRODUCT PHOTO: set `image` (and `imageAlt`) for this product in
          src/products.ts. Until then the placeholder tile shows. */}
      {product.image ? (
        <img
          src={product.image}
          alt={product.imageAlt ?? product.name}
          className="mb-4 h-48 w-full rounded-lg object-cover"
        />
      ) : (
        <PhotoPlaceholder label={product.name} />
      )}
      <div className="flex items-start justify-between gap-3 mb-2">
        <h3 className="text-xl font-semibold text-primary">{product.name}</h3>
        {comingSoon && (
          <span className="shrink-0 text-xs font-semibold uppercase tracking-wide bg-accent text-white rounded px-2 py-1">
            Coming soon
          </span>
        )}
      </div>
      <p className="text-secondary mb-6 flex-grow">
        {product.shortDescription}
      </p>
      <div className="flex items-center justify-between gap-3">
        {/* Price shows only once the owner sets it in products.ts. */}
        {product.price ? (
          <span className="text-accent font-bold">{product.price}</span>
        ) : (
          <span />
        )}
        {comingSoon ? (
          <a href={waitlistMailto(product.name)} className="btn-primary">
            Join the waitlist
          </a>
        ) : (
          <a href={productRfqMailto(product.name)} className="btn-primary">
            {product.status === "available" ? "Order by email" : "Request a quote"}
          </a>
        )}
      </div>
    </div>
  );
};

export const Shop = () => {
  useEffect(() => {
    document.title = "Shop | Anytime Fab, Ferndale, MI";
  }, []);
  return (
    <main className="pt-20">
      <section className="section-padding bg-light">
        <div className="container mx-auto">
          <h1 className="text-4xl font-bold text-primary mb-6">Shop</h1>
          <p className="text-lg text-secondary max-w-2xl">
            Products we design and build in our Ferndale shop. Some are ready
            to quote now, and some are still in testing. Join the waitlist and
            we'll let you know when they're ready.
          </p>
        </div>
      </section>

      <section className="section-padding">
        <div className="container mx-auto space-y-16">
          {CATEGORIES.map((category) => {
            const items = PRODUCTS.filter((p) => p.category === category);
            if (items.length === 0) return null;
            return (
              <div key={category}>
                <h2 className="text-3xl font-bold text-primary mb-2">
                  {category}
                </h2>
                <div className="w-20 h-1 bg-accent mb-8"></div>
                <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
                  {items.map((product) => (
                    <ProductCard key={product.slug} product={product} />
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </section>

      <section className="section-padding bg-light">
        <div className="container mx-auto">
          <h2 className="text-3xl font-bold text-primary mb-2">
            Custom Work and Services
          </h2>
          <div className="w-20 h-1 bg-accent mb-8"></div>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                title: "Custom Brackets",
                description:
                  "Precision-made brackets for automotive and industrial use.",
              },
              {
                title: "Prototype Panels",
                description:
                  "Custom-fabricated panels built to your dimensions.",
              },
              {
                title: "Welding Services",
                description:
                  "Professional weld work for repair, fabrication, and upgrades.",
              },
            ].map((item) => (
              <div
                key={item.title}
                className="bg-white border border-light rounded-lg p-6 shadow-sm flex flex-col"
              >
                <h3 className="text-2xl font-semibold text-primary mb-2">
                  {item.title}
                </h3>
                <p className="text-secondary mb-6 flex-grow">
                  {item.description}
                </p>
                <div>
                  <Link to="/quote" className="btn-primary inline-block">
                    Request a quote
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section-padding">
        <div className="container mx-auto text-center">
          <h2 className="text-3xl font-bold text-primary mb-4">
            Custom work: if you don't see it, we can build it
          </h2>
          <p className="text-secondary max-w-2xl mx-auto mb-8">
            Send us a print, a file or a photo of the part, and tell us how
            many you need and when.
          </p>
          <Link to="/quote" className="btn-primary inline-block">
            Get a Quote
          </Link>
        </div>
      </section>
    </main>
  );
};
