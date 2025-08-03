import { motion } from "framer-motion"
import { FaReact, FaNodeJs, FaAws, FaFigma } from "react-icons/fa"
import { SiTailwindcss, SiFirebase, SiTypescript } from "react-icons/si"

const techItems = [
  { icon: <FaReact className="w-full h-full" />, color: "text-cyan-400", name: "React" },
  { icon: <FaNodeJs className="w-full h-full" />, color: "text-green-500", name: "Node.js" },
  { icon: <SiTailwindcss className="w-full h-full" />, color: "text-sky-400", name: "Tailwind" },
  { icon: <FaAws className="w-full h-full" />, color: "text-amber-500", name: "AWS" },
  { icon: <SiFirebase className="w-full h-full" />, color: "text-orange-400", name: "Firebase" },
  { icon: <SiTypescript className="w-full h-full" />, color: "text-blue-500", name: "TypeScript" },
  { icon: <FaFigma className="w-full h-full" />, color: "text-purple-500", name: "Figma" },
]

export default function TechGrid() {
  return (
    <section className="py-16 bg-gradient-to-r from-indigo-100 to-purple-100">
      <div className="container mx-auto px-4">
        <motion.h2 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
          className="text-4xl font-bold text-center mb-12 text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-pink-500"
        >
          Our Tech Stack
        </motion.h2>
        
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-7 gap-8">
          {techItems.map((tech, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ 
                duration: 0.5,
                delay: index * 0.1
              }}
              viewport={{ once: true }}
              whileHover={{ scale: 1.1 }}
              className="flex flex-col items-center"
            >
              <div className={`w-16 h-16 ${tech.color} mb-2`}>
                {tech.icon}
              </div>
              <span className="text-gray-700 font-medium">{tech.name}</span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}