"use client";

import { motion } from "framer-motion";

export default function MetricCard({
  title,
  value,
}: {
  title: string;
  value: string;
}) {
  return (
    <motion.div
      whileHover={{ scale: 1.05 }}
      className="bg-white/5 p-6 rounded-2xl border border-white/10"
    >
      <p className="text-neutral-400">{title}</p>
      <p className="text-3xl font-bold mt-2">{value}</p>
    </motion.div>
  );
}
