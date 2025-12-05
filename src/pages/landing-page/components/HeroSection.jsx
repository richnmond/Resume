import React from 'react';
import Button from '../../../components/ui/Button';
import Icon from '../../../components/AppIcon';

const HeroSection = ({ onGetStarted }) => {
  return (
    <section className="relative bg-gradient-to-br from-background via-background to-muted/30 pt-24 pb-16 lg:pt-32 lg:pb-24 overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-20 left-10 w-72 h-72 bg-primary rounded-full blur-3xl"></div>
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-accent rounded-full blur-3xl"></div>
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          {/* Badge */}
          <div className="inline-flex items-center px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-medium mb-6 animate-fade-in-stagger">
            <Icon name="Zap" size={16} className="mr-2" />
            AI-Powered Resume Enhancement
          </div>

          {/* Main Headline */}
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-foreground mb-6 leading-tight">
            Boost Your Resume.
            <br />
            <span className="text-primary">Get Hired Faster.</span>
          </h1>

          {/* Subheadline */}
          <p className="text-lg sm:text-xl text-muted-foreground mb-8 max-w-3xl mx-auto leading-relaxed">
            Transform your existing resume into an ATS-optimized, professionally written document that stands out to recruiters and increases your hiring chances with AI-enhanced content.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-12">
            <Button
              variant="default"
              size="lg"
              onClick={onGetStarted}
              iconName="ArrowRight"
              iconPosition="right"
              className="min-w-[200px] shadow-professional-lg hover:shadow-professional-md transition-all duration-300"
            >
              Get Started Free
            </Button>
            
            <Button
              variant="outline"
              size="lg"
              className="min-w-[180px] group"
            >
              <Icon name="Play" size={18} className="mr-2 group-hover:scale-110 transition-transform" />
              Watch Demo
            </Button>
          </div>

          {/* Trust Indicators */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-6 text-sm text-muted-foreground">
            <div className="flex items-center">
              <Icon name="Shield" size={16} className="mr-2 text-success" />
              SSL Secured
            </div>
            <div className="flex items-center">
              <Icon name="Users" size={16} className="mr-2 text-primary" />
              10,000+ Resumes Enhanced
            </div>
            <div className="flex items-center">
              <Icon name="Star" size={16} className="mr-2 text-warning fill-current" />
              4.9/5 User Rating
            </div>
          </div>
        </div>
      </div>

      {/* Floating Elements */}
      <div className="absolute top-1/4 left-4 hidden lg:block animate-pulse-subtle">
        <div className="w-16 h-16 bg-primary/10 rounded-lg flex items-center justify-center">
          <Icon name="FileText" size={24} className="text-primary" />
        </div>
      </div>
      
      <div className="absolute top-1/3 right-8 hidden lg:block animate-pulse-subtle" style={{ animationDelay: '1s' }}>
        <div className="w-12 h-12 bg-accent/10 rounded-full flex items-center justify-center">
          <Icon name="Zap" size={20} className="text-accent" />
        </div>
      </div>
    </section>
  );
};

export default HeroSection;