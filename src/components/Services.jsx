"use client";

import { motion } from "framer-motion";
import Reveal from "./Reveal";

const serviceGroups = [
  {
    key: "residential",
    label: "For homeowners",
    title: "Residential Services",
    body: "From a single room to a full exterior repaint, finished clean and on schedule.",
    accent: "text-clay",
    items: [
      "Interior Painting",
      "Exterior Painting",
      "Condo & Rental Turnover",
      "Cabinet Refinishing",
      "Deck & Fence Staining",
      "Drywall Repair & Patching",
    ],
  },
  {
    key: "commercial",
    label: "For businesses",
    title: "Commercial Services",
    body: "After-hours and weekend scheduling so your business stays open while we work.",
    accent: "text-wet",
    items: [
      "Office Painting",
      "Retail & Storefront Painting",
      "Warehouse & Industrial Painting",
      "Multi-Unit & Property Management",
    ],
  },
];

export default function Services() {
  return (
    <section id="services" className="max-w-7xl mx-auto px-6 py-24">
      <div className="flex items-end justify-between flex-wrap gap-4 mb-12">
        <Reveal>
          <p className="font-mark text-2xl text-clay mb-2 -rotate-1">What we paint</p>
          <h2 className="font-display text-4xl font-bold">Services</h2>
        </Reveal>
        <Reveal delay={0.1}>
          <a href="#contact" className="brush-underline text-sm uppercase tracking-wide text-wet font-semibold">
            Request a scope review &rarr;
          </a>
        </Reveal>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        {serviceGroups.map((group, gi) => (
          <Reveal key={group.key} delay={gi * 0.1}>
            <motion.div
              whileHover={{ y: -6 }}
              transition={{ duration: 0.25, ease: "easeOut" }}
              className="bg-canvas-2 hover:bg-white h-full p-8 sm:p-10 rounded-md border border-ink/5 shadow-sm hover:shadow-lg transition-colors duration-200"
            >
              <p className={`font-display text-sm uppercase tracking-wide mb-2 ${group.accent}`}>
                {group.label}
              </p>
              <h3 className="font-display text-3xl font-bold mb-3">{group.title}</h3>
              <p className="text-ink/60 text-sm mb-6">{group.body}</p>

              <ul className="space-y-3">
                {group.items.map((item, i) => (
                  <li key={item} className="flex items-baseline gap-3 border-t border-ink/10 pt-3 first:border-t-0 first:pt-0">
                    <span className={`font-display text-sm ${group.accent}`}>
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <span className="font-semibold">{item}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
