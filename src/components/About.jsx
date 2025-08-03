import { motion } from "framer-motion"
import { FiTarget, FiLayers, FiUsers, FiCode } from "react-icons/fi"

export default function About() {
  return (
    <section id="about" className="py-20 bg-gradient-to-br from-gray-50 to-indigo-50">
      <div className="container mx-auto px-4">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="max-w-4xl mx-auto text-center"
        >
          <h2 className="text-5xl font-bold mb-6 text-transparent bg-clip-text bg-gradient-to-r from-purple-600 to-pink-500">
            About Devora Technologies
          </h2>
          
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ delay: 0.3, duration: 0.6 }}
            viewport={{ once: true }}
            className="text-xl mb-10 text-gray-700 leading-relaxed"
          >
            Founded by <span className="font-bold text-purple-600">Jagadish</span> and <span className="font-bold text-blue-600">Gokul</span>, we're on a mission to transform digital landscapes with <span className="font-semibold text-transparent bg-clip-text bg-gradient-to-r from-pink-500 to-orange-400">bold innovation</span> and <span className="font-semibold text-transparent bg-clip-text bg-gradient-to-r from-blue-500 to-teal-400">cutting-edge technology</span>.
          </motion.p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8 max-w-6xl mx-auto">
          {/* Mission Card */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
            className="bg-white p-8 rounded-2xl shadow-xl hover:shadow-2xl transition-shadow border-l-4 border-purple-500"
          >
            <div className="flex items-start mb-4">
              <div className="p-3 rounded-full bg-purple-100 text-purple-600 mr-4">
                <FiTarget className="text-2xl" />
              </div>
              <h3 className="text-2xl font-bold text-gray-800">Our Mission</h3>
            </div>
            <p className="text-gray-600 pl-16">
              To revolutionize digital experiences through innovative solutions that blend <span className="text-purple-500">technical excellence</span> with <span className="text-pink-500">creative design</span>, helping businesses thrive in the digital age.
            </p>
          </motion.div>

          {/* Approach Card */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            viewport={{ once: true }}
            className="bg-white p-8 rounded-2xl shadow-xl hover:shadow-2xl transition-shadow border-l-4 border-pink-500"
          >
            <div className="flex items-start mb-4">
              <div className="p-3 rounded-full bg-pink-100 text-pink-600 mr-4">
                <FiLayers className="text-2xl" />
              </div>
              <h3 className="text-2xl font-bold text-gray-800">Our Approach</h3>
            </div>
            <p className="text-gray-600 pl-16">
              We combine <span className="text-blue-500">modern technologies</span> with <span className="text-amber-500">user-centric design</span>, following agile methodologies to deliver scalable, performant solutions tailored to your needs.
            </p>
          </motion.div>

          {/* Values Card */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.6 }}
            viewport={{ once: true }}
            className="md:col-span-2 bg-gradient-to-r from-purple-600 to-blue-600 p-8 rounded-2xl shadow-2xl text-white"
          >
            <div className="flex flex-col md:flex-row items-center">
              <div className="mb-6 md:mb-0 md:mr-8">
                <h3 className="text-3xl font-bold mb-4">Core Values</h3>
                <p className="text-purple-100">
                  The foundation of everything we build
                </p>
              </div>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 w-full">
                {[
                  { icon: <FiUsers className="text-3xl" />, title: "Collaboration", color: "text-pink-300" },
                  { icon: <FiCode className="text-3xl" />, title: "Innovation", color: "text-blue-300" },
                  { icon: "⚡", title: "Excellence", color: "text-yellow-300" },
                  { icon: "❤️", title: "Passion", color: "text-red-300" }
                ].map((item, index) => (
                  <div key={index} className="bg-white/10 p-4 rounded-xl backdrop-blur-sm text-center">
                    <div className={`text-4xl mb-2 ${item.color}`}>{item.icon}</div>
                    <h4 className="font-semibold">{item.title}</h4>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}