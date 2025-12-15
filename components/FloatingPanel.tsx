"use client";

import { motion } from "framer-motion";

export default function FloatingPanel({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      className="relative z-10 backdrop-blur-xl bg-white/5 border border-white/10 rounded-3xl p-10 shadow-2xl"
    >
      {children}
    </motion.div>
  );
}
