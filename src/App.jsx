import React, { useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import AboutUs from './components/AboutUs';
import ServicesSection from './components/ServicesSection';
import PricingSection from './components/PricingSection';
import GallerySection from './components/GallerySection';
import WhyChooseUs from './components/WhyChooseUs';
import TestimonialsSection from './components/TestimonialsSection';
import BookingSection from './components/BookingSection';
import BookingModal from './components/BookingModal';
import LocationSection from './components/LocationSection';
import FaqSection from './components/FaqSection';
import Footer from './components/Footer';
import FloatingCTA from './components/FloatingCTA';

export default function App() {
  const [isBookingOpen, setIsBookingOpen] = useState(false);
  const [selectedInitialService, setSelectedInitialService] = useState(null);

  const handleOpenBooking = (serviceOrPackage = null) => {
    setSelectedInitialService(serviceOrPackage);
    setIsBookingOpen(true);
  };

  const handleCloseBooking = () => {
    setIsBookingOpen(false);
    setSelectedInitialService(null);
  };

  return (
    <div className="min-h-screen bg-[#FDFBF7] text-stone-900 flex flex-col font-sans selection:bg-[#C5A059]/20 selection:text-[#8C6827]">
      {/* Navbar */}
      <Navbar onOpenBooking={handleOpenBooking} />

      {/* Main Content Sections */}
      <main className="flex-grow">
        {/* 1. Hero Section */}
        <Hero onOpenBooking={handleOpenBooking} />

        {/* 2. About Us Section */}
        <AboutUs />

        {/* 3. Services Menu Section */}
        <ServicesSection onBookService={handleOpenBooking} />

        {/* 4. Pricing & Packages Section */}
        <PricingSection
          onBookPackage={handleOpenBooking}
          onBookService={handleOpenBooking}
        />

        {/* 5. Visual Gallery Section */}
        <GallerySection />

        {/* 6. Why Choose Us Section */}
        <WhyChooseUs />

        {/* 7. Client Testimonials & Reviews Section */}
        <TestimonialsSection />

        {/* 8. Appointment Booking Section */}
        <BookingSection />

        {/* 9. Location & Contact Section */}
        <LocationSection />

        {/* 10. Frequently Asked Questions Section */}
        <FaqSection />
      </main>

      {/* Footer */}
      <Footer onOpenBooking={handleOpenBooking} />

      {/* Popup Appointment Modal */}
      <BookingModal
        isOpen={isBookingOpen}
        onClose={handleCloseBooking}
        selectedInitialService={selectedInitialService}
      />

      {/* Floating WhatsApp & Sticky Mobile Bar */}
      <FloatingCTA onOpenBooking={handleOpenBooking} />
    </div>
  );
}
