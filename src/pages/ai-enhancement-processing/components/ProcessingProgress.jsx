import React from 'react';
import Icon from '../../../components/AppIcon';

const ProcessingProgress = ({ 
  progress = 0, 
  currentStage = 'Initializing...', 
  isComplete = false 
}) => {
  const circumference = 2 * Math.PI * 45;
  const strokeDashoffset = circumference - (progress / 100) * circumference;

  return (
    <div className="flex flex-col items-center space-y-6">
      {/* Progress Circle */}
      <div className="relative w-32 h-32 md:w-40 md:h-40">
        {/* Background Circle */}
        <svg
          className="w-full h-full transform -rotate-90"
          viewBox="0 0 100 100"
        >
          <circle
            cx="50"
            cy="50"
            r="45"
            stroke="var(--color-muted)"
            strokeWidth="8"
            fill="none"
            className="opacity-20"
          />
          {/* Progress Circle */}
          <circle
            cx="50"
            cy="50"
            r="45"
            stroke="var(--color-primary)"
            strokeWidth="8"
            fill="none"
            strokeDasharray={circumference}
            strokeDashoffset={strokeDashoffset}
            strokeLinecap="round"
            className="transition-all duration-500 ease-out"
            style={{
              filter: 'drop-shadow(0 0 6px rgba(30, 64, 175, 0.3))'
            }}
          />
        </svg>
        
        {/* Center Content */}
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          {isComplete ? (
            <div className="flex items-center justify-center w-12 h-12 bg-success rounded-full animate-scale-in">
              <Icon name="Check" size={24} color="white" strokeWidth={3} />
            </div>
          ) : (
            <>
              <div className="text-2xl md:text-3xl font-bold text-primary">
                {Math.round(progress)}%
              </div>
              <div className="w-8 h-8 mt-2">
                <div className="w-full h-full border-2 border-primary border-t-transparent rounded-full animate-spin" />
              </div>
            </>
          )}
        </div>
      </div>

      {/* Status Text */}
      <div className="text-center space-y-2">
        <h3 className="text-lg md:text-xl font-semibold text-foreground">
          {isComplete ? 'Enhancement Complete!' : 'Enhancing Your Resume'}
        </h3>
        <p className="text-sm md:text-base text-muted-foreground max-w-md">
          {currentStage}
        </p>
      </div>
    </div>
  );
};

export default ProcessingProgress;