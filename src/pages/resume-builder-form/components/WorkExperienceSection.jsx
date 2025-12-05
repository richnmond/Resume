import React from 'react';
import Button from '../../../components/ui/Button';
import Input from '../../../components/ui/Input';
import Icon from '../../../components/AppIcon';

const WorkExperienceSection = ({ 
  formData, 
  updateFormData, 
  errors = {}, 
  isExpanded, 
  onToggle 
}) => {
  const experiences = formData?.workExperience || [];

  const addExperience = () => {
    const newExperience = {
      id: Date.now(),
      company: '',
      position: '',
      startDate: '',
      endDate: '',
      current: false,
      description: ''
    };
    updateFormData('workExperience', [...experiences, newExperience]);
  };

  const updateExperience = (id, field, value) => {
    const updatedExperiences = experiences?.map(exp => 
      exp?.id === id ? { ...exp, [field]: value } : exp
    );
    updateFormData('workExperience', updatedExperiences);
  };

  const removeExperience = (id) => {
    const updatedExperiences = experiences?.filter(exp => exp?.id !== id);
    updateFormData('workExperience', updatedExperiences);
  };

  return (
    <div className="bg-card rounded-lg border shadow-professional-sm">
      <button
        type="button"
        onClick={onToggle}
        className="w-full px-6 py-4 flex items-center justify-between text-left hover:bg-muted/50 transition-colors duration-150 rounded-t-lg"
      >
        <div className="flex items-center space-x-3">
          <div className="w-8 h-8 bg-success/10 rounded-lg flex items-center justify-center">
            <Icon name="Briefcase" size={18} color="var(--color-success)" />
          </div>
          <div>
            <h3 className="font-semibold text-foreground">Work Experience</h3>
            <p className="text-sm text-muted-foreground">Your professional background</p>
          </div>
        </div>
        <div className="flex items-center space-x-2">
          {experiences?.length > 0 && (
            <span className="text-xs bg-primary/10 text-primary px-2 py-1 rounded-full">
              {experiences?.length} {experiences?.length === 1 ? 'job' : 'jobs'}
            </span>
          )}
          <Icon 
            name={isExpanded ? "ChevronUp" : "ChevronDown"} 
            size={20} 
            color="var(--color-muted-foreground)" 
          />
        </div>
      </button>
      {isExpanded && (
        <div className="px-6 pb-6 space-y-6 animate-fade-in-stagger">
          {experiences?.map((experience, index) => (
            <div key={experience?.id} className="border rounded-lg p-4 bg-muted/20">
              <div className="flex items-center justify-between mb-4">
                <h4 className="font-medium text-foreground">
                  Experience #{index + 1}
                </h4>
                {experiences?.length > 1 && (
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => removeExperience(experience?.id)}
                    iconName="Trash2"
                    className="text-error hover:text-error hover:bg-error/10"
                  >
                    Remove
                  </Button>
                )}
              </div>

              <div className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <Input
                    label="Company Name"
                    type="text"
                    placeholder="Google Inc."
                    value={experience?.company}
                    onChange={(e) => updateExperience(experience?.id, 'company', e?.target?.value)}
                    error={errors?.[`experience_${experience?.id}_company`]}
                    required
                  />
                  <Input
                    label="Job Title"
                    type="text"
                    placeholder="Senior Software Engineer"
                    value={experience?.position}
                    onChange={(e) => updateExperience(experience?.id, 'position', e?.target?.value)}
                    error={errors?.[`experience_${experience?.id}_position`]}
                    required
                  />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <Input
                    label="Start Date"
                    type="date"
                    value={experience?.startDate}
                    onChange={(e) => updateExperience(experience?.id, 'startDate', e?.target?.value)}
                    error={errors?.[`experience_${experience?.id}_startDate`]}
                    required
                  />
                  <div className="space-y-2">
                    <Input
                      label="End Date"
                      type="date"
                      value={experience?.endDate}
                      onChange={(e) => updateExperience(experience?.id, 'endDate', e?.target?.value)}
                      error={errors?.[`experience_${experience?.id}_endDate`]}
                      disabled={experience?.current}
                    />
                    <label className="flex items-center space-x-2 text-sm">
                      <input
                        type="checkbox"
                        checked={experience?.current}
                        onChange={(e) => {
                          updateExperience(experience?.id, 'current', e?.target?.checked);
                          if (e?.target?.checked) {
                            updateExperience(experience?.id, 'endDate', '');
                          }
                        }}
                        className="rounded border-border"
                      />
                      <span className="text-muted-foreground">I currently work here</span>
                    </label>
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">
                    Job Description *
                  </label>
                  <textarea
                    className="w-full min-h-[100px] px-3 py-2 border border-border rounded-lg resize-none focus:outline-none focus:ring-2 focus:ring-ring transition-colors duration-150"
                    placeholder="• Developed and maintained web applications using React and Node.js\n• Led a team of 5 developers to deliver projects on time\n• Improved application performance by 40% through optimization"
                    value={experience?.description}
                    onChange={(e) => updateExperience(experience?.id, 'description', e?.target?.value)}
                  />
                  <p className="text-xs text-muted-foreground mt-1 flex items-center space-x-1">
                    <Icon name="Info" size={12} />
                    <span>Use bullet points and include quantifiable achievements</span>
                  </p>
                </div>
              </div>
            </div>
          ))}

          <Button
            variant="outline"
            onClick={addExperience}
            iconName="Plus"
            iconPosition="left"
            className="w-full border-dashed"
          >
            Add Work Experience
          </Button>

          {experiences?.length === 0 && (
            <div className="text-center py-8 text-muted-foreground">
              <Icon name="Briefcase" size={48} className="mx-auto mb-3 opacity-50" />
              <p className="text-sm">No work experience added yet</p>
              <p className="text-xs">Click "Add Work Experience" to get started</p>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default WorkExperienceSection;