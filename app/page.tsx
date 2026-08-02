import Navbar from '@/components/real-estate/Navbar';
import Hero from '@/components/real-estate/Hero';
import Properties from '@/components/real-estate/Properties';
import Trust from '@/components/real-estate/Trust';
import LeadForm from '@/components/real-estate/LeadForm';
import Testimonials from '@/components/real-estate/Testimonials';
import Footer from '@/components/real-estate/Footer';
import ChatWidget from '@/components/real-estate/ChatWidget';

export default function RealEstatePage() {
  return (
    <main className="bg-[#FAF9F6] text-[#1C1C1C]">
      <Navbar />
      <Hero />
      <Properties />
      <Trust />
      <LeadForm />
      <Testimonials />
      <Footer />
      <ChatWidget />
    </main>
  );
}