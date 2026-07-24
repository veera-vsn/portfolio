"use client";
import React from "react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

export const SectionHeader = ({
  title,
  accent = "from-black via-gray-600 to-black",
}: {
  title: string;
  accent?: string;
}) => (
  <div className="text-center mb-10 sm:mb-14 relative z-10">
    <motion.div
      initial={{ opacity: 0, y: -20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      className="inline-block"
    >
      <h2
        className="text-2xl sm:text-3xl lg:text-4xl font-bold text-black
          bg-gradient-to-r from-white to-gray-100 px-6 sm:px-8 py-3 sm:py-4 rounded-xl border-4 border-black
          shadow-[8px_8px_0px_0px_rgba(0,0,0,0.9)]
          transform transition-transform hover:translate-x-1 hover:translate-y-1 mb-3"
      >
        {title}
      </h2>
      <motion.div
        className={cn("h-2 bg-gradient-to-r rounded-full", accent)}
        initial={{ scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={{ once: true }}
        transition={{ delay: 0.4 }}
      />
    </motion.div>
  </div>
);
