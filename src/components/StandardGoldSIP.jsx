import { useTheme } from '../context/ThemeContext';
import { motion } from 'framer-motion';
import { FiCheck, FiTrendingUp, FiLock, FiGift, FiDollarSign, FiArrowLeft } from 'react-icons/fi';
import { useNavigate } from 'react-router-dom';
import goldBarsVideo from '../assets/videos/goldBarsVideo';

const StandardGoldSIP = () => {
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
        '22K to 24K Gold Coin',
        'Price Locked at Purchase',
        'Increase in Gold Value',
        'One Month Bonus Payment'
    ];

    return (
        <div className="p-8 md:p-12 bg-gradient-to-br from-white to-gray-50 relative overflow-hidden">
            {/* Animated Background */}
            <motion.div
                className="absolute bottom-0 left-0 w-96 h-96 bg-gradient-to-br from-gold-primary/10 to-transparent rounded-full blur-3xl"
                animate={{
                    scale: [1, 1.3, 1],
                    opacity: [0.2, 0.4, 0.2]
                }}
                transition={{
                    duration: 10,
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
                        whileHover={{ scale: 1.03, rotateY: 5 }}
                        transition={{ type: "spring", stiffness: 300 }}
                    >
                        <video
                            src={goldBarsVideo}
                            controls
                            autoPlay
                            loop
                            muted
                            className="w-full h-auto object-cover rounded-2xl transform group-hover:scale-110 transition-transform duration-700"
                            style={{ background: '#000', minHeight: '300px', maxHeight: '420px' }}
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent group-hover:from-gold-primary/30 transition-all duration-500"></div>
                        {/* Badge */}
                        <motion.div
                            className="absolute top-4 left-4 bg-gold-primary text-white px-4 py-2 rounded-full shadow-lg"
                            animate={{ rotate: [0, 5, 0, -5, 0] }}
                            transition={{ duration: 3, repeat: Infinity }}
                        >
                            <p className="text-sm font-bold">Best Value</p>
                        </motion.div>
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
                        Best Value
                    </motion.div>

                    {/* Title */}
                    <motion.h2
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.3 }}
                        className={`text-4xl md:text-5xl font-serif font-bold ${styles.text} mb-4`}
                    >
                        Standard Gold SIP
                    </motion.h2>

                    {/* Price Range */}
                    <motion.p
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.4 }}
                        className={`text-3xl font-bold ${styles.accent} mb-6 font-sans`}
                    >
                        ₹10,000 to ₹1,49,000
                    </motion.p>

                    {/* Description */}
                    <motion.p
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.5 }}
                        className="text-gray-700 text-lg mb-8 leading-relaxed"
                    >
                        Build substantial gold reserves with regular investments. Invest in 10 to 149 grams of gold with flexible monthly payments.
                    </motion.p>

                    {/* How it Works */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.6 }}
                        className="mb-8"
                    >
                        <h3 className={`text-2xl font-serif font-bold ${styles.text} mb-4`}>How It Works</h3>
                        <div className="space-y-3 text-gray-700">
                            <p className="flex items-start gap-2">
                                <FiDollarSign className={`${styles.accent} mt-1 flex-shrink-0`} />
                                <span><strong>Investment Range:</strong> 10 to 149 grams of Gold</span>
                            </p>
                            <p className="flex items-start gap-2">
                                <FiLock className={`${styles.accent} mt-1 flex-shrink-0`} />
                                <span><strong>Monthly Payment:</strong> Total value split into 12 equal installments</span>
                            </p>
                            <p className="flex items-start gap-2">
                                <FiGift className={`${styles.accent} mt-1 flex-shrink-0`} />
                                <span><strong>Special Offer:</strong> Pay only 11 months, Company pays 12th month</span>
                            </p>
                        </div>
                    </motion.div>

                    {/* Benefits */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.7 }}
                    >
                        <h3 className={`text-2xl font-serif font-bold ${styles.text} mb-4`}>Benefits</h3>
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
                        transition={{ delay: 1.2 }}
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        className={`${styles.button} px-8 py-4 rounded-lg font-semibold text-lg w-full md:w-auto`}
                    >
                        Start Standard Gold SIP
                    </motion.button>

                    {/* Back to Slider Button */}
                    <motion.button
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 1.3 }}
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

export default StandardGoldSIP;
