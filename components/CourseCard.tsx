import { motion } from "framer-motion";

type CourseCardProps = {
    title: string;
    progress:number;
};




export default function CourseCard({title, progress}:CourseCardProps)  {
    return (
        <motion.article  initial={{ opacity: 0, y: 30 }}
  animate={{ opacity: 1, y: 0 }}

  whileHover={{ scale: 1.02 }}

  transition={{
    type: "spring",
    stiffness: 300,
    damping: 20
  }}
  
className="
  bg-gray-900
  border
  border-gray-700
  rounded-xl
  p-5
  shadow-lg
">
            <h3 className="font-bold text-lg">{title}</h3>

            <p className="mt-2 text-sm text-gray-400">progress: {progress}%

            </p>

            <div className="w-full bg-gray-700 rounded-full h-2 mt-3">

  <div
    className="bg-green-500 h-2 rounded-full"
    style={{ width: `${progress}%` }}
  />

</div>
        </motion.article>


    );
}


