import { useTheme } from '../context/ThemeContext';
import { motion } from 'framer-motion';
import { FiFacebook, FiInstagram, FiTwitter, FiMail, FiPhone, FiMapPin } from 'react-icons/fi';

const Footer = () => {
  const { theme } = useTheme();

  const themeStyles = {
    mehrum: {
      bg: 'bg-mehrum-dark',
      text: 'text-white',
      accent: 'text-mehrum-light',
      hover: 'hover:text-mehrum-light',
      border: 'border-mehrum-primary'
    },
    gold: {
      bg: 'bg-gold-dark',
      text: 'text-white',
      accent: 'text-gold-accent',
      hover: 'hover:text-gold-light',
      border: 'border-gold-primary'
    }
  };

  const styles = themeStyles[theme];

  const footerLinks = {
    'Customer Care': ['Contact Us', 'Track Order', 'Returns & Exchanges', 'Shipping Info'],
    'About Us': ['Our Story', 'Careers', 'Press', 'Sustainability'],
    'Services': ['Gift Cards', 'Wedding Registry', 'Customization', 'Care & Repair']
  };

  const aboutUsInfo = {
    companyLicense: 'GST Certified',
    address: 'Hyderabad, Telangana',
    liveChat: '9:00 AM to 6:00 PM',
    support: 'Live Chat Available on Website'
  };

  return (
    <footer className={`${styles.bg} ${styles.text} theme-transition py-16`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8 mb-12">
          {/* Brand Section */}
          <div className="lg:col-span-2">
            <motion.h2
              className={`text-3xl font-serif font-bold mb-4 ${styles.accent}`}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              NAFA&CO.
            </motion.h2>
            <p className="mb-6 opacity-90 font-sans">
              Crafting timeless elegance and luxury jewelry since 1985.
              Every piece tells a story of love, celebration, and heritage.
            </p>

            {/* Contact Info */}
            <div className="space-y-3">
              <div className="flex items-center gap-3">
                <FiPhone className={styles.accent} />
                <span className="font-sans">+91 1800-123-4567</span>
              </div>
              <div className="flex items-center gap-3">
                <FiMail className={styles.accent} />
                <span className="font-sans">info@nafagold.com</span>
              </div>
              <div className="flex items-center gap-3">
                <FiMapPin className={styles.accent} />
                <span className="font-sans">Mumbai, Maharashtra, India</span>
              </div>
            </div>
          </div>

          {/* Links Sections */}
          {Object.entries(footerLinks).map(([title, links]) => (
            <div key={title}>
              <h3 className={`font-serif font-semibold text-lg mb-4 ${styles.accent}`}>
                {title}
              </h3>
              <ul className="space-y-2">
                {links.map((link) => (
                  <li key={link}>
                    <a
                      href="#"
                      className={`${styles.hover} transition-colors opacity-90 font-sans text-sm`}
                    >
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom Section */}
        <div className="flex flex-col md:flex-row justify-between items-center gap-4 pt-8 border-t border-white/20">
          <p className="text-sm opacity-75 font-sans">
            © 2024 NaFa Gold. All rights reserved.
          </p>

          {/* Social Icons */}
          <div className="flex gap-4">
            {[FiFacebook, FiInstagram, FiTwitter].map((Icon, index) => (
              <motion.a
                key={index}
                href="#"
                whileHover={{ scale: 1.2, y: -2 }}
                whileTap={{ scale: 0.9 }}
                className={`${styles.hover} transition-colors`}
              >
                <Icon className="w-5 h-5" />
              </motion.a>
            ))}
          </div>

          <div className="flex gap-4 text-sm">
            <a href="#" className={`${styles.hover} transition-colors font-sans`}>Privacy Policy</a>
            <span className="opacity-50">|</span>
            <a href="#" className={`${styles.hover} transition-colors font-sans`}>Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
