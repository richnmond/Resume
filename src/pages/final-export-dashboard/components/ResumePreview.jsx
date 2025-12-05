import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const ResumePreview = ({ resumeData, selectedTemplate, onZoom, onFullscreen }) => {
  const [isLoading, setIsLoading] = useState(false);
  const [zoomLevel, setZoomLevel] = useState(100);

  const handleZoomIn = () => {
    const newZoom = Math.min(zoomLevel + 25, 200);
    setZoomLevel(newZoom);
    onZoom?.(newZoom);
  };

  const handleZoomOut = () => {
    const newZoom = Math.max(zoomLevel - 25, 50);
    setZoomLevel(newZoom);
    onZoom?.(newZoom);
  };

  const handleFullscreen = () => {
    onFullscreen?.();
  };

  return (
    <div className="bg-card rounded-lg border shadow-professional-md overflow-hidden">
      {/* Preview Header */}
      <div className="flex items-center justify-between p-4 border-b bg-muted/30">
        <div className="flex items-center space-x-3">
          <div className="w-8 h-8 bg-success rounded-lg flex items-center justify-center">
            <Icon name="FileText" size={18} color="white" strokeWidth={2.5} />
          </div>
          <div>
            <h3 className="font-semibold text-foreground">Final Resume</h3>
            <p className="text-sm text-muted-foreground">
              {selectedTemplate} Template • Ready to Export
            </p>
          </div>
        </div>

        {/* Preview Controls */}
        <div className="flex items-center space-x-2">
          <div className="hidden sm:flex items-center space-x-1 bg-background rounded-lg p-1 border">
            <Button
              variant="ghost"
              size="sm"
              onClick={handleZoomOut}
              disabled={zoomLevel <= 50}
              iconName="ZoomOut"
              className="h-8 w-8 p-0"
            />
            <span className="text-xs font-medium text-muted-foreground px-2 min-w-[50px] text-center">
              {zoomLevel}%
            </span>
            <Button
              variant="ghost"
              size="sm"
              onClick={handleZoomIn}
              disabled={zoomLevel >= 200}
              iconName="ZoomIn"
              className="h-8 w-8 p-0"
            />
          </div>
          
          <Button
            variant="outline"
            size="sm"
            onClick={handleFullscreen}
            iconName="Maximize2"
            className="h-8 w-8 p-0"
          />
        </div>
      </div>
      {/* Resume Preview Content */}
      <div className="relative bg-white">
        <div 
          className="p-6 transition-transform duration-300 origin-top-left"
          style={{ transform: `scale(${zoomLevel / 100})` }}
        >
          {/* Mock Resume Content */}
          <div className="max-w-2xl mx-auto bg-white text-gray-900 space-y-6">
            {/* Header */}
            <div className="text-center border-b pb-4">
              <h1 className="text-2xl font-bold text-gray-900">{resumeData?.name}</h1>
              <p className="text-lg text-gray-600 mt-1">{resumeData?.title}</p>
              <div className="flex flex-wrap justify-center gap-4 mt-2 text-sm text-gray-600">
                <span>{resumeData?.email}</span>
                <span>{resumeData?.phone}</span>
                <span>{resumeData?.location}</span>
              </div>
            </div>

            {/* Professional Summary */}
            <div>
              <h2 className="text-lg font-semibold text-gray-900 border-b border-gray-300 pb-1 mb-3">
                Professional Summary
              </h2>
              <p className="text-gray-700 leading-relaxed">
                {resumeData?.enhancedSummary}
              </p>
            </div>

            {/* Skills */}
            <div>
              <h2 className="text-lg font-semibold text-gray-900 border-b border-gray-300 pb-1 mb-3">
                Core Competencies
              </h2>
              <div className="grid grid-cols-2 gap-2">
                {resumeData?.skills?.slice(0, 8)?.map((skill, index) => (
                  <div key={index} className="text-gray-700">
                    • {skill}
                  </div>
                ))}
              </div>
            </div>

            {/* Experience */}
            <div>
              <h2 className="text-lg font-semibold text-gray-900 border-b border-gray-300 pb-1 mb-3">
                Professional Experience
              </h2>
              <div className="space-y-4">
                {resumeData?.experience?.slice(0, 2)?.map((exp, index) => (
                  <div key={index}>
                    <div className="flex justify-between items-start mb-1">
                      <h3 className="font-semibold text-gray-900">{exp?.position}</h3>
                      <span className="text-sm text-gray-600">{exp?.duration}</span>
                    </div>
                    <p className="text-gray-700 font-medium mb-2">{exp?.company}</p>
                    <ul className="text-gray-700 text-sm space-y-1">
                      {exp?.achievements?.slice(0, 3)?.map((achievement, idx) => (
                        <li key={idx}>• {achievement}</li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>

            {/* Education */}
            <div>
              <h2 className="text-lg font-semibold text-gray-900 border-b border-gray-300 pb-1 mb-3">
                Education
              </h2>
              <div>
                <div className="flex justify-between items-start">
                  <h3 className="font-semibold text-gray-900">{resumeData?.education?.degree}</h3>
                  <span className="text-sm text-gray-600">{resumeData?.education?.year}</span>
                </div>
                <p className="text-gray-700">{resumeData?.education?.institution}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Loading Overlay */}
        {isLoading && (
          <div className="absolute inset-0 bg-background/80 backdrop-blur-sm flex items-center justify-center">
            <div className="flex items-center space-x-3">
              <Icon name="Loader2" size={24} className="animate-spin text-primary" />
              <span className="text-foreground font-medium">Generating preview...</span>
            </div>
          </div>
        )}
      </div>
      {/* Mobile Zoom Controls */}
      <div className="sm:hidden flex items-center justify-center p-3 border-t bg-muted/30">
        <div className="flex items-center space-x-4">
          <Button
            variant="outline"
            size="sm"
            onClick={handleZoomOut}
            disabled={zoomLevel <= 50}
            iconName="ZoomOut"
          >
            Zoom Out
          </Button>
          <span className="text-sm font-medium text-muted-foreground">
            {zoomLevel}%
          </span>
          <Button
            variant="outline"
            size="sm"
            onClick={handleZoomIn}
            disabled={zoomLevel >= 200}
            iconName="ZoomIn"
          >
            Zoom In
          </Button>
        </div>
      </div>
    </div>
  );
};

export default ResumePreview;