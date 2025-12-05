import React from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const SelectionPanel = ({ 
  selectedTemplate, 
  onApply, 
  onColorChange, 
  onFontChange,
  selectedColor = 'blue',
  selectedFont = 'inter',
  className = '' 
}) => {
  const colorOptions = [
    { id: 'blue', name: 'Professional Blue', color: '#1E40AF', bgClass: 'bg-blue-600' },
    { id: 'gray', name: 'Classic Gray', color: '#374151', bgClass: 'bg-gray-600' },
    { id: 'green', name: 'Success Green', color: '#059669', bgClass: 'bg-green-600' },
    { id: 'purple', name: 'Creative Purple', color: '#7C3AED', bgClass: 'bg-purple-600' }
  ];

  const fontOptions = [
    { id: 'inter', name: 'Inter', preview: 'Modern & Clean', class: 'font-sans' },
    { id: 'serif', name: 'Times New Roman', preview: 'Traditional', class: 'font-serif' },
    { id: 'mono', name: 'JetBrains Mono', preview: 'Technical', class: 'font-mono' }
  ];

  if (!selectedTemplate) {
    return (
      <div className={`bg-card border rounded-lg p-6 text-center ${className}`}>
        <Icon name="MousePointer" size={48} className="mx-auto text-muted-foreground mb-3" />
        <h3 className="font-medium text-foreground mb-2">Select a Template</h3>
        <p className="text-sm text-muted-foreground">
          Choose a template above to customize and apply to your resume
        </p>
      </div>
    );
  }

  return (
    <div className={`bg-card border rounded-lg overflow-hidden ${className}`}>
      {/* Header */}
      <div className="p-4 border-b bg-muted/30">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
            <Icon name="Layout" size={20} color="var(--color-primary)" />
          </div>
          <div>
            <h3 className="font-semibold text-foreground">{selectedTemplate?.name}</h3>
            <p className="text-sm text-muted-foreground">Customize your template</p>
          </div>
        </div>
      </div>
      {/* Customization Options */}
      <div className="p-4 space-y-6">
        {/* Color Scheme */}
        <div>
          <h4 className="font-medium text-foreground mb-3">Color Scheme</h4>
          <div className="grid grid-cols-2 gap-2">
            {colorOptions?.map((color) => (
              <button
                key={color?.id}
                onClick={() => onColorChange(color?.id)}
                className={`flex items-center space-x-2 p-2 rounded-lg border transition-all duration-150 hover:bg-muted/50 ${
                  selectedColor === color?.id 
                    ? 'border-primary bg-primary/5' :'border-border'
                }`}
              >
                <div className={`w-4 h-4 rounded-full ${color?.bgClass}`} />
                <span className="text-sm font-medium">{color?.name}</span>
                {selectedColor === color?.id && (
                  <Icon name="Check" size={14} color="var(--color-primary)" className="ml-auto" />
                )}
              </button>
            ))}
          </div>
        </div>

        {/* Font Selection */}
        <div>
          <h4 className="font-medium text-foreground mb-3">Font Style</h4>
          <div className="space-y-2">
            {fontOptions?.map((font) => (
              <button
                key={font?.id}
                onClick={() => onFontChange(font?.id)}
                className={`w-full flex items-center justify-between p-3 rounded-lg border transition-all duration-150 hover:bg-muted/50 ${
                  selectedFont === font?.id 
                    ? 'border-primary bg-primary/5' :'border-border'
                }`}
              >
                <div>
                  <p className={`font-medium text-left ${font?.class}`}>{font?.name}</p>
                  <p className="text-xs text-muted-foreground text-left">{font?.preview}</p>
                </div>
                {selectedFont === font?.id && (
                  <Icon name="Check" size={16} color="var(--color-primary)" />
                )}
              </button>
            ))}
          </div>
        </div>

        {/* Template Features */}
        <div>
          <h4 className="font-medium text-foreground mb-3">Template Features</h4>
          <div className="space-y-2">
            {selectedTemplate?.features?.map((feature, index) => (
              <div key={index} className="flex items-center space-x-2 text-sm">
                <Icon name="Check" size={14} color="var(--color-success)" />
                <span className="text-muted-foreground">{feature}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
      {/* Apply Button */}
      <div className="p-4 border-t bg-muted/30">
        <Button
          variant="default"
          fullWidth
          size="lg"
          iconName="ArrowRight"
          iconPosition="right"
          onClick={() => onApply(selectedTemplate)}
        >
          Apply Template & Continue
        </Button>
        
        <p className="text-xs text-muted-foreground text-center mt-2">
          You can change templates later in the export section
        </p>
      </div>
    </div>
  );
};

export default SelectionPanel;