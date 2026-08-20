"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Heart, Check } from "lucide-react";
import { Reveal, RevealText, StaggerGroup, StaggerItem, EASE } from "@/components/motion/Reveal";
import { products, formatPrice, type Product } from "./products";
import { useCart } from "./CartContext";

function ProductCard({ product }: { product: Product }) {
  const { add } = useCart();
  const [fav, setFav] = useState(false);
  const [added, setAdded] = useState(false);

  const onAdd = () => {
    add(product);
    setAdded(true);
    window.setTimeout(() => setAdded(false), 1600);
  };

  return (
    <StaggerItem className="group flex flex-col">
      <div className="relative overflow-hidden bg-card">
        <img
          src={product.img}
          alt={product.alt}
          loading="lazy"
          width={900}
          height={1200}
          className="aspect-[3/4] w-full object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-[1.04]"
        />
        <span className="absolute left-4 top-4 bg-background/85 px-3 py-1.5 text-[0.65rem] font-semibold tracking-[0.24em] text-primary backdrop-blur-sm">
          {product.code}
        </span>
        <button
          aria-label={fav ? `Remove ${product.name} from favourites` : `Save ${product.name}`}
          aria-pressed={fav}
          onClick={() => setFav((v) => !v)}
          className="absolute right-4 top-4 grid h-9 w-9 place-items-center bg-background/85 text-foreground backdrop-blur-sm transition-colors hover:text-primary"
        >
          <Heart
            className="h-[16px] w-[16px]"
            strokeWidth={1.5}
            fill={fav ? "currentColor" : "none"}
          />
        </button>
      </div>

      <div className="mt-5 grid grid-cols-[minmax(0,1fr)_auto] items-start gap-3">
        <h3 className="display min-w-0 text-xl leading-tight text-foreground">{product.name}</h3>
        <span className="shrink-0 text-sm font-semibold tracking-[0.08em] text-primary">
          {formatPrice(product.price)}
        </span>
      </div>
      <p className="mt-2 grow text-sm leading-relaxed text-muted-foreground">{product.desc}</p>

      <button
        onClick={onAdd}
        className="group/btn relative mt-5 overflow-hidden border border-foreground/70 px-5 py-3 text-[0.7rem] font-semibold uppercase tracking-[0.22em] text-foreground transition-colors duration-500 hover:text-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
      >
        <span
          aria-hidden
          className="absolute inset-0 origin-bottom scale-y-0 bg-foreground transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover/btn:scale-y-100"
        />
        <span className="relative inline-flex items-center justify-center gap-2">
          <AnimatePresence mode="wait" initial={false}>
            {added ? (
              <motion.span
                key="added"
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.25, ease: EASE }}
                className="inline-flex items-center gap-2"
              >
                <Check className="h-[14px] w-[14px]" strokeWidth={2} /> Added
              </motion.span>
            ) : (
              <motion.span
                key="add"
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.25, ease: EASE }}
              >
                Add to cart
              </motion.span>
            )}
          </AnimatePresence>
        </span>
      </button>
    </StaggerItem>
  );
}

export function ShopCollection() {
  return (
    <section id="shop" className="mx-auto max-w-7xl px-5 py-24 md:px-8 md:py-32">
      <div className="grid gap-4 border-b border-border pb-8 sm:grid-cols-[minmax(0,1fr)_auto] sm:items-end">
        <h2 className="display text-[clamp(2.2rem,7vw,5.2rem)] text-foreground">
          <RevealText text="Shop The Collection" stagger={0.05} />
        </h2>
        <Reveal delay={0.25}>
          <span className="eyebrow text-muted-foreground">Six pieces — SS/26</span>
        </Reveal>
      </div>

      <StaggerGroup
        className="mt-12 grid gap-10 sm:grid-cols-2 lg:grid-cols-3"
        stagger={0.1}
        delay={0.1}
      >
        {products.map((p) => (
          <ProductCard key={p.id} product={p} />
        ))}
      </StaggerGroup>
    </section>
  );
}
