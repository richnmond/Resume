import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const ChangeSummary = ({ 
  changes = [], 
  onAcceptChange, 
  onRejectChange, 
  className = '' 
}) => {
  const [expandedChanges, setExpandedChanges] = useState(new Set());

  const toggleExpanded = (changeId) => {
    const newExpanded = new Set(expandedChanges);
    if (newExpanded?.has(changeId)) {
      newExpanded?.delete(changeId);
    } else {
      newExpanded?.add(changeId);
    }
    setExpandedChanges(newExpanded);
  };

  const getChangeIcon = (type) => {
    switch (type) {
      case 'keyword': return 'Tag';
      case 'tone': return 'MessageSquare';
      case 'format': return 'Layout';
      case 'content': return 'Edit3';
      default: return 'Sparkles';
    }
  };

  const getChangeColor = (type) => {
    switch (type) {
      case 'keyword': return 'text-blue-600 bg-blue-50';
      case 'tone': return 'text-green-600 bg-green-50';
      case 'format': return 'text-purple-600 bg-purple-50';
      case 'content': return 'text-orange-600 bg-orange-50';
      default: return 'text-primary bg-primary/10';
    }
  };

  if (changes?.length === 0) {
    return (
      <div className={`bg-muted/50 rounded-lg p-6 text-center ${className}`}>
        <Icon name="CheckCircle" size={48} className="text-success mx-auto mb-3" />
        <p className="text-muted-foreground">No changes to review</p>
      </div>
    );
  }

  return (
    <div className={`space-y-4 ${className}`}>
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-semibold text-foreground">
          AI Enhancement Summary
        </h3>
        <span className="text-sm text-muted-foreground">
          {changes?.length} improvements made
        </span>
      </div>
      {changes?.map((change) => {
        const isExpanded = expandedChanges?.has(change?.id);
        const colorClasses = getChangeColor(change?.type);

        return (
          <div
            key={change?.id}
            className="bg-background border rounded-lg p-4 hover:shadow-professional-sm transition-shadow duration-200"
          >
            {/* Change Header */}
            <div className="flex items-start justify-between mb-3">
              <div className="flex items-start space-x-3 flex-1">
                <div className={`p-2 rounded-lg ${colorClasses}`}>
                  <Icon name={getChangeIcon(change?.type)} size={16} />
                </div>
                <div className="flex-1">
                  <h4 className="font-medium text-foreground mb-1">
                    {change?.title}
                  </h4>
                  <p className="text-sm text-muted-foreground">
                    {change?.section} • {change?.description}
                  </p>
                </div>
              </div>
              
              <button
                onClick={() => toggleExpanded(change?.id)}
                className="p-1 hover:bg-muted rounded-md transition-colors duration-150"
              >
                <Icon 
                  name={isExpanded ? 'ChevronUp' : 'ChevronDown'} 
                  size={16} 
                  className="text-muted-foreground"
                />
              </button>
            </div>
            {/* Expanded Content */}
            {isExpanded && (
              <div className="space-y-4 pt-3 border-t">
                {/* Before/After Comparison */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <h5 className="text-sm font-medium text-muted-foreground mb-2">
                      Before
                    </h5>
                    <div className="bg-muted/50 rounded-md p-3 text-sm">
                      {change?.before}
                    </div>
                  </div>
                  <div>
                    <h5 className="text-sm font-medium text-muted-foreground mb-2">
                      After
                    </h5>
                    <div className="bg-success/10 border border-success/20 rounded-md p-3 text-sm">
                      {change?.after}
                    </div>
                  </div>
                </div>

                {/* Rationale */}
                <div>
                  <h5 className="text-sm font-medium text-muted-foreground mb-2">
                    Why this change?
                  </h5>
                  <p className="text-sm text-foreground bg-muted/30 rounded-md p-3">
                    {change?.rationale}
                  </p>
                </div>

                {/* Action Buttons */}
                <div className="flex items-center justify-end space-x-2 pt-2">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => onRejectChange(change?.id)}
                    iconName="X"
                    iconPosition="left"
                  >
                    Reject
                  </Button>
                  <Button
                    variant="success"
                    size="sm"
                    onClick={() => onAcceptChange(change?.id)}
                    iconName="Check"
                    iconPosition="left"
                  >
                    Accept
                  </Button>
                </div>
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
};

export default ChangeSummary;