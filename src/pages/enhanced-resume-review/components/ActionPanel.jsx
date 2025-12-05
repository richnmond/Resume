import React from 'react';
import Button from '../../../components/ui/Button';
import Icon from '../../../components/AppIcon';

const ActionPanel = ({ 
  onAcceptAll, 
  onRequestRevisions, 
  onProceedToTemplates,
  acceptedChanges = 0,
  totalChanges = 0,
  isProcessing = false,
  className = '' 
}) => {
  const allChangesAccepted = acceptedChanges === totalChanges;
  const hasChanges = totalChanges > 0;

  return (
    <div className={`bg-background border rounded-lg p-6 ${className}`}>
      {/* Progress Summary */}
      <div className="mb-6">
        <div className="flex items-center justify-between mb-2">
          <h3 className="text-lg font-semibold text-foreground">
            Review Progress
          </h3>
          <span className="text-sm text-muted-foreground">
            {acceptedChanges}/{totalChanges} changes accepted
          </span>
        </div>
        
        {hasChanges && (
          <div className="w-full bg-muted rounded-full h-2">
            <div 
              className="bg-success h-2 rounded-full transition-all duration-300"
              style={{ width: `${(acceptedChanges / totalChanges) * 100}%` }}
            />
          </div>
        )}
      </div>

      {/* Action Buttons */}
      <div className="space-y-3">
        {/* Accept All Changes */}
        {hasChanges && !allChangesAccepted && (
          <Button
            variant="success"
            fullWidth
            onClick={onAcceptAll}
            iconName="CheckCircle"
            iconPosition="left"
            disabled={isProcessing}
          >
            Accept All Changes
          </Button>
        )}

        {/* Proceed to Templates */}
        <Button
          variant="default"
          fullWidth
          onClick={onProceedToTemplates}
          iconName="Layout"
          iconPosition="right"
          disabled={isProcessing}
          className={allChangesAccepted ? 'animate-pulse' : ''}
        >
          {allChangesAccepted ? 'Choose Template' : 'Proceed to Templates'}
        </Button>

        {/* Request Revisions */}
        <Button
          variant="outline"
          fullWidth
          onClick={onRequestRevisions}
          iconName="RotateCcw"
          iconPosition="left"
          disabled={isProcessing}
        >
          Request Revisions
        </Button>
      </div>

      {/* Help Text */}
      <div className="mt-6 p-4 bg-muted/50 rounded-lg">
        <div className="flex items-start space-x-2">
          <Icon name="Info" size={16} className="text-primary mt-0.5 flex-shrink-0" />
          <div className="text-sm text-muted-foreground">
            <p className="mb-2">
              Review each enhancement and accept the changes that improve your resume.
            </p>
            <p>
              You can proceed to template selection at any time, even with partial acceptance.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ActionPanel;