"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Minus, Plus, X } from "lucide-react";
import { EASE } from "@/components/motion/Reveal";
import { useCart } from "./CartContext";
import { formatPrice } from "./products";

export function CartDrawer() {
  const { lines, subtotal, open, setOpen, increment, decrement, remove } = useCart();
  const [checkout, setCheckout] = useState(false);

  const goToShop = () => {
    setOpen(false);
    window.setTimeout(
      () => document.querySelector("#shop")?.scrollIntoView({ behavior: "smooth", block: "start" }),
      280,
    );
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          key="cart"
          className="fixed inset-0 z-[60]"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3, ease: EASE }}
        >
          <button
            aria-label="Close cart"
            onClick={() => setOpen(false)}
            className="absolute inset-0 bg-foreground/40 backdrop-blur-[2px]"
          />

          <motion.aside
            role="dialog"
            aria-label="Your cart"
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ duration: 0.55, ease: EASE }}
            className="absolute right-0 top-0 flex h-full w-full max-w-[400px] flex-col border-l border-border bg-background shadow-2xl sm:w-[400px]"
          >
            <header className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-4 border-b border-border px-5 py-5 md:px-6">
              <h2 className="display truncate text-2xl text-foreground">Your Cart</h2>
              <button
                aria-label="Close cart"
                onClick={() => setOpen(false)}
                className="shrink-0 p-2 text-foreground transition-colors hover:text-primary"
              >
                <X className="h-[18px] w-[18px]" strokeWidth={1.5} />
              </button>
            </header>

            {lines.length === 0 ? (
              <div className="flex grow flex-col items-center justify-center gap-6 px-8 text-center">
                <p className="eyebrow text-muted-foreground">Your cart is empty</p>
                <button
                  onClick={goToShop}
                  className="border border-foreground/70 px-6 py-3 text-[0.7rem] font-semibold uppercase tracking-[0.22em] text-foreground transition-colors hover:bg-foreground hover:text-background"
                >
                  Explore Collection
                </button>
              </div>
            ) : (
              <>
                <ul className="grow overflow-y-auto px-5 py-5 md:px-6">
                  {lines.map((line) => (
                    <li
                      key={line.product.id}
                      className="grid grid-cols-[72px_minmax(0,1fr)] gap-4 border-b border-border py-5 first:pt-0"
                    >
                      <img
                        src={line.product.img}
                        alt={line.product.alt}
                        loading="lazy"
                        width={900}
                        height={1200}
                        className="aspect-[3/4] w-[72px] shrink-0 object-cover"
                      />
                      <div className="min-w-0">
                        <p className="eyebrow text-primary">{line.product.code}</p>
                        <p className="display mt-1 truncate text-lg text-foreground">
                          {line.product.name}
                        </p>
                        <p className="mt-1 text-sm text-muted-foreground">
                          {formatPrice(line.product.price)}
                        </p>

                        <div className="mt-3 flex items-center justify-between gap-3">
                          <div className="flex items-center border border-border">
                            <button
                              aria-label={`Decrease quantity of ${line.product.name}`}
                              onClick={() => decrement(line.product.id)}
                              className="p-2 text-foreground transition-colors hover:text-primary"
                            >
                              <Minus className="h-3.5 w-3.5" strokeWidth={1.5} />
                            </button>
                            <span className="min-w-8 text-center text-sm tabular-nums text-foreground">
                              {line.qty}
                            </span>
                            <button
                              aria-label={`Increase quantity of ${line.product.name}`}
                              onClick={() => increment(line.product.id)}
                              className="p-2 text-foreground transition-colors hover:text-primary"
                            >
                              <Plus className="h-3.5 w-3.5" strokeWidth={1.5} />
                            </button>
                          </div>
                          <button
                            onClick={() => remove(line.product.id)}
                            className="text-[0.65rem] font-semibold uppercase tracking-[0.2em] text-muted-foreground transition-colors hover:text-primary"
                          >
                            Remove
                          </button>
                        </div>
                      </div>
                    </li>
                  ))}
                </ul>

                <footer className="border-t border-border px-5 py-5 md:px-6">
                  <div className="flex items-baseline justify-between gap-4">
                    <span className="eyebrow text-muted-foreground">Subtotal</span>
                    <span className="display text-2xl text-foreground">
                      {formatPrice(subtotal)}
                    </span>
                  </div>
                  <button
                    onClick={() => setCheckout(true)}
                    className="mt-5 w-full bg-primary px-6 py-4 text-[0.7rem] font-semibold uppercase tracking-[0.22em] text-primary-foreground transition-opacity hover:opacity-90"
                  >
                    Checkout
                  </button>
                  <button
                    onClick={() => setOpen(false)}
                    className="mt-3 w-full py-2 text-[0.65rem] font-semibold uppercase tracking-[0.2em] text-muted-foreground transition-colors hover:text-primary"
                  >
                    Continue Shopping
                  </button>
                </footer>
              </>
            )}

            <AnimatePresence>
              {checkout && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.3, ease: EASE }}
                  className="absolute inset-0 grid place-items-center bg-background/95 px-8 text-center backdrop-blur-sm"
                >
                  <motion.div
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 8 }}
                    transition={{ duration: 0.45, ease: EASE }}
                  >
                    <p className="eyebrow text-primary">SOLVÉ</p>
                    <h3 className="display mt-4 text-3xl leading-tight text-foreground">
                      Checkout Experience Coming Soon
                    </h3>
                    <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
                      This is a concept experience. Your selection stays saved in the cart.
                    </p>
                    <button
                      onClick={() => setCheckout(false)}
                      className="mt-8 border border-foreground/70 px-6 py-3 text-[0.7rem] font-semibold uppercase tracking-[0.22em] text-foreground transition-colors hover:bg-foreground hover:text-background"
                    >
                      Return to Shopping
                    </button>
                  </motion.div>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.aside>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
