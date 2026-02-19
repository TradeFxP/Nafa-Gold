import { useTheme } from '../context/ThemeContext';
import { motion } from 'framer-motion';

const AnnouncementBar = () => {
    const { theme } = useTheme();

    const themeStyles = {
        mehrum: {
            bg: 'bg-mehrum-primary',
            text: 'text-white',
            goldBg: 'bg-white/20',
            priceColor: 'text-yellow-300'
        },
        gold: {
            bg: 'bg-gold-primary',
            text: 'text-white',
            goldBg: 'bg-white/20',
            priceColor: 'text-yellow-300'
        }
    };

    const styles = themeStyles[theme];

    const announcements = [
        '🎁 Free Gift Wrapping on all orders',
        '💎 GST Certified Company',
        '📍 Live Chat Available 9:00 AM to 6:00 PM',
        '🏆 Lifetime Care on Premium Jewelry',
        '✨ Featured Collections - Discover our handpicked selection of timeless treasures',
        '🎁 Free Gift Wrapping on all orders',
        '💎 GST Certified Company',
        '📍 Live Chat Available 9:00 AM to 6:00 PM',
        '🏆 Lifetime Care on Premium Jewelry',
        '✨ Featured Collections - Discover our handpicked selection of timeless treasures'
    ];

    return (
        <div className={`${styles.bg} ${styles.text} py-2.5 overflow-hidden relative`}>
            <div className="w-full flex items-center relative z-10">
                {/* Gold Prices Section - Fixed on Left */}
                <div className="flex-shrink-0 flex items-center gap-3 px-4 pr-8 relative">

                    <motion.div
                        className={`${styles.goldBg} px-4 py-1.5 rounded-full flex items-center gap-2 backdrop-blur-md shadow-lg border border-white/20 relative z-10`}
                        initial={{ x: -50, opacity: 0 }}
                        animate={{
                            x: 0,
                            opacity: 1,
                            boxShadow: [
                                '0 0 10px rgba(255,215,0,0.3)',
                                '0 0 20px rgba(255,215,0,0.6)',
                                '0 0 10px rgba(255,215,0,0.3)'
                            ]
                        }}
                        transition={{
                            duration: 0.6,
                            type: "spring",
                            stiffness: 100,
                            boxShadow: {
                                duration: 2,
                                repeat: Infinity,
                                ease: "easeInOut"
                            }
                        }}
                    >
                        <motion.span
                            className="text-xs font-bold whitespace-nowrap"
                            animate={{
                                opacity: [0.7, 1, 0.7],
                            }}
                            transition={{
                                duration: 2,
                                repeat: Infinity,
                                ease: "easeInOut"
                            }}
                        >
                            24K:
                        </motion.span>
                        <motion.span
                            className={`text-sm font-bold ${styles.priceColor} whitespace-nowrap`}
                            animate={{
                                scale: [1, 1.08, 1],
                                textShadow: [
                                    "0 0 0px rgba(253, 224, 71, 0)",
                                    "0 0 8px rgba(253, 224, 71, 0.5)",
                                    "0 0 0px rgba(253, 224, 71, 0)"
                                ]
                            }}
                            transition={{
                                duration: 2.5,
                                repeat: Infinity,
                                ease: "easeInOut"
                            }}
                        >
                            ₹7,245/g
                        </motion.span>
                    </motion.div>

                    <motion.div
                        className={`${styles.goldBg} px-4 py-1.5 rounded-full flex items-center gap-2 backdrop-blur-md shadow-lg border border-white/20 relative z-10`}
                        initial={{ x: -50, opacity: 0 }}
                        animate={{
                            x: 0,
                            opacity: 1,
                            boxShadow: [
                                '0 0 10px rgba(255,215,0,0.3)',
                                '0 0 20px rgba(255,215,0,0.6)',
                                '0 0 10px rgba(255,215,0,0.3)'
                            ]
                        }}
                        transition={{
                            duration: 0.6,
                            delay: 0.15,
                            type: "spring",
                            stiffness: 100,
                            boxShadow: {
                                duration: 2,
                                repeat: Infinity,
                                ease: "easeInOut",
                                delay: 0.5
                            }
                        }}
                    >
                        <motion.span
                            className="text-xs font-bold whitespace-nowrap"
                            animate={{
                                opacity: [0.7, 1, 0.7],
                            }}
                            transition={{
                                duration: 2,
                                repeat: Infinity,
                                ease: "easeInOut",
                                delay: 0.5
                            }}
                        >
                            22K:
                        </motion.span>
                        <motion.span
                            className={`text-sm font-bold ${styles.priceColor} whitespace-nowrap`}
                            animate={{
                                scale: [1, 1.08, 1],
                                textShadow: [
                                    "0 0 0px rgba(253, 224, 71, 0)",
                                    "0 0 8px rgba(253, 224, 71, 0.5)",
                                    "0 0 0px rgba(253, 224, 71, 0)"
                                ]
                            }}
                            transition={{
                                duration: 2.5,
                                repeat: Infinity,
                                ease: "easeInOut",
                                delay: 1
                            }}
                        >
                            ₹6,641/g
                        </motion.span>
                    </motion.div>
                </div>

                {/* Scrolling Announcements */}
                <div className="flex-1 overflow-hidden">
                    <motion.div
                        className="flex whitespace-nowrap"
                        animate={{
                            x: [0, -2000]
                        }}
                        transition={{
                            x: {
                                repeat: Infinity,
                                repeatType: "loop",
                                duration: 30,
                                ease: "linear"
                            }
                        }}
                    >
                        {announcements.map((announcement, index) => (
                            <span key={index} className="inline-block mx-8 font-sans text-sm font-medium">
                                {announcement}
                            </span>
                        ))}
                    </motion.div>
                </div>
            </div>
        </div>
    );
};

export default AnnouncementBar;
