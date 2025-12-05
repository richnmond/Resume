import React from 'react';
import Icon from '../../../components/AppIcon';

const ProfessionalSummarySection = ({ 
  formData, 
  updateFormData, 
  errors = {}, 
  isExpanded, 
  onToggle 
}) => {
  const handleSummaryChange = (value) => {
    updateFormData('professionalSummary', value);
  };

  const wordCount = formData?.professionalSummary?.length || 0;
  const maxWords = 500;

  return (
    <div className="bg-card rounded-lg border shadow-professional-sm">
      <button
        type="button"
        onClick={onToggle}
        className="w-full px-6 py-4 flex items-center justify-between text-left hover:bg-muted/50 transition-colors duration-150 rounded-t-lg"
      >
        <div className="flex items-center space-x-3">
          <div className="w-8 h-8 bg-accent/10 rounded-lg flex items-center justify-center">
            <Icon name="FileText" size={18} color="var(--color-accent)" />
          </div>
          <div>
            <h3 className="font-semibold text-foreground">Professional Summary</h3>
            <p className="text-sm text-muted-foreground">Brief overview of your career</p>
          </div>
        </div>
        <Icon 
          name={isExpanded ? "ChevronUp" : "ChevronDown"} 
          size={20} 
          color="var(--color-muted-foreground)" 
        />
      </button>
      {isExpanded && (
        <div className="px-6 pb-6 animate-fade-in-stagger">
          <div className="space-y-2">
            <label className="block text-sm font-medium text-foreground">
              Professional Summary *
            </label>
            <textarea
              className={`w-full min-h-[120px] px-3 py-2 border rounded-lg resize-none focus:outline-none focus:ring-2 focus:ring-ring transition-colors duration-150 ${
                errors?.professionalSummary 
                  ? 'border-error focus:ring-error' :'border-border focus:ring-ring'
              }`}
              placeholder="Write a compelling summary that highlights your key achievements, skills, and career objectives. This will be enhanced by AI to make it more impactful..."
              value={formData?.professionalSummary || ''}
              onChange={(e) => handleSummaryChange(e?.target?.value)}
              maxLength={maxWords}
            />
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-2 text-xs text-muted-foreground">
                <Icon name="Info" size={14} />
                <span>AI will optimize this content for ATS compatibility</span>
              </div>
              <span className={`text-xs ${
                wordCount > maxWords * 0.8 
                  ? 'text-warning' :'text-muted-foreground'
              }`}>
                {wordCount}/{maxWords} characters
              </span>
            </div>
            {errors?.professionalSummary && (
              <p className="text-sm text-error flex items-center space-x-1">
                <Icon name="AlertCircle" size={14} />
                <span>{errors?.professionalSummary}</span>
              </p>
            )}
          </div>

          <div className="mt-4 p-4 bg-muted/30 rounded-lg">
            <div className="flex items-start space-x-2">
              <Icon name="Lightbulb" size={16} color="var(--color-accent)" className="mt-0.5" />
              <div className="text-sm text-muted-foreground">
                <p className="font-medium text-foreground mb-1">Tips for a great summary:</p>
                <ul className="space-y-1 text-xs">
                  <li>• Highlight 2-3 key achievements with numbers</li>
                  <li>• Mention your years of experience</li>
                  <li>• Include relevant industry keywords</li>
                  <li>• Focus on value you bring to employers</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ProfessionalSummarySection;