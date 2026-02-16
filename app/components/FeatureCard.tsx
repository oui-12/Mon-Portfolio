"use client";

import { motion } from "framer-motion";

interface Props {
  title: string;
  desc: string;
  delay: number;
}

export default function FeatureCard({ title, desc, delay }: Props) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay, duration: 0.6 }}
      whileHover={{ scale: 1.08 }}
      className="bg-white text-zinc-900 w-72 rounded-2xl shadow-2xl p-6"
    >
      <h3 className="text-2xl font-bold mb-3">{title}</h3>
      <p className="text-zinc-600">{desc}</p>
    </motion.div>
  );
}
