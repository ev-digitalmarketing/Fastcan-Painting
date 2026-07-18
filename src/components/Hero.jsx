"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import SwatchDivider from "./SwatchDivider";

const container = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.09, delayChildren: 0.15 },
  },
};

const line = {
  hidden: { opacity: 0, y: 28 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] } },
};

export default function Hero() {
  return (
    <section id="top" className="relative bg-ink text-canvas pt-20 overflow-hidden">
      <SwatchDivider />

      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-10 items-center py-20 md:py-28">
        <motion.div variants={container} initial="hidden" animate="show">
          <motion.p
            variants={line}
            className="font-mark text-2xl text-mustard mb-3 -rotate-1"
          >
            Toronto's fastest painting crew
          </motion.p>

          <h1 className="font-display text-6xl sm:text-7xl leading-[0.98] font-bold">
            <motion.span variants={line} className="block">
              Colour, done
            </motion.span>
            <motion.span variants={line} className="block relative">
              <span className="relative z-10">properly fast.</span>
              <motion.span
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: 0.7, delay: 0.9, ease: [0.65, 0, 0.35, 1] }}
                style={{ transformOrigin: "left", borderRadius: "255px 15px 225px 15px/15px 225px 15px 255px" }}
                className="absolute -z-0 -left-2 right-0 bottom-1 h-5 bg-wet/40 origin-left"
              />
            </motion.span>
          </h1>

          <motion.p variants={line} className="mt-6 text-canvas/70 text-lg max-w-md">
            Interior, exterior, and cabinet repaints — quoted in 48 hours, painted by our
            own uniformed crew, finished on the date we promised.
          </motion.p>

          <motion.div variants={line} className="mt-8 flex flex-wrap gap-4">
            <Link
              href="/contact-us"
              className="bg-mustard hover:bg-clay hover:text-canvas text-ink font-semibold px-6 py-3 rounded-sm transition-colors duration-200"
            >
              Book Your Estimate
            </Link>
            <Link
              href="/portfolio"
              className="border border-canvas/30 hover:border-mustard hover:text-mustard px-6 py-3 rounded-sm transition-colors duration-200"
            >
              See Recent Work
            </Link>
          </motion.div>

          <motion.div
            variants={line}
            className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs text-canvas/50 uppercase tracking-wide"
          >
            <span>Licensed &amp; Insured</span>
            <span className="w-1 h-1 bg-canvas/30 rounded-full" />
            <span>WSIB Covered</span>
            <span className="w-1 h-1 bg-canvas/30 rounded-full" />
            <span>Serving the GTA</span>
          </motion.div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.94, rotate: -2 }}
          animate={{ opacity: 1, scale: 1, rotate: 0 }}
          transition={{ duration: 0.8, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
          className="relative"
        >
          <div className="relative bg-wet-dark rounded-md p-8 aspect-[4/3] flex flex-col justify-between shadow-2xl shadow-black/30">
            <div className="flex justify-between text-[11px] text-canvas/50 uppercase tracking-widest">
              <span>Job Card</span>
              <span>2 Coats · Sealed</span>
            </div>

            <div className="text-center">
              <motion.p
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1.1, duration: 0.5 }}
                className="font-display text-8xl font-bold text-mustard leading-none"
              >
                48h
              </motion.p>
              <p className="text-xs uppercase tracking-[0.3em] text-canvas/60 mt-2">
                From Walkthrough to Written Quote
              </p>
            </div>

            <div className="flex gap-2">
              {["Benjamin Moore", "Sherwin-Williams", "Behr"].map((brand) => (
                <span
                  key={brand}
                  className="text-[10px] uppercase tracking-wide bg-canvas/10 text-canvas/60 px-2 py-1 rounded-sm"
                >
                  {brand}
                </span>
              ))}
            </div>
          </div>

          <motion.div
            initial={{ opacity: 0, x: 20, y: -10 }}
            animate={{ opacity: 1, x: 0, y: 0 }}
            transition={{ delay: 1.3, duration: 0.5 }}
            className="absolute -top-5 -right-5 bg-mustard text-ink rounded-full w-24 h-24 flex flex-col items-center justify-center rotate-6 shadow-lg"
          >
            <span className="font-display text-2xl font-bold leading-none">4.9</span>
            <span className="text-[10px] uppercase tracking-wide">★ rating</span>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
