import { useState, useEffect } from 'react';
import { useTheme } from '../context/ThemeContext';
import {
  FiSearch,
  FiShoppingBag,
  FiUser,
  FiHeart,
  FiMenu,
  FiX,
  FiSun,
  FiMoon
} from 'react-icons/fi';
import { motion, AnimatePresence } from 'framer-motion';

const Header = () => {
  const { theme, toggleTheme } = useTheme();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = ['Home', 'About Us', 'Gold Savings SIP', "FAQ's", 'Enroll'];

  const themeStyles = {
    mehrum: {
      bg: 'bg-mehrum-primary',
      text: 'text-white',
      hover: 'hover:text-mehrum-light',
      button: 'bg-white text-mehrum-primary hover:bg-mehrum-light',
      scrollBg: 'bg-white/95 backdrop-blur-md shadow-lg',
      scrollText: 'text-mehrum-dark',
      border: 'border-mehrum-primary',
      logoColor: 'text-mehrum-dark',
      navText: 'text-mehrum-dark',
      navHover: 'hover:text-mehrum-primary'
    },
    gold: {
      bg: 'bg-gold-primary',
      text: 'text-white',
      hover: 'hover:text-gold-light',
      button: 'bg-white text-gold-primary hover:bg-gold-light',
      scrollBg: 'bg-white/95 backdrop-blur-md shadow-lg',
      scrollText: 'text-gold-primary',
      border: 'border-gold-primary',
      logoColor: 'text-gold-primary',
      navText: 'text-gold-primary',
      navHover: 'hover:text-gold-accent'
    }
  };

  const styles = themeStyles[theme];

  return (
    <>
      {/* Main Header */}
      <motion.header
        className={`sticky top-0 z-50 theme-transition ${isScrolled
          ? `${styles.scrollBg} ${styles.scrollText}`
          : `bg-white ${styles.scrollText}`
          }`}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5 }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Upper Header */}
          <div className="flex items-center justify-between py-4 border-b border-gray-200">
            {/* Left Icons */}
            <div className="flex items-center gap-4">
              <button className={`${styles.hover} transition-colors`}>
                <FiSearch className="w-5 h-5" />
              </button>
              <button className="hidden md:block text-sm font-medium hover:opacity-70 transition-opacity font-sans">
                Customer Service
              </button>
            </div>

            {/* Logo */}
            <motion.div
              className="absolute left-1/2 transform -translate-x-1/2"
              whileHover={{ scale: 1.05 }}
              transition={{ type: "spring", stiffness: 300 }}
            >
              <h1 className={`text-3xl md:text-4xl font-serif font-bold tracking-wider ${styles.logoColor}`}>
                NAFA&CO.
              </h1>
            </motion.div>

            {/* Right Icons */}
            <div className="flex items-center gap-4">
              {/* Theme Toggle Button */}
              <motion.button
                onClick={toggleTheme}
                className={`p-2 rounded-full ${styles.button} transition-all duration-300`}
                whileHover={{ scale: 1.1, rotate: 180 }}
                whileTap={{ scale: 0.9 }}
              >
                {theme === 'mehrum' ? <FiSun className="w-5 h-5" /> : <FiMoon className="w-5 h-5" />}
              </motion.button>

              <button className={`hidden md:block ${styles.hover} transition-colors`}>
                My Account
              </button>
              <button className={`${styles.hover} transition-colors`}>
                <FiHeart className="w-5 h-5" />
              </button>
              <button className={`${styles.hover} transition-colors relative`}>
                <FiShoppingBag className="w-5 h-5" />
                <span className={`absolute -top-1 -right-1 ${styles.bg} text-white text-xs w-4 h-4 rounded-full flex items-center justify-center`}>
                  0
                </span>
              </button>
              <button
                className="md:hidden"
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              >
                {isMobileMenuOpen ? <FiX className="w-6 h-6" /> : <FiMenu className="w-6 h-6" />}
              </button>
            </div>
          </div>

          {/* Navigation */}
          <nav className="hidden md:flex items-center justify-center gap-8 py-4">
            {navItems.map((item, index) => (
              <motion.a
                key={item}
                href="#"
                className={`text-sm font-medium ${styles.navText} ${styles.navHover} transition-all font-sans`}
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ y: -2 }}
              >
                {item}
              </motion.a>
            ))}
          </nav>
        </div>

        {/* Mobile Menu */}
        <AnimatePresence>
          {isMobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="md:hidden bg-white border-t border-gray-200"
            >
              <nav className="flex flex-col py-4 px-4">
                {navItems.map((item) => (
                  <a
                    key={item}
                    href="#"
                    className={`py-3 text-sm font-medium ${styles.navText} ${styles.navHover} transition-colors border-b border-gray-100 font-sans`}
                  >
                    {item}
                  </a>
                ))}
              </nav>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.header>
    </>
  );
};

export default Header;
