
import { useTheme } from '../context/ThemeContext';
import { motion, AnimatePresence } from 'framer-motion';
import { FiArrowRight, FiGift, FiHeart, FiStar } from 'react-icons/fi';
import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import miniGoldVideo from '../assets/videos/NAFA GOLD COIN 002.mp4';
import nafaGoldTextVideo from '../assets/videos/nafaGoldTextVideo';
import goldBarsVideo from '../assets/videos/goldBarsVideo';
import nafaGoldCoinsAnimation from '../assets/videos/nafaGoldCoinsAnimation';

const Hero = () => {
  const { theme } = useTheme();
  const [currentSlide, setCurrentSlide] = useState(0);
  const navigate = useNavigate();

  const sipSlides = [
    {
      id: 1,
      title: 'Mini Gold SIP',
      range: '₹1,000 to ₹5,000',
      description: 'Start your gold investment journey with small monthly contributions',
      features: ['Monthly price locked fixed', 'Purity upgrade 22K to 24K', '12 Months + 1 Bonus'],
      video: miniGoldVideo,
      route: '/mini-gold-sip'
    },
    {
      id: 2,
      title: 'Standard Gold SIP',
      range: '₹10,000 to ₹1,49,000',
      description: 'Build substantial gold reserves with regular investments',
      features: ['10 to 149 grams investment', 'Pay 11 months, get 12th free', '22K to 24K coin'],
      video: nafaGoldCoinsAnimation,
      route: '/standard-gold-sip'
    },
    {
      id: 3,
      title: 'Premium Gold SIP',
      range: 'Above ₹1,50,000',
      description: 'Accelerate your wealth creation with premium gold investments',
      features: ['150+ grams investment', 'Fixed Plan: 3% bonus', 'Lowest price protection'],
      video: goldBarsVideo,
      route: '/premium-gold-sip'
    }
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % sipSlides.length);
    }, 10000); // 10 seconds
    return () => clearInterval(timer);
  }, [sipSlides.length]);

  const handlePlanClick = (route) => {
    navigate(route);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const themeStyles = {
    mehrum: {
      bg: 'bg-gradient-to-br from-mehrum-light via-mehrum-bg to-white',
      primary: 'bg-mehrum-primary',
      text: 'text-mehrum-dark',
      subtext: 'text-gray-700',
      button: 'bg-mehrum-primary hover:bg-mehrum-dark text-white',
      box: 'bg-mehrum-primary/10 border-mehrum-primary',
      accent: 'text-mehrum-primary',
      indicator: 'bg-mehrum-primary',
      inactiveIndicator: 'bg-mehrum-primary/30',
      sliderBg: 'bg-mehrum-primary/5',
      sliderBorder: 'border-mehrum-primary'
    },
    gold: {
      bg: 'bg-gradient-to-br from-gold-light via-white to-gold-light/20',
      primary: 'bg-gold-primary',
      text: 'text-gold-primary',
      subtext: 'text-gold-primary/80',
      button: 'bg-gold-primary hover:bg-gold-dark text-white',
      box: 'bg-gold-primary/10 border-gold-primary',
      accent: 'text-gold-accent',
      indicator: 'bg-gold-primary',
      inactiveIndicator: 'bg-gold-primary/30',
      sliderBg: 'bg-gold-primary/5',
      sliderBorder: 'border-gold-primary'
    }
  };

  const styles = themeStyles[theme];

  return (
    <>
      <section className={`${styles.sliderBg} theme-transition`}>
        <div className="w-full px-0">
          <div className="relative overflow-hidden">
            <AnimatePresence mode="wait">
              <motion.div key={currentSlide} initial={{ opacity: 0, x: 100 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -100 }} transition={{ duration: 0.7 }} className="w-full">
                <div className="bg-gradient-to-br from-gold-light/40 via-white/80 to-gold-primary/10 shadow-2xl overflow-hidden">
                  <div className="grid md:grid-cols-2 gap-0">
                    <motion.div initial={{ opacity: 0, x: -50 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.2, duration: 0.6 }} className="p-8 md:p-12 flex flex-col justify-center bg-gradient-to-br from-gold-light/30 via-white/80 to-gold-primary/10">
                      <motion.div initial={{ scale: 0.8, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ delay: 0.3 }} className={`inline-block px-4 py-2 ${styles.box} ${styles.accent} rounded-full text-sm font-semibold mb-4 w-fit border-2`}>Plan {sipSlides[currentSlide].id} of 3</motion.div>
                      <motion.h3 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }} className={`text-3xl md:text-5xl font-serif font-bold ${styles.text} mb-4`}>{sipSlides[currentSlide].title}</motion.h3>
                      <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5 }} className={`text-2xl md:text-3xl font-bold ${styles.accent} mb-6 font-sans`}>{sipSlides[currentSlide].range}</motion.p>
                      <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.6 }} className="text-gray-600 text-lg mb-8 font-sans leading-relaxed">{sipSlides[currentSlide].description}</motion.p>
                      <ul className="space-y-4 mb-8">
                        {sipSlides[currentSlide].features.map((feature, index) => (
                          <motion.li key={index} initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.7 + index * 0.1 }} className="flex items-center gap-3">
                            <div className={`w-3 h-3 rounded-full ${styles.indicator}`}></div>
                            <span className="text-gray-700 font-sans text-lg">{feature}</span>
                          </motion.li>
                        ))}
                      </ul>
                      <motion.button
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 1 }}
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        onClick={() => handlePlanClick(sipSlides[currentSlide].route)}
                        className={`${styles.button} px-8 py-4 rounded-lg font-semibold flex items-center gap-2 w-fit transition-all font-sans text-lg`}
                      >
                        View Details<FiArrowRight className="w-5 h-5" />
                      </motion.button>
                    </motion.div>
                    <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.3, duration: 0.6 }} className="relative h-full min-h-[400px] md:min-h-[600px] overflow-hidden">
                      {sipSlides[currentSlide].video ? (
                        <video key={sipSlides[currentSlide].id} controls autoPlay loop muted className="w-full h-full object-cover">
                          <source src={sipSlides[currentSlide].video} type="video/mp4" />
                          Your browser does not support the video tag.
                        </video>
                      ) : (
                        <motion.img key={sipSlides[currentSlide].id} initial={{ scale: 1.1, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ duration: 0.7 }} src={sipSlides[currentSlide].image} alt={sipSlides[currentSlide].title} className="w-full h-full object-cover" />
                      )}
                      <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent"></div>
                    </motion.div>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </section>
    </>
  );
}

export default Hero;
