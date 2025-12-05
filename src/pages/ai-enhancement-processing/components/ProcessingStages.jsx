import React from 'react';
import Icon from '../../../components/AppIcon';

const ProcessingStages = ({ currentStageIndex = 0, isComplete = false }) => {
  const stages = [
    {
      id: 1,
      title: 'Analyzing Content',
      description: 'Reading and understanding your resume structure',
      icon: 'FileText',
      duration: '10-15 seconds'
    },
    {
      id: 2,
      title: 'ATS Optimization',
      description: 'Adding relevant keywords and formatting for ATS systems',
      icon: 'Search',
      duration: '15-20 seconds'
    },
    {
      id: 3,
      title: 'Professional Enhancement',
      description: 'Improving language, tone, and professional presentation',
      icon: 'Zap',
      duration: '20-25 seconds'
    },
    {
      id: 4,
      title: 'Final Review',
      description: 'Quality checking and formatting optimization',
      icon: 'Eye',
      duration: '5-10 seconds'
    }
  ];

  return (
    <div className="w-full max-w-2xl">
      {/* Desktop Layout */}
      <div className="hidden md:block">
        <div className="relative">
          {/* Progress Line */}
          <div className="absolute top-6 left-0 right-0 h-0.5 bg-muted">
            <div 
              className="h-full bg-primary transition-all duration-1000 ease-out"
              style={{ 
                width: isComplete ? '100%' : `${(currentStageIndex / (stages?.length - 1)) * 100}%` 
              }}
            />
          </div>

          {/* Stages */}
          <div className="grid grid-cols-4 gap-4">
            {stages?.map((stage, index) => {
              const isActive = index === currentStageIndex;
              const isCompleted = index < currentStageIndex || isComplete;
              const isPending = index > currentStageIndex && !isComplete;

              return (
                <div key={stage?.id} className="flex flex-col items-center text-center">
                  {/* Stage Icon */}
                  <div
                    className={`w-12 h-12 rounded-full flex items-center justify-center border-2 transition-all duration-300 ${
                      isCompleted
                        ? 'bg-primary border-primary text-primary-foreground'
                        : isActive
                        ? 'bg-background border-primary text-primary shadow-professional-sm animate-pulse-subtle'
                        : 'bg-background border-muted text-muted-foreground'
                    }`}
                  >
                    {isCompleted ? (
                      <Icon name="Check" size={20} strokeWidth={2.5} />
                    ) : (
                      <Icon name={stage?.icon} size={20} strokeWidth={2} />
                    )}
                  </div>
                  {/* Stage Info */}
                  <div className="mt-4 space-y-1">
                    <h4
                      className={`text-sm font-medium transition-colors duration-200 ${
                        isActive
                          ? 'text-primary'
                          : isCompleted
                          ? 'text-foreground'
                          : 'text-muted-foreground'
                      }`}
                    >
                      {stage?.title}
                    </h4>
                    <p className="text-xs text-muted-foreground leading-tight">
                      {stage?.description}
                    </p>
                    <p className="text-xs text-muted-foreground opacity-75">
                      {stage?.duration}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
      {/* Mobile Layout */}
      <div className="md:hidden space-y-4">
        {stages?.map((stage, index) => {
          const isActive = index === currentStageIndex;
          const isCompleted = index < currentStageIndex || isComplete;

          return (
            <div
              key={stage?.id}
              className={`flex items-center space-x-4 p-4 rounded-lg border transition-all duration-300 ${
                isActive
                  ? 'bg-primary/5 border-primary shadow-professional-sm'
                  : isCompleted
                  ? 'bg-success/5 border-success/20' :'bg-muted/20 border-muted'
              }`}
            >
              {/* Stage Icon */}
              <div
                className={`w-10 h-10 rounded-full flex items-center justify-center border-2 flex-shrink-0 transition-all duration-300 ${
                  isCompleted
                    ? 'bg-success border-success text-success-foreground'
                    : isActive
                    ? 'bg-primary border-primary text-primary-foreground animate-pulse-subtle'
                    : 'bg-background border-muted text-muted-foreground'
                }`}
              >
                {isCompleted ? (
                  <Icon name="Check" size={16} strokeWidth={2.5} />
                ) : (
                  <Icon name={stage?.icon} size={16} strokeWidth={2} />
                )}
              </div>
              {/* Stage Content */}
              <div className="flex-1 min-w-0">
                <h4
                  className={`text-sm font-medium transition-colors duration-200 ${
                    isActive
                      ? 'text-primary'
                      : isCompleted
                      ? 'text-success' :'text-muted-foreground'
                  }`}
                >
                  {stage?.title}
                </h4>
                <p className="text-xs text-muted-foreground mt-1">
                  {stage?.description}
                </p>
              </div>
              {/* Duration */}
              <div className="text-xs text-muted-foreground opacity-75 flex-shrink-0">
                {stage?.duration}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default ProcessingStages;