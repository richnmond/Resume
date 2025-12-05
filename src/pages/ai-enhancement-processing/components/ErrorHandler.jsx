import React from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const ErrorHandler = ({ 
  error = null, 
  onRetry, 
  onGoBack,
  className = '' 
}) => {
  if (!error) return null;

  const getErrorConfig = () => {
    switch (error?.type) {
      case 'network':
        return {
          icon: 'Wifi',
          title: 'Connection Error',
          message: 'Unable to connect to our AI enhancement service. Please check your internet connection and try again.',
          actionLabel: 'Retry Enhancement',
          showGoBack: true
        };
      
      case 'api':
        return {
          icon: 'AlertTriangle',
          title: 'Service Temporarily Unavailable',
          message: 'Our AI enhancement service is experiencing high demand. Please wait a moment and try again.',
          actionLabel: 'Try Again',
          showGoBack: true
        };
      
      case 'timeout':
        return {
          icon: 'Clock',
          title: 'Processing Timeout',
          message: 'The enhancement process is taking longer than expected. This might be due to high server load.',
          actionLabel: 'Retry Enhancement',
          showGoBack: true
        };
      
      case 'validation':
        return {
          icon: 'FileX',
          title: 'Resume Content Issue',
          message: 'There seems to be an issue with your resume content. Please go back and check your information.',
          actionLabel: 'Go Back to Form',
          showGoBack: false
        };
      
      default:
        return {
          icon: 'AlertCircle',
          title: 'Enhancement Failed',
          message: 'An unexpected error occurred during the enhancement process. Please try again or contact support if the issue persists.',
          actionLabel: 'Retry Enhancement',
          showGoBack: true
        };
    }
  };

  const config = getErrorConfig();

  return (
    <div className={`w-full max-w-md mx-auto ${className}`}>
      <div className="bg-card rounded-lg border border-error/20 p-6 shadow-professional-sm">
        {/* Error Icon */}
        <div className="flex justify-center mb-4">
          <div className="w-16 h-16 bg-error/10 rounded-full flex items-center justify-center">
            <Icon 
              name={config?.icon} 
              size={32} 
              className="text-error" 
              strokeWidth={1.5}
            />
          </div>
        </div>

        {/* Error Content */}
        <div className="text-center space-y-3">
          <h3 className="text-lg font-semibold text-foreground">
            {config?.title}
          </h3>
          <p className="text-sm text-muted-foreground leading-relaxed">
            {config?.message}
          </p>
        </div>

        {/* Error Details */}
        {error?.details && (
          <div className="mt-4 p-3 bg-muted/20 rounded-lg">
            <div className="flex items-start space-x-2">
              <Icon name="Info" size={16} className="text-muted-foreground mt-0.5 flex-shrink-0" />
              <div>
                <p className="text-xs font-medium text-muted-foreground mb-1">Error Details:</p>
                <p className="text-xs text-muted-foreground">{error?.details}</p>
              </div>
            </div>
          </div>
        )}

        {/* Action Buttons */}
        <div className="mt-6 space-y-3">
          <Button
            variant="default"
            onClick={error?.type === 'validation' ? onGoBack : onRetry}
            iconName={error?.type === 'validation' ? 'ArrowLeft' : 'RefreshCw'}
            iconPosition="left"
            fullWidth
          >
            {config?.actionLabel}
          </Button>

          {config?.showGoBack && (
            <Button
              variant="outline"
              onClick={onGoBack}
              iconName="ArrowLeft"
              iconPosition="left"
              fullWidth
            >
              Back to Form
            </Button>
          )}
        </div>

        {/* Support Link */}
        <div className="mt-4 pt-4 border-t text-center">
          <p className="text-xs text-muted-foreground">
            Still having issues?{' '}
            <button className="text-primary hover:underline">
              Contact Support
            </button>
          </p>
        </div>
      </div>
      {/* Status Indicators */}
      <div className="mt-4 space-y-2">
        <div className="flex items-center justify-center space-x-4 text-xs">
          <div className="flex items-center space-x-1">
            <div className="w-2 h-2 bg-success rounded-full"></div>
            <span className="text-muted-foreground">AI Service</span>
          </div>
          <div className="flex items-center space-x-1">
            <div className={`w-2 h-2 rounded-full ${
              error?.type === 'network' ? 'bg-error' : 'bg-success'
            }`}></div>
            <span className="text-muted-foreground">Network</span>
          </div>
          <div className="flex items-center space-x-1">
            <div className="w-2 h-2 bg-success rounded-full"></div>
            <span className="text-muted-foreground">Security</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ErrorHandler;