import { useTheme } from '../context/ThemeContext';
import { motion } from 'framer-motion';
import { FiShoppingCart, FiHeart } from 'react-icons/fi';

const ProductGrid = () => {
  const { theme } = useTheme();

  const products = [
    { id: 1, name: 'Diamond Necklace', price: '₹2,50,000', category: 'Jewelry', emoji: '💎' },
    { id: 2, name: 'Gold Bracelet', price: '₹1,80,000', category: 'Jewelry', emoji: '⌚' },
    { id: 3, name: 'Pearl Earrings', price: '₹95,000', category: 'Jewelry', emoji: '💍' },
    { id: 4, name: 'Engagement Ring', price: '₹3,20,000', category: 'Love & Engagement', emoji: '💍' },
    { id: 5, name: 'Wedding Band', price: '₹1,50,000', category: 'Love & Engagement', emoji: '💫' },
    { id: 6, name: 'Pendant Set', price: '₹2,10,000', category: 'Jewelry', emoji: '✨' },
  ];

  const themeStyles = {
    mehrum: {
      card: 'hover:border-mehrum-primary',
      button: 'bg-mehrum-primary hover:bg-mehrum-dark text-white',
      text: 'text-mehrum-dark',
      price: 'text-mehrum-primary',
      badge: 'bg-mehrum-primary/10 text-mehrum-dark border-mehrum-primary',
      category: 'text-gray-500',
      heading: 'text-mehrum-dark',
      description: 'text-gray-600'
    },
    gold: {
      card: 'hover:border-gold-primary',
      button: 'bg-gold-primary hover:bg-gold-dark text-white',
      text: 'text-gold-primary',
      price: 'text-gold-accent',
      badge: 'bg-gold-primary/10 text-gold-primary border-gold-primary',
      category: 'text-gold-dark/70',
      heading: 'text-gold-primary',
      description: 'text-gold-primary/80'
    }
  };

  const styles = themeStyles[theme];

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className={`text-4xl md:text-5xl font-serif font-bold ${styles.heading} mb-4`}>
            Featured Collections
          </h2>
          <p className={`text-lg font-sans max-w-2xl mx-auto ${styles.description}`}>
            Discover our handpicked selection of timeless treasures
          </p>
        </motion.div>

        {/* Product Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {products.map((product, index) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ y: -10 }}
              className={`bg-white rounded-xl shadow-lg overflow-hidden border-2 border-gray-100 ${styles.card} theme-transition group cursor-pointer`}
            >
              {/* Product Image Area */}
              <div className="relative aspect-square bg-gradient-to-br from-gray-50 to-gray-100 flex items-center justify-center overflow-hidden">
                <motion.div
                  className="text-8xl"
                  whileHover={{ scale: 1.2, rotate: 5 }}
                  transition={{ type: "spring", stiffness: 300 }}
                >
                  {product.emoji}
                </motion.div>
                
                {/* Overlay Actions */}
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-all duration-300 flex items-center justify-center gap-4 opacity-0 group-hover:opacity-100">
                  <motion.button
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                    className="bg-white p-3 rounded-full shadow-lg"
                  >
                    <FiHeart className={`w-5 h-5 ${styles.text}`} />
                  </motion.button>
                  <motion.button
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                    className="bg-white p-3 rounded-full shadow-lg"
                  >
                    <FiShoppingCart className={`w-5 h-5 ${styles.text}`} />
                  </motion.button>
                </div>

                {/* Badge */}
                <div className={`absolute top-4 left-4 ${styles.badge} px-3 py-1 rounded-full text-xs font-semibold border font-sans`}>
                  NEW
                </div>
              </div>

              {/* Product Info */}
              <div className="p-6">
                <p className={`text-sm mb-2 font-sans ${styles.category}`}>{product.category}</p>
                <h3 className={`text-xl font-serif font-semibold ${styles.text} mb-3`}>
                  {product.name}
                </h3>
                <div className="flex items-center justify-between">
                  <p className={`text-2xl font-bold ${styles.price} font-sans`}>
                    {product.price}
                  </p>
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className={`${styles.button} px-4 py-2 rounded-lg text-sm font-medium transition-all font-sans`}
                  >
                    View Details
                  </motion.button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProductGrid;
