"use client";

import { motion } from "framer-motion";

export default function HeroTile() {
  return (
    <motion.article
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{
        duration: 0.8
      }}
      className="
        bg-gradient-to-r
        from-purple-900
        via-blue-900
        to-indigo-900
        rounded-xl
        p-8
        shadow-xl
      "
    >
      <h2 className="text-3xl font-bold">
        Welcome Back RamaSowmiya
      </h2>

      <p className="mt-3 text-orange-400">
        🔥 12 Day Learning Streak
      </p>
    </motion.article>
  );
}