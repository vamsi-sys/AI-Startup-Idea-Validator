"use client";

import { motion } from "framer-motion";

export default function AnimatedButton({
  label,
}: {
  label: string;
}) {
  return (
    <motion.button
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      className="w-full py-4 rounded-xl text-lg font-semibold
      bg-gradient-to-r from-purple-600 to-pink-600
      hover:shadow-[0_0_30px_rgba(236,72,153,0.6)] transition"
    >
      {label}
    </motion.button>
  );
}
