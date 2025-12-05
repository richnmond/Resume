import React from 'react';
import { useNavigate } from 'react-router-dom';
import NavigationHeader from '../../components/ui/NavigationHeader';
import HeroSection from './components/HeroSection';
import FeatureCards from './components/FeatureCards';
import TestimonialsSection from './components/TestimonialsSection';
import CTASection from './components/CTASection';
import Footer from './components/Footer';

const LandingPage = () => {
  const navigate = useNavigate();

  const handleGetStarted = () => {
    navigate('/resume-builder-form');
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Navigation Header */}
      <NavigationHeader 
        currentStep={0}
        className="bg-background/95"
        onStepChange={() => {}}
      />

      {/* Main Content */}
      <main>
        {/* Hero Section */}
        <HeroSection onGetStarted={handleGetStarted} />

        {/* Feature Cards Section */}
        <FeatureCards />

        {/* Testimonials Section */}
        <TestimonialsSection />

        {/* Final CTA Section */}
        <CTASection onGetStarted={handleGetStarted} />
      </main>

      {/* Footer */}
      <Footer />
    </div>
  );
};

export default LandingPage;