import { motion } from "framer-motion";
import { FiArrowRight, FiAward, FiTrendingUp } from "react-icons/fi";

export default function Hero() {
  // Animation variants
  const container = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.3
      }
    }
  };

  const item = {
    hidden: { y: 30, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        duration: 0.7,
        ease: [0.16, 1, 0.3, 1]
      }
    }
  };

  const button = {
    hover: {
      scale: 1.03,
      boxShadow: "0 10px 30px -10px rgba(0, 0, 0, 0.3)",
      transition: { duration: 0.3 }
    },
    tap: { scale: 0.98 }
  };

  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-50 to-gray-100 overflow-hidden">
      {/* === Modern Background Elements === */}
      <div className="absolute inset-0">
        {/* Floating geometric shapes */}
        <motion.div
          className="absolute w-[600px] h-[600px] rounded-full bg-indigo-50 blur-[100px]"
          initial={{ x: "-20%", y: "-30%" }}
          animate={{ x: ["-20%", "-15%", "-20%"], y: ["-30%", "-25%", "-30%"] }}
          transition={{
            duration: 15,
            repeat: Infinity,
            repeatType: "reverse",
            ease: "easeInOut"
          }}
        />
        
        {/* Dynamic grid lines */}
        <motion.div
          className="absolute inset-0 opacity-10"
          style={{
            backgroundImage: 'linear-gradient(to right, #000000 1px, transparent 1px), linear-gradient(to bottom, #000000 1px, transparent 1px)',
            backgroundSize: '40px 40px'
          }}
          animate={{
            backgroundPosition: ['0% 0%', '100% 100%']
          }}
          transition={{
            duration: 20,
            repeat: Infinity,
            repeatType: "reverse",
            ease: "linear"
          }}
        />
      </div>

      {/* === Hero Content === */}
      <div className="container mx-auto px-6 relative z-10">
        <motion.div
          className="max-w-5xl mx-auto text-center"
          variants={container}
          initial="hidden"
          animate="visible"
        >
          {/* Pre-heading with badge */}
          <motion.div 
            variants={item}
            className="inline-flex items-center gap-2 px-4 py-2 bg-white rounded-full shadow-sm mb-6"
          >
            <FiTrendingUp className="text-indigo-600" />
            <span className="text-sm font-medium text-indigo-600">
              Trusted by Fortune 500 Companies
            </span>
          </motion.div>

          {/* Main headline */}
          <motion.h1
            variants={item}
            className="text-5xl sm:text-6xl md:text-7xl font-bold text-gray-900 leading-tight mb-8"
          >
            <span className="block">Redefining Digital</span>
            <span className="block">
              <span className="bg-gradient-to-r from-indigo-600 to-pink-500 bg-clip-text text-transparent">
                Excellence
              </span> Through Innovation
            </span>
          </motion.h1>

          {/* Subheading */}
          <motion.p
            variants={item}
            className="text-xl text-gray-600 mb-12 max-w-3xl mx-auto leading-relaxed"
          >
            We architect <span className="font-semibold text-gray-800">cutting-edge digital experiences</span> that 
            <span className="font-semibold text-gray-800"> accelerate growth</span>, 
            <span className="font-semibold text-gray-800"> elevate brands</span>, and 
            <span className="font-semibold text-gray-800"> disrupt markets</span>.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            variants={item}
            className="flex flex-col sm:flex-row justify-center gap-6"
          >
            {/* Primary Button */}
            <motion.button
              variants={button}
              whileHover="hover"
              whileTap="tap"
              className="px-10 py-4 bg-gradient-to-r from-indigo-600 to-pink-500 hover:from-indigo-700 hover:to-pink-600 text-white rounded-xl font-bold flex items-center justify-center gap-3 transition-all shadow-lg"
            >
              Start Your Digital Evolution
              <FiArrowRight className="text-xl transition-transform group-hover:translate-x-1" />
            </motion.button>

            {/* Secondary Button */}
            <motion.button
              variants={button}
              whileHover="hover"
              whileTap="tap"
              className="px-10 py-4 bg-white border-2 border-gray-200 hover:border-gray-300 text-gray-800 rounded-xl font-bold flex items-center justify-center gap-3 transition-all"
            >
              <FiAward className="text-indigo-600" />
              View Our Portfolio
            </motion.button>
          </motion.div>
        </motion.div>
      </div>

      {/* === Floating Tech Badges === */}
      <motion.div
        className="absolute bottom-20 left-1/2 transform -translate-x-1/2"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.2 }}
      >
        <div className="flex flex-wrap justify-center gap-6 max-w-4xl mx-auto px-6">
          {[
            { label: "AI-Powered Solutions", icon: "🤖" },
            { label: "Web3 Integration", icon: "⛓️" },
            { label: "Cloud Native", icon: "☁️" },
            { label: "UX-Centric Design", icon: "🎨" }
          ].map((tech, index) => (
            <div key={index} className="flex items-center gap-2 bg-white/80 backdrop-blur-sm px-4 py-2 rounded-full shadow-sm border border-gray-200">
              <span className="text-xl">{tech.icon}</span>
              <span className="text-sm font-medium text-gray-700">{tech.label}</span>
            </div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}