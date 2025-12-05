import React, { useState, useEffect } from 'react';
import Icon from '../AppIcon';
import ProgressIndicator from './ProgressIndicator';
import ThemeToggle from './ThemeToggle';

const NavigationHeader = ({ 
  currentStep = 0, 
  totalSteps = 5, 
  onStepChange, 
  className = '' 
}) => {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleLogoClick = () => {
    window.location.href = '/landing-page';
  };

  return (
    <header 
      className={`fixed top-0 left-0 right-0 z-50 bg-background/95 backdrop-blur-sm border-b transition-all duration-300 ${
        isScrolled ? 'shadow-professional-md' : 'border-transparent'
      } ${className}`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo Section */}
          <div 
            className="flex items-center cursor-pointer group"
            onClick={handleLogoClick}
          >
            <div className="flex items-center space-x-3">
              <div className="relative">
                <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center group-hover:scale-105 transition-transform duration-150">
                  <Icon 
                    name="FileText" 
                    size={20} 
                    color="white" 
                    strokeWidth={2.5}
                  />
                </div>
                <div className="absolute -top-1 -right-1 w-3 h-3 bg-accent rounded-full opacity-80"></div>
              </div>
              <div className="hidden sm:block">
                <h1 className="text-xl font-semibold text-foreground group-hover:text-primary transition-colors duration-150">
                  Resume Booster
                </h1>
                <p className="text-xs text-muted-foreground -mt-1">
                  AI-Powered Enhancement
                </p>
              </div>
            </div>
          </div>

          {/* Progress Indicator - Center */}
          <div className="hidden md:flex flex-1 justify-center max-w-md mx-8">
            {currentStep > 0 && (
              <ProgressIndicator 
                currentStep={currentStep}
                totalSteps={totalSteps}
                onStepChange={onStepChange}
              />
            )}
          </div>

          {/* Mobile Progress - Simplified */}
          <div className="md:hidden flex items-center">
            {currentStep > 0 && (
              <div className="flex items-center space-x-2 text-sm text-muted-foreground">
                <span className="font-medium text-primary">
                  {currentStep}
                </span>
                <span>/</span>
                <span>{totalSteps}</span>
              </div>
            )}
          </div>

          {/* Theme Toggle */}
          <div className="flex items-center">
            <ThemeToggle />
          </div>
        </div>
      </div>
    </header>
  );
};

export default NavigationHeader;