import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const TemplateCard = ({ 
  template, 
  isSelected, 
  onSelect, 
  onPreview, 
  userContent,
  className = '' 
}) => {
  const [isHovered, setIsHovered] = useState(false);

  const handlePreview = (e) => {
    e?.stopPropagation();
    onPreview(template);
  };

  return (
    <div
      className={`relative group cursor-pointer transition-all duration-300 ${
        isSelected 
          ? 'ring-2 ring-primary shadow-professional-lg' 
          : 'hover:shadow-professional-md'
      } ${className}`}
      onClick={() => onSelect(template)}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Template Preview */}
      <div className="bg-card rounded-lg border overflow-hidden">
        {/* Preview Image/Content */}
        <div className="relative aspect-[3/4] bg-muted p-4">
          <div className={`w-full h-full bg-background rounded border-2 border-dashed border-muted-foreground/20 flex flex-col p-3 text-xs ${template?.previewClass}`}>
            {/* Mock Resume Content */}
            <div className="space-y-2">
              <div className="font-semibold text-foreground">
                {userContent?.name || 'John Smith'}
              </div>
              <div className="text-muted-foreground text-[10px]">
                {userContent?.title || 'Software Engineer'}
              </div>
              <div className="h-px bg-border my-2" />
              <div className="space-y-1">
                <div className="h-1 bg-muted rounded w-full" />
                <div className="h-1 bg-muted rounded w-4/5" />
                <div className="h-1 bg-muted rounded w-3/4" />
              </div>
              <div className="space-y-1 mt-3">
                <div className="h-1 bg-muted rounded w-2/3" />
                <div className="h-1 bg-muted rounded w-full" />
                <div className="h-1 bg-muted rounded w-5/6" />
              </div>
            </div>
          </div>

          {/* Preview Overlay */}
          <div className={`absolute inset-0 bg-black/50 flex items-center justify-center transition-opacity duration-200 ${
            isHovered ? 'opacity-100' : 'opacity-0'
          }`}>
            <Button
              variant="secondary"
              size="sm"
              iconName="Eye"
              iconPosition="left"
              onClick={handlePreview}
              className="shadow-professional-md"
            >
              Preview
            </Button>
          </div>

          {/* Selection Badge */}
          {isSelected && (
            <div className="absolute top-2 right-2 w-6 h-6 bg-primary rounded-full flex items-center justify-center">
              <Icon name="Check" size={14} color="white" strokeWidth={2.5} />
            </div>
          )}
        </div>

        {/* Template Info */}
        <div className="p-4">
          <div className="flex items-start justify-between mb-2">
            <div>
              <h3 className="font-semibold text-foreground">{template?.name}</h3>
              <p className="text-sm text-muted-foreground mt-1">
                {template?.description}
              </p>
            </div>
            {template?.isPremium && (
              <div className="flex items-center space-x-1 bg-warning/10 text-warning px-2 py-1 rounded text-xs font-medium">
                <Icon name="Crown" size={12} />
                <span>Pro</span>
              </div>
            )}
          </div>

          {/* Features */}
          <div className="flex flex-wrap gap-1 mb-3">
            {template?.features?.map((feature, index) => (
              <span
                key={index}
                className="inline-flex items-center px-2 py-1 bg-muted text-muted-foreground text-xs rounded-md"
              >
                {feature}
              </span>
            ))}
          </div>

          {/* Industry Tags */}
          <div className="flex items-center text-xs text-muted-foreground">
            <Icon name="Target" size={12} className="mr-1" />
            <span>Best for: {template?.industries?.join(', ')}</span>
          </div>
        </div>
      </div>
      {/* Selection Button - Mobile */}
      <div className="sm:hidden mt-3">
        <Button
          variant={isSelected ? "default" : "outline"}
          fullWidth
          iconName={isSelected ? "Check" : "Plus"}
          iconPosition="left"
        >
          {isSelected ? 'Selected' : 'Select Template'}
        </Button>
      </div>
    </div>
  );
};

export default TemplateCard;