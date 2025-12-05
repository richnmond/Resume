import React from 'react';
import Icon from '../../../components/AppIcon';

const FormProgress = ({ formData, className = '' }) => {
  const calculateProgress = () => {
    let totalFields = 0;
    let completedFields = 0;

    // Personal Info (6 required fields)
    const personalInfo = formData?.personalInfo || {};
    const personalRequired = ['firstName', 'lastName', 'title', 'email', 'phone'];
    totalFields += personalRequired?.length;
    completedFields += personalRequired?.filter(field => personalInfo?.[field]?.trim())?.length;

    // Professional Summary (1 required field)
    totalFields += 1;
    if (formData?.professionalSummary?.trim()) completedFields += 1;

    // Work Experience (at least 1 required)
    totalFields += 1;
    if (formData?.workExperience?.length > 0) {
      const hasCompleteExperience = formData?.workExperience?.some(exp => 
        exp?.company?.trim() && exp?.position?.trim() && exp?.startDate && exp?.description?.trim()
      );
      if (hasCompleteExperience) completedFields += 1;
    }

    // Education (at least 1 required)
    totalFields += 1;
    if (formData?.education?.length > 0) {
      const hasCompleteEducation = formData?.education?.some(edu => 
        edu?.institution?.trim() && edu?.degree?.trim() && edu?.field?.trim()
      );
      if (hasCompleteEducation) completedFields += 1;
    }

    // Skills (at least 3 required)
    totalFields += 1;
    if (formData?.skills?.length >= 3) completedFields += 1;

    return Math.round((completedFields / totalFields) * 100);
  };

  const progress = calculateProgress();
  const isComplete = progress === 100;

  const getProgressColor = () => {
    if (progress >= 80) return 'var(--color-success)';
    if (progress >= 50) return 'var(--color-warning)';
    return 'var(--color-primary)';
  };

  const getProgressMessage = () => {
    if (isComplete) return 'Resume is complete and ready for AI enhancement!';
    if (progress >= 80) return 'Almost done! Just a few more details needed.';
    if (progress >= 50) return 'Great progress! Keep adding your information.';
    return 'Get started by filling out your personal information.';
  };

  return (
    <div className={`bg-card border rounded-lg p-4 ${className}`}>
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center space-x-2">
          <Icon 
            name={isComplete ? "CheckCircle" : "BarChart3"} 
            size={18} 
            color={getProgressColor()} 
          />
          <h3 className="font-semibold text-foreground">Form Progress</h3>
        </div>
        <span className="text-sm font-medium" style={{ color: getProgressColor() }}>
          {progress}%
        </span>
      </div>
      <div className="space-y-3">
        {/* Progress Bar */}
        <div className="w-full bg-muted rounded-full h-2">
          <div
            className="h-2 rounded-full transition-all duration-500 ease-out"
            style={{ 
              width: `${progress}%`,
              backgroundColor: getProgressColor()
            }}
          />
        </div>

        {/* Progress Message */}
        <p className="text-sm text-muted-foreground">
          {getProgressMessage()}
        </p>

        {/* Section Checklist */}
        <div className="space-y-2 text-xs">
          <div className="flex items-center space-x-2">
            <Icon 
              name={formData?.personalInfo?.firstName ? "CheckCircle" : "Circle"} 
              size={14} 
              color={formData?.personalInfo?.firstName ? "var(--color-success)" : "var(--color-muted-foreground)"} 
            />
            <span className={formData?.personalInfo?.firstName ? "text-foreground" : "text-muted-foreground"}>
              Personal Information
            </span>
          </div>
          
          <div className="flex items-center space-x-2">
            <Icon 
              name={formData?.professionalSummary ? "CheckCircle" : "Circle"} 
              size={14} 
              color={formData?.professionalSummary ? "var(--color-success)" : "var(--color-muted-foreground)"} 
            />
            <span className={formData?.professionalSummary ? "text-foreground" : "text-muted-foreground"}>
              Professional Summary
            </span>
          </div>
          
          <div className="flex items-center space-x-2">
            <Icon 
              name={formData?.workExperience?.length > 0 ? "CheckCircle" : "Circle"} 
              size={14} 
              color={formData?.workExperience?.length > 0 ? "var(--color-success)" : "var(--color-muted-foreground)"} 
            />
            <span className={formData?.workExperience?.length > 0 ? "text-foreground" : "text-muted-foreground"}>
              Work Experience
            </span>
          </div>
          
          <div className="flex items-center space-x-2">
            <Icon 
              name={formData?.education?.length > 0 ? "CheckCircle" : "Circle"} 
              size={14} 
              color={formData?.education?.length > 0 ? "var(--color-success)" : "var(--color-muted-foreground)"} 
            />
            <span className={formData?.education?.length > 0 ? "text-foreground" : "text-muted-foreground"}>
              Education
            </span>
          </div>
          
          <div className="flex items-center space-x-2">
            <Icon 
              name={formData?.skills?.length >= 3 ? "CheckCircle" : "Circle"} 
              size={14} 
              color={formData?.skills?.length >= 3 ? "var(--color-success)" : "var(--color-muted-foreground)"} 
            />
            <span className={formData?.skills?.length >= 3 ? "text-foreground" : "text-muted-foreground"}>
              Skills ({formData?.skills?.length || 0}/3 minimum)
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FormProgress;