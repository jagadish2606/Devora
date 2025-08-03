import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import { FiMenu, FiX, FiChevronDown } from "react-icons/fi";

export default function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [hoveredItem, setHoveredItem] = useState(null);

  const navItems = [
    { name: "Home", href: "#home" },
    { 
      name: "Our Services", 
      href: "#services",
      subItems: [
        { name: "Web Development", href: "#web-dev" },
        { name: "Mobile Apps", href: "#mobile" },
        { name: "UI/UX Design", href: "#design" },
        { name: "Cloud Solutions", href: "#cloud" }
      ]
    },
    { name: "About Us", href: "#about" },
    { name: "Get in Touch", href: "#contact" },
  ];

  return (
    <motion.nav
      initial={{ opacity: 0, y: -30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className="bg-gradient-to-r from-purple-900 via-indigo-900 to-pink-800 text-white shadow-2xl sticky top-0 z-50"
    >
      <div className="container mx-auto px-6 py-5">
        <div className="flex justify-between items-center">
          {/* Logo with enhanced animation */}
          <motion.a
            href="#home"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="text-4xl font-extrabold tracking-tighter"
          >
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-yellow-300 via-pink-400 to-blue-400 animate-gradient-x">
              Devora 
            </span>
            <motion.span
              animate={{ rotate: [0, 15, -15, 0] }}
              transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
              className="inline-block ml-2"
            >
              ⚡
            </motion.span>
          </motion.a>

          {/* Desktop Navigation with mega menu */}
          <ul className="hidden lg:flex space-x-10 relative">
            {navItems.map((item, index) => (
              <motion.li
                key={item.name}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 * index }}
                className="relative"
                onHoverStart={() => setHoveredItem(item.name)}
                onHoverEnd={() => setHoveredItem(null)}
              >
                <a
                  href={item.href}
                  className="font-bold text-lg text-white hover:text-yellow-300 transition-colors duration-300 flex items-center"
                >
                  {item.name}
                  {item.subItems && (
                    <FiChevronDown className={`ml-1 transition-transform ${hoveredItem === item.name ? 'rotate-180' : ''}`} />
                  )}
                </a>

                {/* Mega dropdown */}
                {item.subItems && (
                  <AnimatePresence>
                    {hoveredItem === item.name && (
                      <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 20 }}
                        transition={{ duration: 0.3 }}
                        className="absolute left-0 top-full mt-2 w-64 bg-white dark:bg-gray-900 shadow-xl rounded-lg p-4 z-50"
                      >
                        {item.subItems.map((subItem) => (
                          <a
                            key={subItem.name}
                            href={subItem.href}
                            className="block px-4 py-3 text-gray-800 dark:text-white hover:bg-purple-100 dark:hover:bg-purple-900 rounded-md transition-colors font-medium"
                          >
                            {subItem.name}
                          </a>
                        ))}
                      </motion.div>
                    )}
                  </AnimatePresence>
                )}
              </motion.li>
            ))}

            {/* CTA Button */}
            <motion.li
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 * navItems.length }}
            >
              <motion.a
                href="#contact"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-6 py-3 bg-gradient-to-r from-yellow-400 to-pink-500 text-white font-bold rounded-full shadow-lg hover:shadow-xl transition-all"
              >
                Free Consultation
              </motion.a>
            </motion.li>
          </ul>

          {/* Mobile Menu Button with enhanced animation */}
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            className="lg:hidden p-3 rounded-md focus:outline-none bg-white/10 backdrop-blur-sm"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? (
              <FiX size={28} className="text-yellow-300" />
            ) : (
              <FiMenu size={28} />
            )}
          </motion.button>
        </div>

        {/* Mobile Navigation Menu with enhanced styling */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.3 }}
              className="lg:hidden overflow-hidden bg-white/5 backdrop-blur-lg rounded-xl mt-4"
            >
              <ul className="flex flex-col space-y-1 py-4">
                {navItems.map((item) => (
                  <motion.li
                    key={item.name}
                    initial={{ x: 20, opacity: 0 }}
                    animate={{ x: 0, opacity: 1 }}
                    transition={{ duration: 0.3 }}
                  >
                    <a
                      href={item.href}
                      className="block px-6 py-4 text-lg rounded-lg text-white hover:bg-white/10 transition-all font-bold"
                      onClick={() => setMobileMenuOpen(false)}
                    >
                      {item.name}
                    </a>
                    
                    {/* Mobile submenu */}
                    {item.subItems && (
                      <div className="pl-8">
                        {item.subItems.map((subItem) => (
                          <a
                            key={subItem.name}
                            href={subItem.href}
                            className="block px-4 py-3 rounded-lg text-white/80 hover:bg-white/5 transition-colors font-medium"
                            onClick={() => setMobileMenuOpen(false)}
                          >
                            {subItem.name}
                          </a>
                        ))}
                      </div>
                    )}
                  </motion.li>
                ))}
                
                {/* Mobile CTA */}
                <motion.li
                  initial={{ x: 20, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  transition={{ duration: 0.3, delay: 0.1 * navItems.length }}
                  className="px-6 py-4"
                >
                  <a
                    href="#contact"
                    className="block w-full text-center px-6 py-3 bg-gradient-to-r from-yellow-400 to-pink-500 text-white font-bold rounded-full shadow-lg"
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    Free Consultation
                  </a>
                </motion.li>
              </ul>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Enhanced Animated Border */}
      <motion.div
        className="absolute bottom-0 left-0 h-1.5 w-full bg-gradient-to-r from-yellow-300 via-pink-400 to-indigo-500"
        initial={{ scaleX: 0 }}
        animate={{ scaleX: 1 }}
        transition={{ duration: 1.5, ease: "easeOut", delay: 0.5 }}
        style={{ transformOrigin: "left" }}
      >
        <motion.div
          className="absolute top-0 left-0 h-full w-20 bg-white"
          animate={{
            x: ["-100%", "1000%"]
          }}
          transition={{
            duration: 4,
            repeat: Infinity,
            ease: "linear"
          }}
          style={{
            mixBlendMode: "screen",
            filter: "blur(1px)"
          }}
        />
      </motion.div>

      {/* Floating particles decoration */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {[...Array(10)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute rounded-full bg-white/20"
            style={{
              width: Math.random() * 10 + 5 + 'px',
              height: Math.random() * 10 + 5 + 'px',
              top: Math.random() * 100 + '%',
              left: Math.random() * 100 + '%',
            }}
            animate={{
              y: [0, (Math.random() - 0.5) * 50],
              x: [0, (Math.random() - 0.5) * 50],
              opacity: [0.2, 0.8, 0.2],
            }}
            transition={{
              duration: Math.random() * 10 + 10,
              repeat: Infinity,
              repeatType: "reverse",
              ease: "easeInOut",
            }}
          />
        ))}
      </div>
    </motion.nav>
  );
}