"use client";

import { motion } from "framer-motion";

export default function ActivityTile() {
  return (
    <motion.article
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="border p-6 rounded-lg bg-gray-900"
    >
      <h3 className="font-bold text-lg">
        Weekly Activity
      </h3>

      <div className="flex gap-2 mt-4 items-end">

        {[10, 16, 8, 20, 12].map((height, index) => (

          <motion.div
            key={index}
            initial={{ height: 0 }}
            animate={{ height: `${height * 4}px` }}
            transition={{
              delay: index * 0.1,
              duration: 0.6
            }}
            className="
              w-4
              bg-green-500
              rounded
            "
          />

        ))}

      </div>

    </motion.article>
  );
}