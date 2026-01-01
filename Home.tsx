import Header from '@/components/Header';
import HeroSection from '@/components/HeroSection';
import ServicesSection from '@/components/ServicesSection';
import PortfolioSection from '@/components/PortfolioSection';
import VisualIdentitiesSection from '@/components/VisualIdentitiesSection';
import RequestProjectSection from '@/components/RequestProjectSection';
import Footer from '@/components/Footer';

/**
 * Design Philosophy: Modern Elegance with Dark Blue
 * 
 * This page embodies:
 * - Professional trust through dark blue (#0D2B5F) as primary color
 * - Vibrant accent with light blue (#41C0F0) for CTAs and highlights
 * - Clean, minimal interface with ample whitespace
 * - Smooth transitions and subtle hover effects
 * - Responsive design that works on all devices
 */
export default function Home() {
  return (
    <div className="min-h-screen flex flex-col bg-white">
      <Header />
      <main className="flex-1">
        <HeroSection />
        <ServicesSection />
        <VisualIdentitiesSection />
        <PortfolioSection />
        <RequestProjectSection />
      </main>
      <Footer />
    </div>
  );
}
