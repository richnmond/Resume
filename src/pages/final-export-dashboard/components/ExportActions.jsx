import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const ExportActions = ({ onExport, onShare, resumeData }) => {
  const [isExporting, setIsExporting] = useState(false);
  const [exportType, setExportType] = useState(null);

  const exportOptions = [
    {
      id: 'pdf',
      label: 'Download PDF',
      description: 'High-quality PDF for applications',
      icon: 'FileText',
      variant: 'default',
      popular: true
    },
    {
      id: 'word',
      label: 'Download Word',
      description: 'Editable DOCX format',
      icon: 'FileType',
      variant: 'outline'
    },
    {
      id: 'link',
      label: 'Get Shareable Link',
      description: 'Share online with recruiters',
      icon: 'Link',
      variant: 'secondary'
    }
  ];

  const handleExport = async (type) => {
    setIsExporting(true);
    setExportType(type);
    
    try {
      await new Promise(resolve => setTimeout(resolve, 2000)); // Simulate export
      onExport?.(type);
    } catch (error) {
      console.error('Export failed:', error);
    } finally {
      setIsExporting(false);
      setExportType(null);
    }
  };

  const handleShare = (platform) => {
    onShare?.(platform);
  };

  return (
    <div className="space-y-6">
      {/* Primary Export Actions */}
      <div className="bg-card rounded-lg border shadow-professional-sm p-6">
        <div className="flex items-center space-x-3 mb-6">
          <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
            <Icon name="Download" size={18} color="white" strokeWidth={2.5} />
          </div>
          <div>
            <h3 className="font-semibold text-foreground">Export Your Resume</h3>
            <p className="text-sm text-muted-foreground">
              Choose your preferred format and start applying
            </p>
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-1 lg:grid-cols-3">
          {exportOptions?.map((option) => (
            <div key={option?.id} className="relative">
              {option?.popular && (
                <div className="absolute -top-2 -right-2 bg-accent text-accent-foreground text-xs font-medium px-2 py-1 rounded-full z-10">
                  Most Popular
                </div>
              )}
              <div className="border rounded-lg p-4 hover:border-primary/50 transition-colors duration-200 group">
                <div className="flex items-start space-x-3 mb-4">
                  <div className="w-10 h-10 bg-muted rounded-lg flex items-center justify-center group-hover:bg-primary/10 transition-colors duration-200">
                    <Icon 
                      name={option?.icon} 
                      size={20} 
                      className="text-muted-foreground group-hover:text-primary transition-colors duration-200" 
                    />
                  </div>
                  <div className="flex-1">
                    <h4 className="font-medium text-foreground">{option?.label}</h4>
                    <p className="text-sm text-muted-foreground mt-1">
                      {option?.description}
                    </p>
                  </div>
                </div>
                
                <Button
                  variant={option?.variant}
                  fullWidth
                  onClick={() => handleExport(option?.id)}
                  loading={isExporting && exportType === option?.id}
                  disabled={isExporting}
                  iconName={option?.icon}
                  iconPosition="left"
                >
                  {isExporting && exportType === option?.id 
                    ? 'Preparing...' 
                    : option?.label
                  }
                </Button>
              </div>
            </div>
          ))}
        </div>
      </div>
      {/* Additional Export Options */}
      <div className="bg-card rounded-lg border shadow-professional-sm p-6">
        <h3 className="font-semibold text-foreground mb-4">Additional Options</h3>
        
        <div className="grid gap-3 sm:grid-cols-2">
          <Button
            variant="outline"
            onClick={() => handleShare('email')}
            iconName="Mail"
            iconPosition="left"
            className="justify-start"
          >
            Email to Myself
          </Button>
          
          <Button
            variant="outline"
            onClick={() => handleShare('qr')}
            iconName="QrCode"
            iconPosition="left"
            className="justify-start"
          >
            Generate QR Code
          </Button>
          
          <Button
            variant="outline"
            onClick={() => handleShare('print')}
            iconName="Printer"
            iconPosition="left"
            className="justify-start"
          >
            Print Resume
          </Button>
          
          <Button
            variant="outline"
            onClick={() => handleShare('cloud')}
            iconName="Cloud"
            iconPosition="left"
            className="justify-start"
          >
            Save to Cloud
          </Button>
        </div>
      </div>
      {/* Social Sharing */}
      <div className="bg-card rounded-lg border shadow-professional-sm p-6">
        <div className="flex items-center space-x-3 mb-4">
          <div className="w-8 h-8 bg-accent rounded-lg flex items-center justify-center">
            <Icon name="Share2" size={18} color="white" strokeWidth={2.5} />
          </div>
          <div>
            <h3 className="font-semibold text-foreground">Share Your Success</h3>
            <p className="text-sm text-muted-foreground">
              Let your network know about your resume upgrade
            </p>
          </div>
        </div>

        <div className="flex flex-wrap gap-3">
          <Button
            variant="outline"
            size="sm"
            onClick={() => handleShare('linkedin')}
            iconName="Linkedin"
            iconPosition="left"
            className="bg-blue-50 hover:bg-blue-100 border-blue-200 text-blue-700"
          >
            LinkedIn
          </Button>
          
          <Button
            variant="outline"
            size="sm"
            onClick={() => handleShare('twitter')}
            iconName="Twitter"
            iconPosition="left"
            className="bg-sky-50 hover:bg-sky-100 border-sky-200 text-sky-700"
          >
            Twitter
          </Button>
          
          <Button
            variant="outline"
            size="sm"
            onClick={() => handleShare('facebook')}
            iconName="Facebook"
            iconPosition="left"
            className="bg-blue-50 hover:bg-blue-100 border-blue-200 text-blue-700"
          >
            Facebook
          </Button>
        </div>
      </div>
    </div>
  );
};

export default ExportActions;