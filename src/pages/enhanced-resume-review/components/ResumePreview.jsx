import React from 'react';
import Icon from '../../../components/AppIcon';

const ResumePreview = ({ 
  resumeData, 
  type = 'original', 
  highlights = [], 
  className = '' 
}) => {
  const isEnhanced = type === 'enhanced';

  const renderSection = (title, content, sectionKey) => {
    const hasHighlight = highlights?.includes(sectionKey);
    
    return (
      <div className={`mb-6 ${hasHighlight ? 'relative' : ''}`}>
        {hasHighlight && (
          <div className="absolute -left-2 -right-2 -top-2 -bottom-2 bg-success/5 border border-success/20 rounded-lg" />
        )}
        <div className="relative">
          <div className="flex items-center justify-between mb-3">
            <h3 className="text-lg font-semibold text-foreground">{title}</h3>
            {hasHighlight && (
              <div className="flex items-center space-x-1 text-success text-xs font-medium">
                <Icon name="Sparkles" size={12} />
                <span>Enhanced</span>
              </div>
            )}
          </div>
          <div className="text-muted-foreground leading-relaxed">
            {content}
          </div>
        </div>
      </div>
    );
  };

  const renderExperience = (experience) => {
    return experience?.map((exp, index) => (
      <div key={index} className="mb-4 last:mb-0">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-2">
          <h4 className="font-semibold text-foreground">{exp?.position}</h4>
          <span className="text-sm text-muted-foreground">{exp?.duration}</span>
        </div>
        <p className="text-sm font-medium text-muted-foreground mb-2">{exp?.company}</p>
        <ul className="space-y-1">
          {exp?.achievements?.map((achievement, idx) => (
            <li key={idx} className="text-sm text-muted-foreground flex items-start">
              <span className="text-primary mr-2 mt-1.5 w-1 h-1 bg-current rounded-full flex-shrink-0" />
              {achievement}
            </li>
          ))}
        </ul>
      </div>
    ));
  };

  const renderEducation = (education) => {
    return education?.map((edu, index) => (
      <div key={index} className="mb-3 last:mb-0">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h4 className="font-semibold text-foreground">{edu?.degree}</h4>
            <p className="text-sm text-muted-foreground">{edu?.institution}</p>
          </div>
          <span className="text-sm text-muted-foreground mt-1 sm:mt-0">{edu?.year}</span>
        </div>
      </div>
    ));
  };

  return (
    <div className={`bg-background border rounded-lg p-6 h-full overflow-y-auto ${className}`}>
      {/* Header */}
      <div className="text-center mb-8 pb-6 border-b">
        <h1 className="text-2xl font-bold text-foreground mb-2">
          {resumeData?.personalInfo?.name}
        </h1>
        <p className="text-lg text-primary font-medium mb-3">
          {resumeData?.personalInfo?.title}
        </p>
        <div className="flex flex-wrap justify-center gap-4 text-sm text-muted-foreground">
          <div className="flex items-center space-x-1">
            <Icon name="Mail" size={14} />
            <span>{resumeData?.personalInfo?.email}</span>
          </div>
          <div className="flex items-center space-x-1">
            <Icon name="Phone" size={14} />
            <span>{resumeData?.personalInfo?.phone}</span>
          </div>
          <div className="flex items-center space-x-1">
            <Icon name="MapPin" size={14} />
            <span>{resumeData?.personalInfo?.location}</span>
          </div>
        </div>
      </div>
      {/* Professional Summary */}
      {renderSection(
        'Professional Summary',
        <p className="whitespace-pre-line">{resumeData?.summary}</p>,
        'summary'
      )}
      {/* Skills */}
      {renderSection(
        'Core Skills',
        <div className="flex flex-wrap gap-2">
          {resumeData?.skills?.map((skill, index) => (
            <span
              key={index}
              className="px-3 py-1 bg-muted text-muted-foreground text-sm rounded-full"
            >
              {skill}
            </span>
          ))}
        </div>,
        'skills'
      )}
      {/* Experience */}
      {renderSection(
        'Professional Experience',
        renderExperience(resumeData?.experience),
        'experience'
      )}
      {/* Education */}
      {renderSection(
        'Education',
        renderEducation(resumeData?.education),
        'education'
      )}
    </div>
  );
};

export default ResumePreview;