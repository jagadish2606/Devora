import { motion } from "framer-motion"
import { FiExternalLink, FiGithub } from "react-icons/fi"

const projects = [
  {
    title: "E-Commerce Platform",
    description: "Full-stack e-commerce solution with React, Node.js, and Stripe integration",
    tags: ["React", "Node.js", "MongoDB"],
    image: "/project1.jpg",
    links: {
      live: "#",
      code: "#"
    }
  },
  {
    title: "AI Dashboard",
    description: "Real-time analytics dashboard with machine learning predictions",
    tags: ["TensorFlow.js", "D3.js", "Firebase"],
    image: "/project2.jpg",
    links: {
      live: "#",
      code: "#"
    }
  }
]

export default function Portfolio() {
  return (
    <section id="portfolio" className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <motion.h2 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
          className="text-4xl font-bold text-center mb-12 text-transparent bg-clip-text bg-gradient-to-r from-green-500 to-blue-600"
        >
          Our Portfolio
        </motion.h2>
        
        <div className="grid md:grid-cols-2 gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
              whileHover={{ y: -5 }}
              className="bg-gradient-to-br from-gray-50 to-gray-100 rounded-xl overflow-hidden shadow-lg hover:shadow-xl transition-shadow"
            >
              <div className="h-48 bg-gradient-to-r from-purple-400 to-blue-500 relative overflow-hidden">
                {/* Replace with actual image */}
                <div className="absolute inset-0 flex items-center justify-center text-white font-bold">
                  Project Preview
                </div>
              </div>
              <div className="p-6">
                <h3 className="text-2xl font-bold mb-2 text-gray-800">{project.title}</h3>
                <p className="text-gray-600 mb-4">{project.description}</p>
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.tags.map((tag, i) => (
                    <span key={i} className="px-3 py-1 bg-gray-200 text-gray-700 rounded-full text-sm">
                      {tag}
                    </span>
                  ))}
                </div>
                <div className="flex gap-4">
                  <a href={project.links.live} className="flex items-center text-blue-500 hover:text-blue-700">
                    <FiExternalLink className="mr-1" /> Live Demo
                  </a>
                  <a href={project.links.code} className="flex items-center text-gray-700 hover:text-black">
                    <FiGithub className="mr-1" /> View Code
                  </a>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}