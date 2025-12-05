import React, { useState, useEffect } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const TemplatePreviewModal = ({ 
  template, 
  userContent, 
  isOpen, 
  onClose, 
  onSelect 
}) => {
  const [zoomLevel, setZoomLevel] = useState(1);

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }

    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isOpen]);

  if (!isOpen || !template) return null;

  const handleZoomIn = () => {
    setZoomLevel(prev => Math.min(prev + 0.25, 2));
  };

  const handleZoomOut = () => {
    setZoomLevel(prev => Math.max(prev - 0.25, 0.5));
  };

  const handleBackdropClick = (e) => {
    if (e?.target === e?.currentTarget) {
      onClose();
    }
  };

  return (
    <div 
      className="fixed inset-0 bg-black/80 z-50 flex items-center justify-center p-4"
      onClick={handleBackdropClick}
    >
      <div className="bg-background rounded-lg shadow-professional-lg max-w-4xl w-full max-h-[90vh] flex flex-col">
        {/* Header */}
        <div className="flex items-center justify-between p-4 border-b">
          <div className="flex items-center space-x-3">
            <h2 className="text-lg font-semibold text-foreground">
              {template?.name} Preview
            </h2>
            {template?.isPremium && (
              <div className="flex items-center space-x-1 bg-warning/10 text-warning px-2 py-1 rounded text-xs font-medium">
                <Icon name="Crown" size={12} />
                <span>Pro</span>
              </div>
            )}
          </div>
          
          <div className="flex items-center space-x-2">
            {/* Zoom Controls */}
            <div className="flex items-center space-x-1 bg-muted rounded-lg p-1">
              <button
                onClick={handleZoomOut}
                disabled={zoomLevel <= 0.5}
                className="p-1 rounded hover:bg-background disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <Icon name="ZoomOut" size={16} />
              </button>
              <span className="text-xs font-medium px-2 min-w-[3rem] text-center">
                {Math.round(zoomLevel * 100)}%
              </span>
              <button
                onClick={handleZoomIn}
                disabled={zoomLevel >= 2}
                className="p-1 rounded hover:bg-background disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <Icon name="ZoomIn" size={16} />
              </button>
            </div>
            
            <Button
              variant="ghost"
              size="icon"
              onClick={onClose}
            >
              <Icon name="X" size={20} />
            </Button>
          </div>
        </div>

        {/* Preview Content */}
        <div className="flex-1 overflow-auto p-4">
          <div className="flex justify-center">
            <div 
              className="bg-white shadow-professional-lg transition-transform duration-200"
              style={{ 
                transform: `scale(${zoomLevel})`,
                transformOrigin: 'top center'
              }}
            >
              {/* Full Resume Preview */}
              <div className={`w-[210mm] min-h-[297mm] p-8 ${template?.previewClass}`}>
                {/* Header Section */}
                <div className="mb-6">
                  <h1 className="text-2xl font-bold text-gray-900 mb-1">
                    {userContent?.name || 'John Smith'}
                  </h1>
                  <p className="text-lg text-gray-600 mb-2">
                    {userContent?.title || 'Software Engineer'}
                  </p>
                  <div className="text-sm text-gray-500 space-y-1">
                    <p>{userContent?.email || 'john.smith@email.com'} | {userContent?.phone || '+1 (555) 123-4567'}</p>
                    <p>{userContent?.location || 'San Francisco, CA'} | {userContent?.linkedin || 'linkedin.com/in/johnsmith'}</p>
                  </div>
                </div>

                {/* Professional Summary */}
                <div className="mb-6">
                  <h2 className="text-lg font-semibold text-gray-900 mb-2 border-b border-gray-300 pb-1">
                    Professional Summary
                  </h2>
                  <p className="text-sm text-gray-700 leading-relaxed">
                    {userContent?.summary || `Experienced software engineer with 5+ years of expertise in full-stack development, 
                    specializing in React, Node.js, and cloud technologies. Proven track record of delivering 
                    scalable solutions and leading cross-functional teams to achieve business objectives.`}
                  </p>
                </div>

                {/* Experience */}
                <div className="mb-6">
                  <h2 className="text-lg font-semibold text-gray-900 mb-2 border-b border-gray-300 pb-1">
                    Professional Experience
                  </h2>
                  <div className="space-y-4">
                    <div>
                      <div className="flex justify-between items-start mb-1">
                        <h3 className="font-medium text-gray-900">Senior Software Engineer</h3>
                        <span className="text-sm text-gray-500">2021 - Present</span>
                      </div>
                      <p className="text-sm text-gray-600 mb-2">Tech Solutions Inc. | San Francisco, CA</p>
                      <ul className="text-sm text-gray-700 space-y-1 ml-4">
                        <li>• Led development of microservices architecture serving 1M+ users</li>
                        <li>• Improved application performance by 40% through optimization</li>
                        <li>• Mentored 3 junior developers and conducted code reviews</li>
                      </ul>
                    </div>
                  </div>
                </div>

                {/* Skills */}
                <div className="mb-6">
                  <h2 className="text-lg font-semibold text-gray-900 mb-2 border-b border-gray-300 pb-1">
                    Technical Skills
                  </h2>
                  <div className="text-sm text-gray-700">
                    <p><strong>Languages:</strong> JavaScript, Python, TypeScript, Java</p>
                    <p><strong>Frameworks:</strong> React, Node.js, Express, Django</p>
                    <p><strong>Tools:</strong> AWS, Docker, Git, Jenkins, MongoDB</p>
                  </div>
                </div>

                {/* Education */}
                <div>
                  <h2 className="text-lg font-semibold text-gray-900 mb-2 border-b border-gray-300 pb-1">
                    Education
                  </h2>
                  <div>
                    <div className="flex justify-between items-start">
                      <h3 className="font-medium text-gray-900">Bachelor of Science in Computer Science</h3>
                      <span className="text-sm text-gray-500">2019</span>
                    </div>
                    <p className="text-sm text-gray-600">University of California, Berkeley</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Footer Actions */}
        <div className="flex items-center justify-between p-4 border-t bg-muted/30">
          <div className="text-sm text-muted-foreground">
            <p className="font-medium">{template?.name}</p>
            <p>Perfect for {template?.industries?.join(', ')} roles</p>
          </div>
          
          <div className="flex items-center space-x-3">
            <Button
              variant="outline"
              onClick={onClose}
            >
              Close
            </Button>
            <Button
              variant="default"
              onClick={() => onSelect(template)}
              iconName="Check"
              iconPosition="left"
            >
              Select This Template
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TemplatePreviewModal;