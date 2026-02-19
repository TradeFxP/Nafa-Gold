import nafaGoldCoinsAnimation from '../assets/videos/nafaGoldCoinsAnimation';
import { useTheme } from '../context/ThemeContext';
import { motion } from 'framer-motion';
import { FiCheck, FiTrendingUp, FiLock, FiGift, FiAward, FiArrowLeft } from 'react-icons/fi';
import { useNavigate } from 'react-router-dom';

const PremiumGoldSIP = () => {
    const { theme } = useTheme();
    const navigate = useNavigate();

    const themeStyles = {
        mehrum: {
            bg: 'bg-gradient-to-br from-mehrum-light via-white to-mehrum-bg',
            text: 'text-mehrum-dark',
            accent: 'text-mehrum-primary',
            button: 'bg-mehrum-primary hover:bg-mehrum-dark text-white',
            box: 'bg-mehrum-primary/10 border-mehrum-primary'
        },
        gold: {
            bg: 'bg-gradient-to-br from-gold-light via-white to-gold-bg',
            text: 'text-gold-primary',
            accent: 'text-gold-accent',
            button: 'bg-gold-primary hover:bg-gold-dark text-white',
            box: 'bg-gold-primary/10 border-gold-primary'
        }
    };

    const styles = themeStyles[theme];

    const benefits = [
        '22K to 24K Purity Upgrade',
        'One Month Bonus Payment',
        'Price Appreciation Benefit',
        'Price Locking Advantage',
        'Lowest Price Protection at Maturity',
        '3% Bonus at Delivery (Fixed Plan)'
    ];

    return (
        <div className="p-8 md:p-12 bg-gradient-to-br from-white via-gold-light/5 to-gray-50 relative overflow-hidden">
            {/* Animated Background */}
            <motion.div
                className="absolute top-10 right-10 w-72 h-72 bg-gradient-to-br from-gold-accent/20 to-transparent rounded-full blur-3xl"
                animate={{
                    scale: [1, 1.2, 1],
                    rotate: [0, 180, 360],
                    opacity: [0.3, 0.6, 0.3]
                }}
                transition={{
                    duration: 15,
                    repeat: Infinity
                }}
            />

            <div className="grid md:grid-cols-2 gap-12 items-center relative z-10">
                {/* Left Side - Image */}
                <motion.div
                    initial={{ opacity: 0, x: -50 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.8 }}
                    className="relative"
                >
                    <motion.div
                        className="relative rounded-2xl overflow-hidden shadow-2xl group"
                        whileHover={{ scale: 1.03 }}
                        transition={{ type: "spring", stiffness: 300 }}
                    >
                        <video
                            src={nafaGoldCoinsAnimation}
                            autoPlay
                            loop
                            muted
                            className="w-full h-auto object-cover rounded-2xl transform group-hover:scale-110 transition-transform duration-700"
                            style={{ background: '#000', minHeight: '300px', maxHeight: '420px' }}
                        />
                        <div className="absolute inset-0 bg-gradient-to-tr from-gold-primary/30 via-transparent to-gold-accent/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                        {/* Premium Badge */}
                        <motion.div
                            className="absolute top-4 right-4 bg-gradient-to-r from-gold-accent to-gold-primary text-white px-6 py-3 rounded-full shadow-xl"
                            animate={{
                                y: [0, -10, 0],
                                boxShadow: ['0 10px 20px rgba(184, 148, 44, 0.3)', '0 15px 30px rgba(184, 148, 44, 0.5)', '0 10px 20px rgba(184, 148, 44, 0.3)']
                            }}
                            transition={{ duration: 2.5, repeat: Infinity }}
                        >
                            <p className="text-sm font-bold">Premium</p>
                        </motion.div>
                        {/* Decorative Elements */}
                        <motion.div
                            className="absolute bottom-4 left-4 w-16 h-16 border-4 border-gold-accent rounded-full opacity-70"
                            animate={{ rotate: 360 }}
                            transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
                        />
                    </motion.div>
                </motion.div>

                {/* Right Side - Content */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                >
                    {/* Badge */}
                    <motion.div
                        initial={{ scale: 0.8, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        transition={{ delay: 0.2 }}
                        className={`inline-block px-4 py-2 ${styles.box} ${styles.accent} rounded-full text-sm font-semibold mb-6 border-2`}
                    >
                        Premium Plan
                    </motion.div>

                    {/* Title */}
                    <motion.h2
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.3 }}
                        className={`text-4xl md:text-5xl font-serif font-bold ${styles.text} mb-4`}
                    >
                        Investment Gold SIP
                    </motion.h2>

                    {/* Price Range */}
                    <motion.p
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.4 }}
                        className={`text-3xl font-bold ${styles.accent} mb-6 font-sans`}
                    >
                        Above ₹1,50,000 (150+ grams)
                    </motion.p>

                    {/* Description */}
                    <motion.p
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.5 }}
                        className="text-gray-700 text-lg mb-8 leading-relaxed"
                    >
                        Accelerate your wealth creation with premium gold investments. Start from above 150 grams with exclusive benefits and bonuses.
                    </motion.p>

                    {/* How it Works */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.6 }}
                        className="mb-8"
                    >
                        <h3 className={`text-2xl font-serif font-bold ${styles.text} mb-4`}>How It Works</h3>
                        <div className="space-y-4 text-gray-700">
                            <div className={`${styles.box} p-4 rounded-lg border-2`}>
                                <h4 className="font-bold mb-2 flex items-center gap-2">
                                    <FiTrendingUp className={styles.accent} />
                                    Monthly Payment Plan
                                </h4>
                                <p className="text-sm">Value calculated based on current market price and split into 12 monthly installments. Company pays 12th month bonus.</p>
                            </div>
                            <div className={`${styles.box} p-4 rounded-lg border-2`}>
                                <h4 className="font-bold mb-2 flex items-center gap-2">
                                    <FiGift className={styles.accent} />
                                    Fixed Plan Option
                                </h4>
                                <p className="text-sm">Pay total amount once, wait for 11 months, receive delivery with additional 3% bonus. Duration: 11 months only!</p>
                            </div>
                        </div>
                    </motion.div>

                    {/* Benefits */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.7 }}
                    >
                        <h3 className={`text-2xl font-serif font-bold ${styles.text} mb-4`}>Exclusive Benefits</h3>
                        <ul className="space-y-3 mb-8">
                            {benefits.map((benefit, index) => (
                                <motion.li
                                    key={index}
                                    initial={{ opacity: 0, x: -20 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    transition={{ delay: 0.8 + index * 0.1 }}
                                    className="flex items-start gap-3"
                                >
                                    <FiCheck className={`${styles.accent} text-xl mt-1 flex-shrink-0`} />
                                    <span className="text-gray-700 text-lg">{benefit}</span>
                                </motion.li>
                            ))}
                        </ul>
                    </motion.div>

                    {/* CTA Button */}
                    <motion.button
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 1.4 }}
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        className={`${styles.button} px-8 py-4 rounded-lg font-semibold text-lg w-full md:w-auto`}
                    >
                        Start Premium Investment
                    </motion.button>

                    {/* Back to Slider Button */}
                    <motion.button
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 1.5 }}
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        onClick={() => navigate('/')}
                        className="mt-4 px-8 py-4 rounded-lg font-semibold text-lg w-full md:w-auto border-2 border-gray-300 hover:border-gray-400 text-gray-700 hover:bg-gray-50 transition-all flex items-center gap-2 justify-center"
                    >
                        <FiArrowLeft className="w-5 h-5" />
                        Back to All Plans
                    </motion.button>
                </motion.div>
            </div>
        </div>
    );
};

export default PremiumGoldSIP;
