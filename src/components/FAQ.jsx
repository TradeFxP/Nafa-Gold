import { useTheme } from '../context/ThemeContext';
import { motion, AnimatePresence } from 'framer-motion';
import { useState } from 'react';
import { FiPlus, FiMinus } from 'react-icons/fi';

const FAQ = () => {
    const { theme } = useTheme();
    const [activeIndex, setActiveIndex] = useState(null);

    const themeStyles = {
        mehrum: {
            bg: 'bg-gradient-to-br from-mehrum-light/20 to-white',
            text: 'text-mehrum-dark',
            accent: 'text-mehrum-primary',
            button: 'bg-mehrum-primary hover:bg-mehrum-dark text-white',
            border: 'border-mehrum-primary',
            activeBg: 'bg-mehrum-primary/10'
        },
        gold: {
            bg: 'bg-gradient-to-br from-gold-light/20 to-white',
            text: 'text-gold-primary',
            accent: 'text-gold-accent',
            button: 'bg-gold-primary hover:bg-gold-dark text-white',
            border: 'border-gold-primary',
            activeBg: 'bg-gold-primary/10'
        }
    };

    const styles = themeStyles[theme];

    const faqs = [
        {
            question: "What are the different gold savings SIP offered by NaFa Gold Reserves?",
            answer: "We offer three types of Gold SIP: Mini Gold SIP (₹1,000-₹5,000), Standard Gold SIP (₹10,000-₹1,49,000), and Premium Gold SIP (Above ₹1,50,000). Each plan is designed to suit different investment goals and budgets."
        },
        {
            question: "How does the fixed installment work?",
            answer: "The fixed installment plan allows you to select your total gold quantity, which is then divided into 12 equal monthly payments. The gold price is locked at the current market rate, protecting you from price fluctuations during the payment period."
        },
        {
            question: "Can I protect my investment against fluctuations in the gold market?",
            answer: "Yes! Our price locking feature ensures that once you start your SIP, the gold price remains fixed for your monthly purchases. Additionally, our Premium plans offer lowest price protection at maturity."
        },
        {
            question: "Do I get real gold at the end of my savings SIP?",
            answer: "Absolutely! You receive physical gold coins of 24K purity upon completion of your SIP. We also offer purity upgrades from 22K to 24K as part of our benefits package."
        },
        {
            question: "What if I can't make a payment on the due date?",
            answer: "We understand that circumstances can change. Contact our customer support team immediately at +91 1800-123-4567 or through our live chat (9:00 AM - 6:00 PM). We offer flexible payment options and grace periods based on your plan."
        }
    ];

    const toggleFAQ = (index) => {
        setActiveIndex(activeIndex === index ? null : index);
    };

    return (
        <section className={`${styles.bg} py-20 relative overflow-hidden`}>
            {/* Animated Background */}
            <motion.div
                className="absolute top-0 left-0 w-full h-full opacity-5"
                animate={{
                    backgroundPosition: ['0% 0%', '100% 100%'],
                }}
                transition={{
                    duration: 30,
                    repeat: Infinity,
                    repeatType: "reverse"
                }}
                style={{
                    backgroundImage: 'url("data:image/svg+xml,%3Csvg width="60" height="60" viewBox="0 0 60 60" xmlns="http://www.w3.org/2000/svg"%3E%3Cpath d="M30 30m-20 0a20,20 0 1,0 40,0a20,20 0 1,0 -40,0" fill="none" stroke="%23B8942C" stroke-width="0.5"/%3E%3C/svg%3E")',
                    backgroundSize: '60px 60px'
                }}
            />

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                <div className="grid lg:grid-cols-2 gap-12 items-center">
                    {/* Left Side - Image & Title */}
                    <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8 }}
                    >
                        <motion.h2
                            className={`text-5xl md:text-6xl font-serif font-bold ${styles.text} mb-8`}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.2 }}
                        >
                            FAQ's
                        </motion.h2>

                        <motion.div
                            className="relative rounded-2xl overflow-hidden shadow-2xl group"
                            whileHover={{ scale: 1.03 }}
                            transition={{ type: "spring", stiffness: 300 }}
                        >
                            <motion.img
                                src="https://cdn.fynd.com/v2/falling-surf-7c8bb8/fyprod/wrkr/company/2930/applications/66b053e90e1241add6171865/theme/pictures/free/resize-w:360/theme-image-1766064253157.jpeg?dpr=1"
                                alt="FAQ Gold Jewelry"
                                className="w-full h-auto object-cover transform group-hover:scale-110 transition-transform duration-700"
                            />
                            {/* Gradient Overlay */}
                            <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent"></div>

                            {/* Floating Question Mark */}
                            <motion.div
                                className={`absolute top-6 right-6 ${styles.button} w-16 h-16 rounded-full flex items-center justify-center text-3xl font-bold shadow-xl`}
                                animate={{
                                    y: [0, -10, 0],
                                    rotate: [0, 5, 0, -5, 0]
                                }}
                                transition={{ duration: 3, repeat: Infinity }}
                            >
                                ?
                            </motion.div>
                        </motion.div>

                        {/* Support Info */}
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.4 }}
                            className={`mt-6 p-6 rounded-xl ${styles.activeBg} border-2 ${styles.border}`}
                        >
                            <p className="text-gray-700 font-sans mb-2">
                                <strong>Still have questions?</strong>
                            </p>
                            <p className="text-sm text-gray-600 font-sans">
                                Our customer support team is available from <strong>9:00 AM to 6:00 PM</strong> via live chat on our website or call us at <strong className={styles.accent}>+91 1800-123-4567</strong>
                            </p>
                        </motion.div>
                    </motion.div>

                    {/* Right Side - FAQ List */}
                    <motion.div
                        initial={{ opacity: 0, x: 50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8 }}
                        className="space-y-4"
                    >
                        {faqs.map((faq, index) => (
                            <motion.div
                                key={index}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: index * 0.1 }}
                                className={`border-2 rounded-xl overflow-hidden transition-all ${activeIndex === index
                                        ? `${styles.border} ${styles.activeBg}`
                                        : 'border-gray-200 bg-white'
                                    }`}
                            >
                                <motion.button
                                    onClick={() => toggleFAQ(index)}
                                    className="w-full p-6 text-left flex justify-between items-start gap-4 hover:bg-gray-50/50 transition-colors"
                                    whileHover={{ x: 5 }}
                                >
                                    <span className={`font-semibold text-lg font-sans ${activeIndex === index ? styles.accent : 'text-gray-800'}`}>
                                        {faq.question}
                                    </span>
                                    <motion.div
                                        animate={{ rotate: activeIndex === index ? 180 : 0 }}
                                        transition={{ duration: 0.3 }}
                                        className={`flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center ${activeIndex === index ? styles.button : 'bg-gray-200 text-gray-600'
                                            }`}
                                    >
                                        {activeIndex === index ? <FiMinus /> : <FiPlus />}
                                    </motion.div>
                                </motion.button>

                                <AnimatePresence>
                                    {activeIndex === index && (
                                        <motion.div
                                            initial={{ height: 0, opacity: 0 }}
                                            animate={{ height: 'auto', opacity: 1 }}
                                            exit={{ height: 0, opacity: 0 }}
                                            transition={{ duration: 0.3 }}
                                            className="overflow-hidden"
                                        >
                                            <div className="px-6 pb-6 text-gray-600 font-sans leading-relaxed">
                                                {faq.answer}
                                            </div>
                                        </motion.div>
                                    )}
                                </AnimatePresence>
                            </motion.div>
                        ))}
                    </motion.div>
                </div>
            </div>
        </section>
    );
};

export default FAQ;
