import { motion } from "framer-motion"
import { FiCode, FiLayout, FiCloud, FiArrowRight } from "react-icons/fi"

export default function Services() {
  const services = [
    { 
      title: "Web Development", 
      desc: "Cutting-edge React, Next.js, and Node.js applications with serverless architecture and CI/CD pipelines.",
      color: "from-blue-600 to-cyan-500",
      icon: <FiCode className="w-8 h-8" />,
      features: ["SSR/SSG", "API Integration", "Performance Optimization"]
    },
    { 
      title: "UI/UX Design", 
      desc: "Beautiful, intuitive interfaces with user psychology principles and motion design for enhanced engagement.",
      color: "from-purple-600 to-pink-500",
      icon: <FiLayout className="w-8 h-8" />,
      features: ["Figma Prototypes", "Design Systems", "User Testing"]
    },
    { 
      title: "Cloud Solutions", 
      desc: "Scalable infrastructure on AWS, Firebase, and Docker with automated deployment and monitoring.",
      color: "from-orange-600 to-amber-500",
      icon: <FiCloud className="w-8 h-8" />,
      features: ["Serverless", "Microservices", "CI/CD Pipelines"]
    },
  ]

  return (
    <section id="services" className="py-24 bg-gradient-to-b from-gray-50 to-gray-100 overflow-hidden">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="inline-block px-3 py-1 text-sm font-semibold text-blue-600 bg-blue-100 rounded-full mb-4">
            What We Offer
          </span>
          <h2 className="text-4xl md:text-5xl font-bold mb-4 text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-pink-500">
            Premium Digital Services
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            We deliver exceptional results through innovative solutions tailored to your business needs.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
              whileHover={{ y: -10 }}
            >
              <div className={`h-full bg-gradient-to-br ${service.color} rounded-2xl overflow-hidden shadow-2xl transition-all duration-300 group hover:shadow-3xl`}>
                <div className="p-8 text-white">
                  <div className="w-16 h-16 mb-6 flex items-center justify-center rounded-2xl bg-white/20 backdrop-blur-sm">
                    {service.icon}
                  </div>
                  <h3 className="text-2xl font-bold mb-3">{service.title}</h3>
                  <p className="mb-6 opacity-90">{service.desc}</p>
                  
                  <ul className="mb-8 space-y-2">
                    {service.features.map((feature, i) => (
                      <li key={i} className="flex items-center">
                        <svg className="w-5 h-5 mr-2 text-white/80" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path>
                        </svg>
                        {feature}
                      </li>
                    ))}
                  </ul>

                  <button className="flex items-center font-medium group-hover:text-yellow-200 transition-colors">
                    Learn more
                    <FiArrowRight className="ml-2 transition-transform group-hover:translate-x-1" />
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ delay: 0.6 }}
          viewport={{ once: true }}
          className="mt-16 text-center"
        >
          <button className="px-8 py-4 bg-gradient-to-r from-indigo-600 to-pink-500 text-white rounded-full font-bold hover:shadow-xl transition-all duration-300 hover:scale-105 focus:outline-none focus:ring-4 focus:ring-indigo-400/30">
            View All Services
          </button>
        </motion.div>
      </div>
    </section>
  )
}