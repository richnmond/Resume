import React from 'react';
import Icon from '../AppIcon';

const ProgressIndicator = ({ 
  currentStep = 1, 
  totalSteps = 5, 
  onStepChange,
  className = '' 
}) => {
  const steps = [
    { id: 1, label: 'Build Resume', icon: 'Edit3', path: '/resume-builder-form' },
    { id: 2, label: 'AI Enhancement', icon: 'Zap', path: '/ai-enhancement-processing' },
    { id: 3, label: 'Review', icon: 'Eye', path: '/enhanced-resume-review' },
    { id: 4, label: 'Template', icon: 'Layout', path: '/template-selection' },
    { id: 5, label: 'Export', icon: 'Download', path: '/final-export-dashboard' }
  ];

  const progressPercentage = ((currentStep - 1) / (totalSteps - 1)) * 100;

  const handleStepClick = (step) => {
    // Only allow navigation to completed steps or current step
    if (step?.id <= currentStep && onStepChange) {
      onStepChange(step?.id, step?.path);
    }
  };

  return (
    <div className={`flex items-center space-x-1 ${className}`}>
      {/* Progress Bar Background */}
      <div className="hidden lg:flex items-center space-x-4 relative">
        <div className="absolute top-1/2 left-0 right-0 h-0.5 bg-muted -translate-y-1/2 -z-10">
          <div 
            className="h-full bg-primary transition-all duration-500 ease-out"
            style={{ width: `${progressPercentage}%` }}
          />
        </div>

        {steps?.map((step, index) => {
          const isCompleted = step?.id < currentStep;
          const isCurrent = step?.id === currentStep;
          const isAccessible = step?.id <= currentStep;

          return (
            <div
              key={step?.id}
              className={`flex flex-col items-center cursor-pointer group ${
                isAccessible ? 'hover:scale-105' : 'cursor-not-allowed opacity-50'
              } transition-all duration-150`}
              onClick={() => handleStepClick(step)}
            >
              {/* Step Circle */}
              <div
                className={`w-8 h-8 rounded-full flex items-center justify-center border-2 transition-all duration-300 ${
                  isCompleted
                    ? 'bg-primary border-primary text-primary-foreground'
                    : isCurrent
                    ? 'bg-background border-primary text-primary shadow-professional-sm'
                    : 'bg-background border-muted text-muted-foreground'
                }`}
              >
                {isCompleted ? (
                  <Icon name="Check" size={16} strokeWidth={2.5} />
                ) : (
                  <Icon name={step?.icon} size={16} strokeWidth={2} />
                )}
              </div>
              {/* Step Label */}
              <span
                className={`text-xs font-medium mt-1 transition-colors duration-150 ${
                  isCurrent
                    ? 'text-primary'
                    : isCompleted
                    ? 'text-foreground'
                    : 'text-muted-foreground'
                }`}
              >
                {step?.label}
              </span>
            </div>
          );
        })}
      </div>
      {/* Simplified Progress for Medium Screens */}
      <div className="lg:hidden flex items-center space-x-3">
        {steps?.slice(0, 3)?.map((step, index) => {
          const isCompleted = step?.id < currentStep;
          const isCurrent = step?.id === currentStep;
          const isAccessible = step?.id <= currentStep;

          return (
            <div
              key={step?.id}
              className={`w-6 h-6 rounded-full flex items-center justify-center border transition-all duration-200 ${
                isCompleted
                  ? 'bg-primary border-primary'
                  : isCurrent
                  ? 'bg-background border-primary' :'bg-background border-muted'
              } ${isAccessible ? 'cursor-pointer hover:scale-110' : 'cursor-not-allowed opacity-50'}`}
              onClick={() => handleStepClick(step)}
            >
              {isCompleted ? (
                <Icon name="Check" size={12} color="white" strokeWidth={3} />
              ) : isCurrent ? (
                <div className="w-2 h-2 bg-primary rounded-full" />
              ) : (
                <div className="w-1.5 h-1.5 bg-muted-foreground rounded-full" />
              )}
            </div>
          );
        })}
        
        {currentStep > 3 && (
          <>
            <div className="w-1 h-1 bg-muted-foreground rounded-full" />
            <div className="w-1 h-1 bg-muted-foreground rounded-full" />
            <div className="w-1 h-1 bg-muted-foreground rounded-full" />
          </>
        )}
      </div>
    </div>
  );
};

export default ProgressIndicator;