"use client";
import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Mail, FileDown, Plus } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "@/components/ui/brand-icons";
import { cn } from "@/lib/utils";

const LINKS = [
  {
    href: "https://github.com/veera-vsn",
    label: "GitHub",
    icon: GithubIcon,
    accent: "bg-black",
    external: true,
  },
  {
    href: "https://www.linkedin.com/in/veera-vsn/",
    label: "LinkedIn",
    icon: LinkedinIcon,
    accent: "bg-blue-600",
    external: true,
  },
  {
    href: "mailto:nargananani2000@gmail.com",
    label: "Email",
    icon: Mail,
    accent: "bg-rose-500",
    external: false,
  },
  {
    href: "/cv.pdf",
    label: "Download CV",
    icon: FileDown,
    accent: "bg-purple-600",
    external: true,
  },
];

export const QuickLinksFab = () => {
  const [open, setOpen] = useState(false);

  return (
    <div className="fixed bottom-5 right-5 sm:bottom-6 sm:right-6 z-50 flex flex-col items-end gap-3">
      <AnimatePresence>
        {open &&
          LINKS.map((link, i) => (
            <motion.a
              key={link.href}
              href={link.href}
              target={link.external ? "_blank" : undefined}
              rel={link.external ? "noopener noreferrer" : undefined}
              initial={{ opacity: 0, y: 16, scale: 0.5 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 16, scale: 0.5 }}
              transition={{
                delay: (LINKS.length - 1 - i) * 0.05,
                type: "spring",
                stiffness: 400,
                damping: 22,
              }}
              whileHover={{ scale: 1.1, x: -4 }}
              whileTap={{ scale: 0.9 }}
              className="group flex items-center gap-2"
              aria-label={link.label}
            >
              <span
                className="px-2.5 py-1 bg-white text-black font-bold text-xs rounded-md border-2 border-black
                  shadow-[2px_2px_0px_0px_rgba(0,0,0,0.9)] opacity-0 group-hover:opacity-100 transition-opacity hidden sm:block"
              >
                {link.label}
              </span>
              <span
                className={cn(
                  `w-11 h-11 rounded-lg flex items-center justify-center text-white
                  border-2 border-black shadow-[3px_3px_0px_0px_rgba(0,0,0,0.9)]
                  hover:shadow-[4px_4px_0px_0px_rgba(0,0,0,0.9)] transition-shadow`,
                  link.accent
                )}
              >
                <link.icon size={18} />
              </span>
            </motion.a>
          ))}
      </AnimatePresence>

      <motion.button
        onClick={() => setOpen(!open)}
        whileHover={{ scale: 1.08 }}
        whileTap={{ scale: 0.9 }}
        aria-label={open ? "Close quick links" : "Open quick links"}
        aria-expanded={open}
        className="w-13 h-13 sm:w-14 sm:h-14 bg-black text-white rounded-xl flex items-center justify-center
          border-2 border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,0.9)]
          hover:shadow-[6px_6px_0px_0px_rgba(0,0,0,0.9)]
          active:shadow-[2px_2px_0px_0px_rgba(0,0,0,0.9)] transition-shadow"
      >
        <motion.span animate={{ rotate: open ? 45 : 0 }} transition={{ type: "spring", stiffness: 300 }}>
          <Plus size={26} />
        </motion.span>
      </motion.button>
    </div>
  );
};
