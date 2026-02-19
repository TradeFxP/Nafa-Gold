import { useTheme } from '../context/ThemeContext';
import { motion } from 'framer-motion';
import { FiUserPlus, FiDollarSign, FiTrendingUp, FiGift } from 'react-icons/fi';

const HowItWorks = () => {
    const { theme } = useTheme();

    const themeStyles = {
        mehrum: {
            bg: 'bg-gradient-to-br from-white to-mehrum-light/10',
            text: 'text-mehrum-dark',
            accent: 'text-mehrum-primary',
            button: 'bg-mehrum-primary',
            line: 'bg-mehrum-primary'
        },
        gold: {
            bg: 'bg-gradient-to-br from-white to-gold-light/10',
            text: 'text-gold-primary',
            accent: 'text-gold-accent',
            button: 'bg-gold-primary',
            line: 'bg-gold-accent'
        }
    };

    const styles = themeStyles[theme];

    const steps = [
        {
            number: '01',
            icon: FiUserPlus,
            title: 'Choose Your Plan',
            description: 'Select from Mini, Standard, or Premium Gold SIP based on your investment goals and budget.',
            color: 'from-blue-400 to-blue-600'
        },
        {
            number: '02',
            icon: FiDollarSign,
            title: 'Start Investing',
            description: 'Make your monthly payments and watch your gold accumulate with locked prices for maximum savings.',
            color: 'from-purple-400 to-purple-600'
        },
        {
            number: '03',
            icon: FiTrendingUp,
            title: 'Track Progress',
            description: 'Monitor your investment growth through our dashboard and receive monthly updates on your portfolio.',
            color: 'from-pink-400 to-pink-600'
        },
        {
            number: '04',
            icon: FiGift,
            title: 'Receive Gold',
            description: 'Get your 24K pure gold coins delivered with bonus benefits and purity upgrades at maturity.',
            color: 'from-gold-accent to-gold-primary'
        }
    ];

    return (
        <section className={`${styles.bg} py-20 relative overflow-hidden`}>
            {/* Animated Background Shapes */}
            <motion.div
                className="absolute top-20 left-10 w-64 h-64 bg-gold-accent/10 rounded-full blur-3xl"
                animate={{
                    scale: [1, 1.2, 1],
                    x: [0, 50, 0],
                    y: [0, 30, 0]
                }}
                transition={{
                    duration: 10,
                    repeat: Infinity
                }}
            />
            <motion.div
                className="absolute bottom-20 right-10 w-96 h-96 bg-gold-primary/10 rounded-full blur-3xl"
                animate={{
                    scale: [1, 1.3, 1],
                    x: [0, -50, 0],
                    y: [0, -30, 0]
                }}
                transition={{
                    duration: 12,
                    repeat: Infinity
                }}
            />

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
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
                        How It Works
                    </motion.h2>
                    <motion.p
                        className="text-gray-600 text-lg font-sans max-w-2xl mx-auto"
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.3 }}
                    >
                        Simple steps to start your gold investment journey
                    </motion.p>
                </motion.div>

                {/* Steps */}
                <div className="relative">
                    {/* Connecting Line */}
                    <div className="hidden md:block absolute top-1/2 left-0 right-0 h-1 -translate-y-1/2">
                        <motion.div
                            className={`h-full ${styles.line} opacity-20`}
                            initial={{ scaleX: 0 }}
                            whileInView={{ scaleX: 1 }}
                            viewport={{ once: true }}
                            transition={{ duration: 1, delay: 0.5 }}
                            style={{ transformOrigin: 'left' }}
                        />
                    </div>

                    <div className="grid md:grid-cols-4 gap-8 relative">
                        {steps.map((step, index) => (
                            <motion.div
                                key={step.number}
                                initial={{ opacity: 0, y: 50 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: index * 0.2, duration: 0.6 }}
                                className="relative"
                            >
                                <motion.div
                                    className="bg-white rounded-2xl p-6 shadow-lg border-2 border-gray-100 h-full relative overflow-hidden group"
                                    whileHover={{ y: -10, boxShadow: '0 20px 40px rgba(184, 148, 44, 0.15)' }}
                                    transition={{ type: "spring", stiffness: 300 }}
                                >
                                    {/* Background Gradient on Hover */}
                                    <motion.div
                                        className={`absolute inset-0 bg-gradient-to-br ${step.color} opacity-0 group-hover:opacity-5 transition-opacity duration-500`}
                                    />

                                    {/* Step Number */}
                                    <motion.div
                                        className={`absolute -top-4 -right-4 text-8xl font-bold opacity-5 group-hover:opacity-10 transition-opacity`}
                                        style={{
                                            backgroundImage: `linear-gradient(135deg, ${step.color.split(' ')[1]}, ${step.color.split(' ')[3]})`,
                                            WebkitBackgroundClip: 'text',
                                            WebkitTextFillColor: 'transparent'
                                        }}
                                    >
                                        {step.number}
                                    </motion.div>

                                    {/* Icon */}
                                    <motion.div
                                        className={`w-16 h-16 rounded-full bg-gradient-to-br ${step.color} flex items-center justify-center text-white mb-6 relative z-10`}
                                        whileHover={{ rotate: 360, scale: 1.1 }}
                                        transition={{ duration: 0.6 }}
                                    >
                                        <step.icon className="text-2xl" />
                                    </motion.div>

                                    {/* Content */}
                                    <h3 className={`text-xl font-serif font-bold ${styles.text} mb-3 relative z-10`}>
                                        {step.title}
                                    </h3>
                                    <p className="text-gray-600 font-sans leading-relaxed relative z-10">
                                        {step.description}
                                    </p>

                                    {/* Decorative Element */}
                                    <motion.div
                                        className={`absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r ${step.color}`}
                                        initial={{ scaleX: 0 }}
                                        whileInView={{ scaleX: 1 }}
                                        viewport={{ once: true }}
                                        transition={{ delay: 0.5 + index * 0.1 }}
                                    />
                                </motion.div>

                                {/* Arrow Between Steps (Desktop) */}
                                {index < steps.length - 1 && (
                                    <motion.div
                                        className="hidden md:block absolute top-1/2 -right-4 z-20"
                                        initial={{ opacity: 0, x: -10 }}
                                        whileInView={{ opacity: 1, x: 0 }}
                                        viewport={{ once: true }}
                                        transition={{ delay: 0.7 + index * 0.2 }}
                                    >
                                        <motion.div
                                            animate={{ x: [0, 5, 0] }}
                                            transition={{ duration: 1.5, repeat: Infinity }}
                                            className={`text-3xl ${styles.accent}`}
                                        >
                                            →
                                        </motion.div>
                                    </motion.div>
                                )}
                            </motion.div>
                        ))}
                    </div>
                </div>

                {/* CTA */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 1 }}
                    className="text-center mt-16"
                >
                    <motion.button
                        className={`${styles.button} text-white px-10 py-4 rounded-lg font-semibold text-lg inline-flex items-center gap-3 font-sans relative overflow-hidden shadow-xl`}
                        whileHover={{ scale: 1.05, boxShadow: "0 10px 30px rgba(184, 148, 44, 0.4)" }}
                        whileTap={{ scale: 0.95 }}
                    >
                        <motion.span
                            className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent"
                            initial={{ x: '-100%' }}
                            whileHover={{ x: '100%' }}
                            transition={{ duration: 0.6 }}
                        />
                        <span className="relative z-10">Start Your Investment Today</span>
                    </motion.button>
                </motion.div>
            </div>
        </section>
    );
};

export default HowItWorks;
