import { useTheme } from '../context/ThemeContext';
import { motion } from 'framer-motion';
import { FiArrowRight } from 'react-icons/fi';

const FeaturedCollections = () => {
    const { theme } = useTheme();

    const themeStyles = {
        mehrum: {
            bg: 'bg-mehrum-dark',
            text: 'text-white',
            accent: 'text-mehrum-light',
            button: 'bg-mehrum-primary hover:bg-mehrum-light text-white'
        },
        gold: {
            bg: 'bg-gold-dark',
            text: 'text-white',
            accent: 'text-gold-accent',
            button: 'bg-gold-accent hover:bg-gold-light text-gold-primary'
        }
    };

    const styles = themeStyles[theme];

    const collections = [
        {
            title: 'Diamond Elegance',
            image: 'https://cdn.fynd.com/v2/falling-surf-7c8bb8/fyprod/wrkr/company/2930/applications/66b053e90e1241add6171865/theme/pictures/free/resize-w:360/theme-image-1766064206114.jpeg?dpr=1',
            price: '₹45,000'
        },
        {
            title: 'Golden Rings',
            image: 'https://cdn.fynd.com/v2/falling-surf-7c8bb8/fyprod/wrkr/company/2930/applications/66b053e90e1241add6171865/theme/pictures/free/resize-w:360/theme-image-1766064287209.jpeg?dpr=1',
            price: '₹32,000'
        },
        {
            title: 'Classic Earrings',
            image: 'https://cdn.fynd.com/v2/falling-surf-7c8bb8/fyprod/wrkr/company/2930/applications/66b053e90e1241add6171865/theme/pictures/free/resize-w:360/theme-image-1766064230803.jpeg?dpr=1',
            price: '₹28,000'
        },
        {
            title: 'Luxury Bracelets',
            image: 'https://cdn.fynd.com/v2/falling-surf-7c8bb8/fyprod/wrkr/company/2930/applications/66b053e90e1241add6171865/theme/pictures/free/resize-w:360/theme-image-1766064253157.jpeg?dpr=1',
            price: '₹55,000'
        },
        {
            title: 'Engagement Special',
            image: 'https://cdn.fynd.com/v2/falling-surf-7c8bb8/fyprod/wrkr/company/2930/applications/66b053e90e1241add6171865/theme/pictures/free/resize-w:360/theme-image-1766064311836.jpeg?dpr=1',
            price: '₹75,000'
        }
    ];

    // Duplicate for infinite scroll effect
    const duplicatedCollections = [...collections, ...collections];

    return (
        <section className={`${styles.bg} py-16 overflow-hidden`}>
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-8">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-center"
                >
                    <h2 className={`text-4xl md:text-5xl font-serif font-bold ${styles.text} mb-4`}>
                        Featured Collections
                    </h2>
                    <p className={`${styles.accent} text-lg font-sans`}>
                        Discover our handpicked selection of timeless treasures
                    </p>
                </motion.div>
            </div>

            {/* Scrolling Container */}
            <div className="relative">
                <motion.div
                    className="flex gap-6"
                    animate={{
                        x: [0, -1800]
                    }}
                    transition={{
                        x: {
                            repeat: Infinity,
                            repeatType: "loop",
                            duration: 20,
                            ease: "linear"
                        }
                    }}
                >
                    {duplicatedCollections.map((item, index) => (
                        <motion.div
                            key={index}
                            className="flex-shrink-0 w-80 group cursor-pointer"
                            whileHover={{ scale: 1.05, y: -10 }}
                            transition={{ type: "spring", stiffness: 300 }}
                        >
                            <div className="relative rounded-2xl overflow-hidden shadow-2xl">
                                {/* Image */}
                                <div className="relative h-96 overflow-hidden">
                                    <motion.img
                                        src={item.image}
                                        alt={item.title}
                                        className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700"
                                    />

                                    {/* Gradient Overlay */}
                                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent"></div>

                                    {/* Shimmer */}
                                    <motion.div
                                        className="absolute inset-0"
                                        initial={{ x: '-100%' }}
                                        whileHover={{ x: '100%' }}
                                        transition={{ duration: 0.6 }}
                                        style={{
                                            background: 'linear-gradient(90deg, transparent, rgba(255,255,255,0.3), transparent)',
                                        }}
                                    />
                                </div>

                                {/* Content */}
                                <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
                                    <motion.h3
                                        className="text-2xl font-serif font-bold mb-2"
                                        initial={{ y: 10, opacity: 0 }}
                                        whileInView={{ y: 0, opacity: 1 }}
                                        transition={{ delay: 0.2 }}
                                    >
                                        {item.title}
                                    </motion.h3>
                                    <div className="flex justify-between items-center">
                                        <p className="text-lg font-bold font-sans">{item.price}</p>
                                        <motion.div
                                            className="flex items-center gap-2 text-sm font-semibold"
                                            whileHover={{ x: 5 }}
                                        >
                                            <span>View</span>
                                            <FiArrowRight />
                                        </motion.div>
                                    </div>
                                </div>

                                {/* Top Badge */}
                                <div className="absolute top-4 left-4 bg-gold-accent text-white px-4 py-2 rounded-full text-xs font-bold shadow-lg">
                                    FEATURED
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </motion.div>

                {/* Fade Edges */}
                <div className="absolute inset-y-0 left-0 w-32 bg-gradient-to-r from-gold-dark to-transparent pointer-events-none"></div>
                <div className="absolute inset-y-0 right-0 w-32 bg-gradient-to-l from-gold-dark to-transparent pointer-events-none"></div>
            </div>
        </section>
    );
};

export default FeaturedCollections;
