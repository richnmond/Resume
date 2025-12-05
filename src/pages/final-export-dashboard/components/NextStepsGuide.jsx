import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const NextStepsGuide = ({ onActionClick }) => {
  const [completedSteps, setCompletedSteps] = useState([]);

  const nextSteps = [
    {
      id: 'job-boards',
      title: 'Upload to Job Boards',
      description: 'Post your enhanced resume on LinkedIn, Indeed, and other platforms',
      icon: 'Upload',
      priority: 'high',
      estimatedTime: '15 min',
      platforms: ['LinkedIn', 'Indeed', 'Glassdoor', 'Monster']
    },
    {
      id: 'applications',
      title: 'Start Applying',
      description: 'Use your new resume to apply for relevant positions',
      icon: 'Send',
      priority: 'high',
      estimatedTime: '30 min',
      tips: ['Customize for each role', 'Include cover letter', 'Follow up after 1 week']
    },
    {
      id: 'networking',
      title: 'Network & Connect',
      description: 'Share your professional upgrade with your network',
      icon: 'Users',
      priority: 'medium',
      estimatedTime: '20 min',
      actions: ['Update LinkedIn profile', 'Share success story', 'Connect with recruiters']
    },
    {
      id: 'interview-prep',
      title: 'Prepare for Interviews',
      description: 'Practice discussing your enhanced achievements',
      icon: 'MessageCircle',
      priority: 'medium',
      estimatedTime: '45 min',
      resources: ['Mock interviews', 'STAR method practice', 'Company research']
    }
  ];

  const handleStepComplete = (stepId) => {
    if (!completedSteps?.includes(stepId)) {
      setCompletedSteps([...completedSteps, stepId]);
    }
  };

  const handleActionClick = (action, stepId) => {
    onActionClick?.(action, stepId);
  };

  const getPriorityColor = (priority) => {
    switch (priority) {
      case 'high':
        return 'text-error bg-error/10 border-error/20';
      case 'medium':
        return 'text-warning bg-warning/10 border-warning/20';
      default:
        return 'text-muted-foreground bg-muted/10 border-muted/20';
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-card rounded-lg border shadow-professional-sm p-6">
        <div className="flex items-center space-x-3 mb-4">
          <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
            <Icon name="MapPin" size={18} color="white" strokeWidth={2.5} />
          </div>
          <div>
            <h3 className="font-semibold text-foreground">Next Steps to Success</h3>
            <p className="text-sm text-muted-foreground">
              Maximize your resume's impact with these recommended actions
            </p>
          </div>
        </div>

        {/* Progress Overview */}
        <div className="bg-muted/30 rounded-lg p-4">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm font-medium text-foreground">Progress</span>
            <span className="text-sm text-muted-foreground">
              {completedSteps?.length} of {nextSteps?.length} completed
            </span>
          </div>
          <div className="w-full bg-muted rounded-full h-2">
            <div 
              className="bg-primary h-2 rounded-full transition-all duration-500"
              style={{ width: `${(completedSteps?.length / nextSteps?.length) * 100}%` }}
            />
          </div>
        </div>
      </div>
      {/* Steps List */}
      <div className="space-y-4">
        {nextSteps?.map((step, index) => {
          const isCompleted = completedSteps?.includes(step?.id);
          
          return (
            <div 
              key={step?.id} 
              className={`bg-card rounded-lg border shadow-professional-sm transition-all duration-200 ${
                isCompleted ? 'opacity-75 bg-success/5 border-success/20' : 'hover:shadow-professional-md'
              }`}
            >
              <div className="p-6">
                <div className="flex items-start space-x-4">
                  {/* Step Icon */}
                  <div className={`w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0 ${
                    isCompleted 
                      ? 'bg-success text-success-foreground' 
                      : 'bg-muted text-muted-foreground'
                  }`}>
                    <Icon 
                      name={isCompleted ? 'Check' : step?.icon} 
                      size={20} 
                      strokeWidth={2.5} 
                    />
                  </div>

                  {/* Step Content */}
                  <div className="flex-1">
                    <div className="flex items-start justify-between mb-2">
                      <div>
                        <h4 className={`font-semibold ${
                          isCompleted ? 'text-muted-foreground line-through' : 'text-foreground'
                        }`}>
                          {step?.title}
                        </h4>
                        <p className="text-sm text-muted-foreground mt-1">
                          {step?.description}
                        </p>
                      </div>
                      
                      <div className="flex items-center space-x-2 ml-4">
                        <span className={`text-xs px-2 py-1 rounded-full border ${getPriorityColor(step?.priority)}`}>
                          {step?.priority} priority
                        </span>
                        <span className="text-xs text-muted-foreground">
                          {step?.estimatedTime}
                        </span>
                      </div>
                    </div>

                    {/* Step Details */}
                    {!isCompleted && (
                      <div className="mt-4">
                        {step?.platforms && (
                          <div className="mb-3">
                            <p className="text-sm font-medium text-foreground mb-2">Platforms:</p>
                            <div className="flex flex-wrap gap-2">
                              {step?.platforms?.map((platform, idx) => (
                                <span 
                                  key={idx}
                                  className="text-xs px-2 py-1 bg-primary/10 text-primary rounded-full"
                                >
                                  {platform}
                                </span>
                              ))}
                            </div>
                          </div>
                        )}

                        {step?.tips && (
                          <div className="mb-3">
                            <p className="text-sm font-medium text-foreground mb-2">Tips:</p>
                            <ul className="text-sm text-muted-foreground space-y-1">
                              {step?.tips?.map((tip, idx) => (
                                <li key={idx} className="flex items-start space-x-2">
                                  <Icon name="ArrowRight" size={12} className="mt-0.5 flex-shrink-0" />
                                  <span>{tip}</span>
                                </li>
                              ))}
                            </ul>
                          </div>
                        )}

                        {step?.actions && (
                          <div className="mb-3">
                            <p className="text-sm font-medium text-foreground mb-2">Actions:</p>
                            <ul className="text-sm text-muted-foreground space-y-1">
                              {step?.actions?.map((action, idx) => (
                                <li key={idx} className="flex items-start space-x-2">
                                  <Icon name="CheckSquare" size={12} className="mt-0.5 flex-shrink-0" />
                                  <span>{action}</span>
                                </li>
                              ))}
                            </ul>
                          </div>
                        )}

                        {step?.resources && (
                          <div className="mb-3">
                            <p className="text-sm font-medium text-foreground mb-2">Resources:</p>
                            <ul className="text-sm text-muted-foreground space-y-1">
                              {step?.resources?.map((resource, idx) => (
                                <li key={idx} className="flex items-start space-x-2">
                                  <Icon name="BookOpen" size={12} className="mt-0.5 flex-shrink-0" />
                                  <span>{resource}</span>
                                </li>
                              ))}
                            </ul>
                          </div>
                        )}

                        <div className="flex items-center space-x-3 mt-4">
                          <Button
                            variant="default"
                            size="sm"
                            onClick={() => handleActionClick('start', step?.id)}
                            iconName="Play"
                            iconPosition="left"
                          >
                            Get Started
                          </Button>
                          
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => handleStepComplete(step?.id)}
                            iconName="Check"
                            iconPosition="left"
                          >
                            Mark Complete
                          </Button>
                        </div>
                      </div>
                    )}

                    {/* Completed State */}
                    {isCompleted && (
                      <div className="mt-3 flex items-center space-x-2">
                        <Icon name="CheckCircle" size={16} className="text-success" />
                        <span className="text-sm text-success font-medium">Completed</span>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
      {/* Completion Celebration */}
      {completedSteps?.length === nextSteps?.length && (
        <div className="bg-gradient-to-r from-success/10 to-primary/10 rounded-lg border border-success/20 p-6">
          <div className="text-center">
            <div className="w-16 h-16 bg-success rounded-full flex items-center justify-center mx-auto mb-4">
              <Icon name="Trophy" size={32} color="white" strokeWidth={2} />
            </div>
            <h3 className="text-xl font-bold text-foreground mb-2">
              🎉 All Steps Completed!
            </h3>
            <p className="text-muted-foreground mb-4">
              You're all set for job search success. Your enhanced resume and strategic approach 
              will help you stand out to recruiters and land your dream job.
            </p>
            <Button
              variant="success"
              onClick={() => handleActionClick('celebrate')}
              iconName="Share2"
              iconPosition="left"
            >
              Share Your Success
            </Button>
          </div>
        </div>
      )}
    </div>
  );
};

export default NextStepsGuide;