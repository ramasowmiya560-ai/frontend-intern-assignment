"use client";

import {
  BookOpen,
  Rocket,
  Code,
  Palette
} from "lucide-react";

import { motion } from "framer-motion";


type CourseCardProps = {
  title: string;
  progress: number;
  iconName: string;
  delay: number;
};




export default function CourseCard({
  title,
  progress,
  iconName,
  delay
}: CourseCardProps){

let Icon = BookOpen;

if (iconName === "Rocket") {
  Icon = Rocket;
}

if (iconName === "Code") {
  Icon = Code;
}

if (iconName === "Palette") {
  Icon = Palette;
} 
    return (
        <motion.article
  initial={{ opacity: 0, y: 40 }}
  animate={{ opacity: 1, y: 0 }}
  whileHover={{
    scale: 1.03,
    y: -4
  }}
  transition={{
    delay,
    type: "spring",
    stiffness: 120,
    damping: 18,
    mass: 0.8
  }}
  className="
bg-gray-900
border
border-gray-700
rounded-xl
p-5
shadow-lg
hover:border-blue-500
transition-all
">


            <div className="mb-3">
  <Icon size={28} />
</div>

            
            <h3 className="font-bold text-lg">{title}</h3>

            <p className="mt-2 text-sm text-gray-400">progress: {progress}%

            </p>

            <div className="w-full bg-gray-700 rounded-full h-2 mt-3">

  <motion.div
  initial={{ width: 0 }}
  animate={{ width: `${progress}%` }}
  transition={{
    duration: 1.5,
    ease: "easeInOut",
  }}
  className="bg-green-500 h-2 rounded-full"
/>

</div>
        </motion.article>


    );
}


