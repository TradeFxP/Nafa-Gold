import { useTheme } from './context/ThemeContext'
import { Routes, Route } from 'react-router-dom'
import Header from './components/Header'
import Hero from './components/Hero'
import Footer from './components/Footer'
import AnnouncementBar from './components/AnnouncementBar'
import ShopByCategory from './components/ShopByCategory'
import AllSIPPlans from './components/AllSIPPlans'
import HowItWorks from './components/HowItWorks'
import FeaturedCollections from './components/FeaturedCollections'
import FAQ from './components/FAQ'
import MiniGoldSIP from './components/MiniGoldSIP'
import StandardGoldSIP from './components/StandardGoldSIP'
import PremiumGoldSIP from './components/PremiumGoldSIP'

function App() {
  const { theme, colors } = useTheme();

  return (
    <div
      className="min-h-screen transition-colors duration-500"
      style={{
        backgroundColor: colors.bg,
        color: colors.text
      }}
    >
      <AnnouncementBar />
      <Header />

      <Routes>
        {/* Home Page - All Sections */}
        <Route path="/" element={
          <>
            <Hero />
            <ShopByCategory />
            <AllSIPPlans />
            <HowItWorks />
            <FeaturedCollections />
            <FAQ />
          </>
        } />

        {/* Mini Gold SIP Page */}
        <Route path="/mini-gold-sip" element={<MiniGoldSIP />} />

        {/* Standard Gold SIP Page */}
        <Route path="/standard-gold-sip" element={<StandardGoldSIP />} />

        {/* Premium Gold SIP Page */}
        <Route path="/premium-gold-sip" element={<PremiumGoldSIP />} />
      </Routes>

      <Footer />
    </div>
  )
}

export default App
