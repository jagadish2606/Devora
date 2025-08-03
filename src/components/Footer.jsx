import { motion } from "framer-motion"
import { 
  FiTwitter, 
  FiLinkedin, 
  FiGithub, 
  FiMail, 
  FiArrowUp,
  FiPhone,
  FiMapPin,
  FiSend 
} from "react-icons/fi"

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    })
  }

  return (
    <footer className="relative bg-gradient-to-br from-gray-900 to-gray-800 text-white pt-16 pb-12 overflow-hidden">
      {/* Floating particles background */}
      <div className="absolute inset-0 opacity-10">
        {[...Array(20)].map((_, i) => (
          <div 
            key={i}
            className="absolute rounded-full bg-white"
            style={{
              width: `${Math.random() * 6 + 2}px`,
              height: `${Math.random() * 6 + 2}px`,
              top: `${Math.random() * 100}%`,
              left: `${Math.random() * 100}%`,
              animation: `float ${Math.random() * 10 + 10}s linear infinite`,
              animationDelay: `${Math.random() * 5}s`
            }}
          />
        ))}
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10 mb-12">
          {/* Company Info */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
          >
            <div className="flex items-center justify-center md:justify-start mb-4">
              <span className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-purple-400 to-pink-500">
                Devora ⚡
              </span>
            </div>
            <p className="text-gray-400 text-center md:text-left">
              Building the future with innovative digital solutions and cutting-edge technology.
            </p>
          </motion.div>

          {/* Quick Links */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            viewport={{ once: true }}
          >
            <h3 className="text-lg font-semibold mb-4 text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-400">
              Quick Links
            </h3>
            <ul className="space-y-2">
              {['Home', 'Services', 'About', 'Portfolio', 'Contact'].map((item) => (
                <li key={item}>
                  <a 
                    href={`#${item.toLowerCase()}`} 
                    className="text-gray-400 hover:text-white transition-colors flex items-center"
                  >
                    <span className="w-2 h-2 bg-pink-500 rounded-full mr-2"></span>
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            viewport={{ once: true }}
          >
            <h3 className="text-lg font-semibold mb-4 text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-400">
              Contact Us
            </h3>
            <ul className="space-y-3">
              <li className="flex items-start">
                <FiMail className="text-blue-400 mt-1 mr-3" />
                <span className="text-gray-400">contact@devora.tech</span>
              </li>
              <li className="flex items-start">
                <FiPhone className="text-green-400 mt-1 mr-3" />
                <span className="text-gray-400">+91 98765 43210</span>
              </li>
              <li className="flex items-start">
                <FiMapPin className="text-yellow-400 mt-1 mr-3" />
                <span className="text-gray-400">Bangalore, India</span>
              </li>
            </ul>
          </motion.div>

          {/* Newsletter */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            viewport={{ once: true }}
          >
            <h3 className="text-lg font-semibold mb-4 text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-400">
              Newsletter
            </h3>
            <p className="text-gray-400 mb-4">
              Subscribe to our newsletter for the latest updates.
            </p>
            <form className="flex">
              <input
                type="email"
                placeholder="Your email"
                className="flex-grow px-4 py-2 rounded-l-lg focus:outline-none text-gray-900"
                required
              />
              <button 
                type="submit"
                className="bg-gradient-to-r from-purple-500 to-pink-500 px-4 py-2 rounded-r-lg hover:opacity-90 transition-opacity"
              >
                <FiSend />
              </button>
            </form>
          </motion.div>
        </div>

        {/* Social Links */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.4 }}
          viewport={{ once: true }}
          className="flex justify-center space-x-6 mb-8"
        >
          {[
            { icon: <FiTwitter />, name: 'Twitter', color: 'bg-blue-400 hover:bg-blue-500' },
            { icon: <FiLinkedin />, name: 'LinkedIn', color: 'bg-blue-600 hover:bg-blue-700' },
            { icon: <FiGithub />, name: 'GitHub', color: 'bg-gray-700 hover:bg-gray-600' }
          ].map((social) => (
            <a
              key={social.name}
              href="#"
              className={`w-10 h-10 rounded-full ${social.color} text-white flex items-center justify-center transition-colors`}
              aria-label={social.name}
            >
              {social.icon}
            </a>
          ))}
        </motion.div>

        {/* Copyright */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.5 }}
          viewport={{ once: true }}
          className="text-center border-t border-gray-800 pt-8"
        >
          <p className="text-gray-400">
            © {new Date().getFullYear()} Devora Technologies. All rights reserved.
          </p>
        </motion.div>

        {/* Back to top button */}
        <motion.button
          onClick={scrollToTop}
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          className="fixed bottom-6 right-6 w-12 h-12 bg-gradient-to-r from-purple-600 to-pink-500 rounded-full shadow-lg flex items-center justify-center text-white z-50"
          aria-label="Back to top"
        >
          <FiArrowUp />
        </motion.button>
      </div>

      {/* Global CSS for animations */}
      <style jsx>{`
        @keyframes float {
          0% { transform: translateY(0) translateX(0); }
          50% { transform: translateY(-20px) translateX(10px); }
          100% { transform: translateY(0) translateX(0); }
        }
      `}</style>
    </footer>
  )
}