import React from 'react';
import Button from '../../../components/ui/Button';
import Icon from '../../../components/AppIcon';

const CTASection = ({ onGetStarted }) => {
  const features = [
    "AI-powered content enhancement",
    "ATS optimization included", 
    "Multiple professional templates",
    "Instant PDF export",
    "No credit card required"
  ];

  return (
    <section className="py-16 lg:py-24 bg-gradient-to-r from-primary to-accent relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-0 left-0 w-full h-full bg-[url('data:image/svg+xml,%3Csvg%20width%3D%2260%22%20height%3D%2260%22%20viewBox%3D%220%200%2060%2060%22%20xmlns%3D%22http%3A//www.w3.org/2000/svg%22%3E%3Cg%20fill%3D%22none%22%20fill-rule%3D%22evenodd%22%3E%3Cg%20fill%3D%22%23ffffff%22%20fill-opacity%3D%220.1%22%3E%3Ccircle%20cx%3D%2230%22%20cy%3D%2230%22%20r%3D%222%22/%3E%3C/g%3E%3C/g%3E%3C/svg%3E')]"></div>
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          {/* Headline */}
          <h2 className="text-3xl lg:text-4xl font-bold text-white mb-4">
            Ready to Transform Your Career?
          </h2>
          
          <p className="text-xl text-white/90 mb-8 max-w-2xl mx-auto">
            Join thousands of professionals who have boosted their careers with AI-enhanced resumes
          </p>

          {/* Feature List */}
          <div className="flex flex-wrap justify-center gap-4 mb-10">
            {features.map((feature, index) => (
              <div
                key={index}
                className="flex items-center bg-white/10 backdrop-blur-sm rounded-full px-4 py-2 text-white text-sm"
              >
                <Icon name="Check" size={16} className="mr-2 flex-shrink-0" />
                {feature}
              </div>
            ))}
          </div>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-8">
            <Button
              variant="secondary"
              size="lg"
              onClick={onGetStarted}
              iconName="ArrowRight"
              iconPosition="right"
              className="min-w-[220px] bg-white text-primary hover:bg-white/90 shadow-professional-lg"
            >
              Start Building Now
            </Button>
            
            <Button
              variant="ghost"
              size="lg"
              className="min-w-[180px] text-white border-white/30 hover:bg-white/10"
            >
              <Icon name="MessageCircle" size={18} className="mr-2" />
              Contact Sales
            </Button>
          </div>

          {/* Trust Indicators */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-6 text-sm text-white/80">
            <div className="flex items-center">
              <Icon name="Users" size={16} className="mr-2" />
              10,000+ Happy Users
            </div>
            <div className="flex items-center">
              <Icon name="Star" size={16} className="mr-2 fill-current" />
              4.9/5 Average Rating
            </div>
            <div className="flex items-center">
              <Icon name="Zap" size={16} className="mr-2" />
              5-Minute Setup
            </div>
          </div>
        </div>
      </div>

      {/* Floating Elements */}
      <div className="absolute top-8 left-8 hidden lg:block animate-pulse-subtle">
        <div className="w-20 h-20 bg-white/10 rounded-full flex items-center justify-center backdrop-blur-sm">
          <Icon name="FileText" size={32} className="text-white" />
        </div>
      </div>
      
      <div className="absolute bottom-8 right-8 hidden lg:block animate-pulse-subtle" style={{ animationDelay: '1.5s' }}>
        <div className="w-16 h-16 bg-white/10 rounded-lg flex items-center justify-center backdrop-blur-sm">
          <Icon name="Download" size={24} className="text-white" />
        </div>
      </div>
    </section>
  );
};

export default CTASection;