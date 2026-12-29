"use client";

import { useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { navLinks, site } from "@/lib/site";

export function MobileMenu({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  const pathname = usePathname();
  const reduce = useReducedMotion();

  // Lock body scroll while open.
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-40 flex flex-col bg-ivory lg:hidden"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.35 }}
        >
          <div className="flex flex-1 flex-col justify-center px-gutter pt-24">
            <span className="eyebrow mb-8 text-muted">Menu</span>
            <ul className="flex flex-col">
              {navLinks.map((link, i) => {
                const active = pathname === link.href;
                return (
                  <motion.li
                    key={link.href}
                    initial={reduce ? { opacity: 0 } : { opacity: 0, y: 22 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                      delay: 0.1 + i * 0.07,
                      duration: 0.55,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                  >
                    <Link
                      href={link.href}
                      onClick={onClose}
                      className="flex items-baseline justify-between border-b border-line py-5"
                    >
                      <span
                        className={`font-serif text-4xl font-medium tracking-tight transition-colors ${
                          active ? "text-champagne-deep" : "text-espresso"
                        }`}
                      >
                        {link.label}
                      </span>
                      <span className="font-sans text-[0.65rem] tracking-[0.3em] text-muted">
                        0{i + 1}
                      </span>
                    </Link>
                  </motion.li>
                );
              })}
            </ul>

            <motion.div
              initial={{ opacity: 0, y: 22 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5, duration: 0.5 }}
              className="mt-12 flex flex-col gap-6"
            >
              <Link
                href="/booking"
                onClick={onClose}
                className="inline-flex items-center justify-center bg-espresso px-7 py-4 font-sans text-xs uppercase tracking-[0.28em] text-ivory"
              >
                Book an Appointment
              </Link>

              <div className="flex flex-col gap-1 font-sans text-sm font-light text-muted">
                <span className="text-espresso">{site.phoneDisplay}</span>
                <span>{site.email}</span>
                <span className="mt-1 text-xs italic text-champagne-deep">
                  Demo details — fictional studio
                </span>
              </div>
            </motion.div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
