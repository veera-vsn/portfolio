"use client";
import React from "react";
import { motion } from "framer-motion";
import { Mail, MapPin } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "@/components/ui/brand-icons";

export const Contact = () => (
  <footer id="contact" className="relative bg-black text-white pt-16 pb-8 px-4 sm:px-6 border-t-4 border-black scroll-mt-20">
    <div className="max-w-5xl mx-auto text-center relative z-10">
      <motion.h2
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="text-3xl sm:text-4xl font-bold mb-4"
      >
        Let&apos;s Build Something<span className="text-rose-500">.</span>
      </motion.h2>

      <motion.p
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ delay: 0.1 }}
        className="inline-flex items-center gap-2 font-bold text-sm text-gray-300 mb-8"
      >
        <MapPin size={16} className="text-rose-500" />
        Dublin, Ireland — open to roles across Ireland (on-site, hybrid or remote)
      </motion.p>

      <div className="flex flex-wrap justify-center gap-3 sm:gap-4 mb-12">
        {[
          {
            href: "mailto:nargananani2000@gmail.com",
            label: "nargananani2000@gmail.com",
            icon: Mail,
            accent: "bg-rose-500",
            external: false,
          },
          {
            href: "https://github.com/veera-vsn",
            label: "github.com/veera-vsn",
            icon: GithubIcon,
            accent: "bg-purple-600",
            external: true,
          },
          {
            href: "https://www.linkedin.com/in/veera-vsn/",
            label: "linkedin.com/in/veera-vsn",
            icon: LinkedinIcon,
            accent: "bg-blue-600",
            external: true,
          },
        ].map((link) => (
          <motion.a
            key={link.href}
            href={link.href}
            target={link.external ? "_blank" : undefined}
            rel={link.external ? "noopener noreferrer" : undefined}
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.95 }}
            className={`inline-flex items-center gap-2 px-4 sm:px-5 py-2.5 rounded-lg font-bold text-xs sm:text-sm text-white
              border-2 border-white shadow-[4px_4px_0px_0px_rgba(255,255,255,0.9)]
              hover:shadow-[6px_6px_0px_0px_rgba(255,255,255,0.9)]
              active:shadow-[2px_2px_0px_0px_rgba(255,255,255,0.9)]
              transition-all duration-200 ${link.accent}`}
          >
            <link.icon size={16} /> {link.label}
          </motion.a>
        ))}
      </div>

      <p className="text-sm font-bold text-gray-400">
        © 2026 Veera Venkata Satyanarayana · Built by hand — no template.
      </p>
    </div>
  </footer>
);
