"use client";

import { useState } from "react";
import { motion } from "framer-motion";

export default function SideBar() {
  const [active, setActive] = useState("Courses");

  const items = [
    "Courses",
    "Activity",
    "Settings"
  ];

  return (
    <aside className="border p-6 bg-gray-900 rounded-xl h-full">

      <h2 className="text-xl font-bold mb-6">
        Dashboard
      </h2>

      <ul className="space-y-2">

        {items.map((item) => (

          <li
            key={item}
            onClick={() => setActive(item)}
            className="
              relative
              cursor-pointer
              px-3
              py-2
              rounded-lg
            "
          >

            {active === item && (

              <motion.div
                layoutId="sidebar-highlight"
                className="
                  absolute
                  inset-0
                  bg-blue-600
                  rounded-lg
                "
                transition={{
                  type: "spring",
                  stiffness: 200,
                  damping: 20,
                }}
              />

            )}

            <span className="relative z-10">
              {item}
            </span>

          </li>

        ))}

      </ul>

    </aside>
  );
}