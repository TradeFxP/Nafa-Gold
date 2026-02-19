import { useTheme } from '../context/ThemeContext';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { FiArrowRight, FiCheck } from 'react-icons/fi';
import miniGoldVideo from '../assets/videos/NAFA GOLD COIN 002.mp4';
import goldBarsVideo from '../assets/videos/goldBarsVideo';
import nafaGoldCoinsAnimation from '../assets/videos/nafaGoldCoinsAnimation';

const AllSIPPlans = () => {
    const { theme } = useTheme();
    const navigate = useNavigate();

    const themeStyles = {
        mehrum: {
            bg: 'bg-white',
            text: 'text-mehrum-dark',
            accent: 'text-mehrum-primary',
            button: 'bg-mehrum-primary hover:bg-mehrum-dark text-white',
            border: 'border-mehrum-primary',
            card: 'bg-gradient-to-br from-mehrum-light/10 to-white'
        },
        gold: {
            bg: 'bg-white',
            text: 'text-gold-primary',
            accent: 'text-gold-accent',
            button: 'bg-gold-primary hover:bg-gold-dark text-white',
            border: 'border-gold-primary',
            card: 'bg-gradient-to-br from-gold-light/10 to-white'
        }
    };

    const styles = themeStyles[theme];

    const plans = [
        {
            name: 'Mini Gold SIP',
            badge: 'Popular',
            range: '₹1,000 - ₹5,000',
            duration: '12 Months + 1 Bonus',
            features: [
                'Monthly price locked',
                'Purity upgrade 22K to 24K',
                'Flexible payment options',
                'Perfect for beginners'
            ],
            route: '/mini-gold-sip',
            color: 'from-blue-500 to-blue-600'
        },
        {
            name: 'Standard Gold SIP',
            badge: 'Best Value',
            range: '₹10,000 - ₹1,49,000',
            duration: '12 Months',
            features: [
                '10 to 149 grams investment',
                'Pay 11 months, get 12th free',
                '22K to 24K coin delivery',
                'Price locked at purchase'
            ],
            route: '/standard-gold-sip',
            color: 'from-purple-500 to-purple-600'
        },
        {
            name: 'Premium Gold SIP',
            badge: 'Premium',
            range: 'Above ₹1,50,000',
            duration: '11-12 Months',
            features: [
                '150+ grams investment',
                'Fixed Plan: 3% bonus',
                'Lowest price protection',
                'Priority customer service'
            ],
            route: '/premium-gold-sip',
            color: 'from-gold-accent to-gold-primary'
        }
    ];

    return (
        <section className={`${styles.bg} py-20`}>
            <div className="w-full px-4 lg:px-12">
                {/* Header */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-center mb-16"
                >
                    <motion.h2
                        className={`text-4xl md:text-5xl font-serif font-bold ${styles.text} mb-4`}
                        initial={{ opacity: 0, scale: 0.9 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.2 }}
                    >
                        Choose Your Gold SIP Plan
                    </motion.h2>
                    <motion.p
                        className="text-gray-600 text-lg font-sans max-w-2xl mx-auto"
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.3 }}
                    >
                        Start your journey to secure wealth with our flexible gold investment plans
                    </motion.p>
                </motion.div>

                {/* Plans Grid */}
                <div className="grid md:grid-cols-3 gap-8">
                    {plans.map((plan, index) => (
                        <motion.div
                            key={plan.name}
                            initial={{ opacity: 0, y: 50 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.2, duration: 0.6 }}
                            className="group relative"
                        >
                            {/* Video above each card */}
                            <div className="w-full h-64 bg-black mb-0 overflow-hidden">
                                {plan.name === 'Mini Gold SIP' && (
                                    <video src={miniGoldVideo} autoPlay loop muted className="w-full h-full object-cover" />
                                )}
                                {plan.name === 'Standard Gold SIP' && (
                                    <video src={goldBarsVideo} autoPlay loop muted className="w-full h-full object-cover" />
                                )}
                                {plan.name === 'Premium Gold SIP' && (
                                    <video src={nafaGoldCoinsAnimation} autoPlay loop muted className="w-full h-full object-cover" />
                                )}
                            </div>
                            <motion.div
                                className={`${styles.card} border-2 ${styles.border} p-8 shadow-lg relative overflow-hidden`}
                                whileHover={{ y: -10, boxShadow: '0 20px 40px rgba(184, 148, 44, 0.2)' }}
                                transition={{ type: "spring", stiffness: 300 }}
                            >
                                {/* Background Gradient Animation */}
                                <motion.div
                                    className={`absolute inset-0 bg-gradient-to-br ${plan.color} opacity-0 group-hover:opacity-5 transition-opacity duration-500`}
                                />

                                {/* Badge */}
                                <motion.div
                                    className={`inline-block px-4 py-2 rounded-full text-sm font-bold mb-6 bg-gradient-to-r ${plan.color} text-white shadow-lg`}
                                    animate={{ y: [0, -5, 0] }}
                                    transition={{ duration: 2, repeat: Infinity }}
                                >
                                    {plan.badge}
                                </motion.div>

                                {/* Plan Name */}
                                <h3 className={`text-3xl font-serif font-bold ${styles.text} mb-2`}>
                                    {plan.name}
                                </h3>

                                {/* Price Range */}
                                <p className={`text-2xl font-bold ${styles.accent} mb-2 font-sans`}>
                                    {plan.range}
                                </p>

                                {/* Duration */}
                                <p className="text-gray-600 font-sans mb-6">
                                    Duration: <strong>{plan.duration}</strong>
                                </p>

                                {/* Divider */}
                                <div className={`w-full h-px bg-gradient-to-r ${plan.color} mb-6`}></div>

                                {/* Features */}
                                <ul className="space-y-3 mb-8">
                                    {plan.features.map((feature, idx) => (
                                        <motion.li
                                            key={idx}
                                            initial={{ opacity: 0, x: -20 }}
                                            whileInView={{ opacity: 1, x: 0 }}
                                            viewport={{ once: true }}
                                            transition={{ delay: 0.4 + idx * 0.1 }}
                                            className="flex items-start gap-3"
                                        >
                                            <FiCheck className={`${styles.accent} text-xl mt-0.5 flex-shrink-0`} />
                                            <span className="text-gray-700 font-sans">{feature}</span>
                                        </motion.li>
                                    ))}
                                </ul>

                                {/* CTA Button */}
                                <motion.button
                                    onClick={() => navigate(plan.route)}
                                    className={`w-full ${styles.button} px-6 py-4 rounded-lg font-semibold text-lg flex items-center justify-center gap-2 font-sans relative overflow-hidden group`}
                                    whileHover={{ scale: 1.05 }}
                                    whileTap={{ scale: 0.95 }}
                                >
                                    <motion.span
                                        className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent"
                                        initial={{ x: '-100%' }}
                                        whileHover={{ x: '100%' }}
                                        transition={{ duration: 0.6 }}
                                    />
                                    <span className="relative z-10">View Details</span>
                                    <motion.span
                                        animate={{ x: [0, 5, 0] }}
                                        transition={{ duration: 1.5, repeat: Infinity }}
                                        className="relative z-10"
                                    >
                                        <FiArrowRight />
                                    </motion.span>
                                </motion.button>

                                {/* Decorative Corner */}
                                <motion.div
                                    className={`absolute -top-2 -right-2 w-20 h-20 bg-gradient-to-br ${plan.color} rounded-full blur-2xl opacity-20`}
                                    animate={{ scale: [1, 1.2, 1] }}
                                    transition={{ duration: 3, repeat: Infinity }}
                                />
                            </motion.div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default AllSIPPlans;
