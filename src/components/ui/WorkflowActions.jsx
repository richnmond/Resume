import React from 'react';
import Button from './Button';


const WorkflowActions = ({ 
  currentStep = 1,
  onBack,
  onNext,
  onGetStarted,
  onExport,
  isLoading = false,
  isProcessing = false,
  canProceed = true,
  className = ''
}) => {
  const getActionConfig = () => {
    switch (currentStep) {
      case 0: // Landing Page
        return {
          primary: {
            label: 'Get Started',
            action: onGetStarted,
            icon: 'ArrowRight',
            variant: 'default'
          }
        };
      
      case 1: // Resume Builder Form
        return {
          primary: {
            label: 'Continue to AI Enhancement',
            action: onNext,
            icon: 'Zap',
            variant: 'default',
            disabled: !canProceed
          }
        };
      
      case 2: // AI Enhancement Processing
        return {
          primary: {
            label: isProcessing ? 'Processing...' : 'View Enhanced Resume',
            action: onNext,
            icon: isProcessing ? 'Loader2' : 'Eye',
            variant: 'default',
            loading: isProcessing,
            disabled: isProcessing
          },
          secondary: {
            label: 'Back to Form',
            action: onBack,
            icon: 'ArrowLeft',
            variant: 'outline'
          }
        };
      
      case 3: // Enhanced Resume Review
        return {
          primary: {
            label: 'Choose Template',
            action: onNext,
            icon: 'Layout',
            variant: 'default'
          },
          secondary: {
            label: 'Back to Enhancement',
            action: onBack,
            icon: 'ArrowLeft',
            variant: 'outline'
          }
        };
      
      case 4: // Template Selection
        return {
          primary: {
            label: 'Proceed to Export',
            action: onNext,
            icon: 'Download',
            variant: 'default',
            disabled: !canProceed
          },
          secondary: {
            label: 'Back to Review',
            action: onBack,
            icon: 'ArrowLeft',
            variant: 'outline'
          }
        };
      
      case 5: // Final Export Dashboard
        return {
          primary: {
            label: 'Export Resume',
            action: onExport,
            icon: 'Download',
            variant: 'success'
          },
          secondary: {
            label: 'Back to Templates',
            action: onBack,
            icon: 'ArrowLeft',
            variant: 'outline'
          }
        };
      
      default:
        return {};
    }
  };

  const { primary, secondary } = getActionConfig();

  return (
    <div className={`flex flex-col sm:flex-row gap-3 ${className}`}>
      {/* Desktop Layout */}
      <div className="hidden sm:flex items-center justify-between w-full">
        <div className="flex items-center">
          {secondary && (
            <Button
              variant={secondary?.variant}
              onClick={secondary?.action}
              iconName={secondary?.icon}
              iconPosition="left"
              disabled={isLoading}
              className="min-w-[140px]"
            >
              {secondary?.label}
            </Button>
          )}
        </div>
        
        <div className="flex items-center">
          {primary && (
            <Button
              variant={primary?.variant}
              onClick={primary?.action}
              iconName={primary?.icon}
              iconPosition="right"
              loading={primary?.loading || isLoading}
              disabled={primary?.disabled || isLoading}
              className="min-w-[180px]"
            >
              {primary?.label}
            </Button>
          )}
        </div>
      </div>
      {/* Mobile Layout */}
      <div className="sm:hidden space-y-3">
        {primary && (
          <Button
            variant={primary?.variant}
            onClick={primary?.action}
            iconName={primary?.icon}
            iconPosition="right"
            loading={primary?.loading || isLoading}
            disabled={primary?.disabled || isLoading}
            fullWidth
            size="lg"
          >
            {primary?.label}
          </Button>
        )}
        
        {secondary && (
          <Button
            variant={secondary?.variant}
            onClick={secondary?.action}
            iconName={secondary?.icon}
            iconPosition="left"
            disabled={isLoading}
            fullWidth
          >
            {secondary?.label}
          </Button>
        )}
      </div>
    </div>
  );
};

export default WorkflowActions;