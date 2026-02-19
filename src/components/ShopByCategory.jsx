
import { useTheme } from '../context/ThemeContext';
import { motion } from 'framer-motion';
import { FiArrowRight } from 'react-icons/fi';
import giftsForHer from '../assets/images/Gifts for her.jpg';
import mostPopularJewelry from '../assets/images/most popular jewelry.jpg';
import heartShapedJewelry from '../assets/images/Heart-shaped Jewelry.jpg';

const ShopByCategory = () => {
    const { theme } = useTheme();

    const themeStyles = {
        mehrum: {
            bg: 'bg-white',
            text: 'text-mehrum-dark',
            accent: 'text-mehrum-primary',
            button: 'bg-mehrum-primary hover:bg-mehrum-dark text-white',
            overlay: 'bg-mehrum-primary/90',
            border: 'border-mehrum-primary'
        },
        gold: {
            bg: 'bg-white',
            text: 'text-gold-primary',
            accent: 'text-gold-accent',
            button: 'bg-gold-primary hover:bg-gold-dark text-white',
            overlay: 'bg-gold-primary/90',
            border: 'border-gold-primary'
        }
    };

    const styles = themeStyles[theme];

    const categories = [
        {
            title: 'GIFTS FOR HER',
            image: giftsForHer,
        },
        {
            title: 'MOST POPULAR JEWELRY',
            image: mostPopularJewelry,
        },
        {
            title: 'HEART-SHAPED JEWELRY',
            image: heartShapedJewelry,
        },
    ];

    return (
        <section className={`${styles.bg} py-20 relative overflow-hidden`}>
            {/* Animated Background */}
            <motion.div
                className="absolute inset-0 opacity-5"
                animate={{
                    backgroundPosition: ['0% 0%', '100% 100%'],
                }}
                transition={{
                    duration: 20,
                    repeat: Infinity,
                    repeatType: "reverse"
                }}
                style={{
                    backgroundImage: 'radial-gradient(circle, #B8942C 1px, transparent 1px)',
                    backgroundSize: '50px 50px'
                }}
            />
            <div className="w-full px-4 lg:px-12 relative z-10">
                {/* Section Header */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8 }}
                    className="text-center mb-16"
                >
                    <motion.h2
                        className={`text-4xl md:text-5xl font-serif font-bold ${styles.text} mb-4`}
                        initial={{ opacity: 0, scale: 0.9 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.2, duration: 0.6 }}
                    >
                        Shop by Category
                    </motion.h2>
                    <motion.p
                        className="text-gray-600 text-lg font-sans"
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.3, duration: 0.6 }}
                    >
                        Discover our curated collection of exquisite jewelry
                    </motion.p>
                </motion.div>

                {/* Categories Grid */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {categories.map((category, index) => (
                        <motion.div
                            key={category.title}
                            initial={{ opacity: 0, y: 50 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1, duration: 0.6 }}
                            className="group relative"
                        >
                            <motion.div
                                className="relative overflow-hidden shadow-lg cursor-pointer"
                                whileHover={{ scale: 1.03, y: -10 }}
                                transition={{ type: "spring", stiffness: 300 }}
                            >
                                {/* Image Container */}
                                <div className="relative h-96 overflow-hidden">
                                    <motion.img
                                        src={category.image}
                                        alt={category.title}
                                        className="w-full h-full object-cover"
                                        whileHover={{ scale: 1.15 }}
                                        transition={{ duration: 0.6 }}
                                    />

                                    {/* Gradient Overlay */}
                                    <motion.div
                                        className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent"
                                        initial={{ opacity: 0.6 }}
                                        whileHover={{ opacity: 0.8 }}
                                    />

                                    {/* Shimmer Effect */}
                                    <motion.div
                                        className="absolute inset-0"
                                        initial={{ x: '-100%' }}
                                        whileHover={{ x: '100%' }}
                                        transition={{ duration: 0.8 }}
                                        style={{
                                            background: 'linear-gradient(90deg, transparent, rgba(255,255,255,0.4), transparent)',
                                        }}
                                    />

                                    {/* Decorative Corner */}
                                    {/* Remove decorative corner for cleaner look */}
                                </div>

                                {/* Content */}
                                <motion.div
                                    className="absolute bottom-0 left-0 right-0 p-6 text-white"
                                    initial={{ y: 20, opacity: 0 }}
                                    whileInView={{ y: 0, opacity: 1 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: 0.2 }}
                                >
                                    <motion.h3
                                        className="text-2xl font-serif font-bold mb-2"
                                        whileHover={{ x: 10 }}
                                        transition={{ type: "spring", stiffness: 300 }}
                                    >
                                        {category.title}
                                    </motion.h3>
                                    <p className="text-sm text-white/90 mb-4 font-sans">
                                        {category.description}
                                    </p>

                                    {/* Hover Button */}
                                    <motion.div
                                        initial={{ opacity: 0, x: -20 }}
                                        whileHover={{ opacity: 1, x: 0 }}
                                        className="flex items-center gap-2 text-sm font-semibold font-sans"
                                    >
                                        <span>Explore Collection</span>
                                        <motion.span
                                            animate={{ x: [0, 5, 0] }}
                                            transition={{ duration: 1.5, repeat: Infinity }}
                                        >
                                            <FiArrowRight />
                                        </motion.span>
                                    </motion.div>
                                </motion.div>

                                {/* Floating Badge */}
                                <motion.div
                                    className={`absolute top-4 left-4 ${styles.button} px-4 py-2 rounded-full text-sm font-bold shadow-lg`}
                                    initial={{ scale: 0 }}
                                    whileInView={{ scale: 1 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: 0.3 + index * 0.1, type: "spring" }}
                                    animate={{
                                        y: [0, -5, 0],
                                    }}
                                    whileHover={{ scale: 1.1 }}
                                    style={{
                                        transition: {
                                            y: { duration: 2, repeat: Infinity }
                                        }
                                    }}
                                >
                                    NEW
                                </motion.div>
                            </motion.div>
                        </motion.div>
                    ))}
                </div>

                {/* View All Button */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.8 }}
                    className="text-center mt-16"
                >
                    <motion.button
                        className={`${styles.button} px-8 py-4 rounded-lg font-semibold text-lg inline-flex items-center gap-3 font-sans relative overflow-hidden`}
                        whileHover={{ scale: 1.05, boxShadow: "0 10px 30px rgba(184, 148, 44, 0.3)" }}
                        whileTap={{ scale: 0.95 }}
                    >
                        <motion.span
                            className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent"
                            initial={{ x: '-100%' }}
                            whileHover={{ x: '100%' }}
                            transition={{ duration: 0.6 }}
                        />
                        <span className="relative z-10">View All Collections</span>
                        <motion.span
                            animate={{ x: [0, 5, 0] }}
                            transition={{ duration: 1.5, repeat: Infinity }}
                            className="relative z-10"
                        >
                            <FiArrowRight />
                        </motion.span>
                    </motion.button>
                </motion.div>
            </div>
        </section>
    );
};

export default ShopByCategory;
