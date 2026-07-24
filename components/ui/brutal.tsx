"use client";
import React from "react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

export const BrutalCard = ({
  children,
  className,
  delay = 0,
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
}) => (
  <motion.div
    initial={{ opacity: 0, y: 24 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, margin: "-60px" }}
    transition={{ delay }}
    className={cn(
      `relative bg-white rounded-xl p-5 sm:p-6 border-4 border-black
      shadow-[6px_6px_0px_0px_rgba(0,0,0,0.9)]
      hover:shadow-[8px_8px_0px_0px_rgba(0,0,0,0.9)]
      transition-all duration-200`,
      className
    )}
  >
    {children}
  </motion.div>
);

export const BrutalChip = ({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) => (
  <span
    className={cn(
      `inline-block px-2.5 py-1 bg-gray-50 text-black font-bold text-xs sm:text-sm
      rounded-md border-2 border-black shadow-[2px_2px_0px_0px_rgba(0,0,0,0.9)]`,
      className
    )}
  >
    {children}
  </span>
);

export const BrutalButton = ({
  href,
  children,
  className,
  external = true,
}: {
  href: string;
  children: React.ReactNode;
  className?: string;
  external?: boolean;
}) => (
  <motion.a
    href={href}
    target={external ? "_blank" : undefined}
    rel={external ? "noopener noreferrer" : undefined}
    whileHover={{ scale: 1.03 }}
    whileTap={{ scale: 0.95 }}
    className={cn(
      `inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-lg text-white font-bold text-sm sm:text-base
      border-2 border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,0.9)]
      hover:shadow-[6px_6px_0px_0px_rgba(0,0,0,0.9)]
      active:shadow-[2px_2px_0px_0px_rgba(0,0,0,0.9)]
      transition-all duration-200 bg-black`,
      className
    )}
  >
    {children}
  </motion.a>
);
