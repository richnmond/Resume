import React from 'react';
import Button from '../../../components/ui/Button';
import Input from '../../../components/ui/Input';
import Icon from '../../../components/AppIcon';

const EducationSection = ({ 
  formData, 
  updateFormData, 
  errors = {}, 
  isExpanded, 
  onToggle 
}) => {
  const education = formData?.education || [];

  const addEducation = () => {
    const newEducation = {
      id: Date.now(),
      institution: '',
      degree: '',
      field: '',
      graduationDate: '',
      gpa: ''
    };
    updateFormData('education', [...education, newEducation]);
  };

  const updateEducation = (id, field, value) => {
    const updatedEducation = education?.map(edu => 
      edu?.id === id ? { ...edu, [field]: value } : edu
    );
    updateFormData('education', updatedEducation);
  };

  const removeEducation = (id) => {
    const updatedEducation = education?.filter(edu => edu?.id !== id);
    updateFormData('education', updatedEducation);
  };

  return (
    <div className="bg-card rounded-lg border shadow-professional-sm">
      <button
        type="button"
        onClick={onToggle}
        className="w-full px-6 py-4 flex items-center justify-between text-left hover:bg-muted/50 transition-colors duration-150 rounded-t-lg"
      >
        <div className="flex items-center space-x-3">
          <div className="w-8 h-8 bg-warning/10 rounded-lg flex items-center justify-center">
            <Icon name="GraduationCap" size={18} color="var(--color-warning)" />
          </div>
          <div>
            <h3 className="font-semibold text-foreground">Education</h3>
            <p className="text-sm text-muted-foreground">Academic background and qualifications</p>
          </div>
        </div>
        <div className="flex items-center space-x-2">
          {education?.length > 0 && (
            <span className="text-xs bg-primary/10 text-primary px-2 py-1 rounded-full">
              {education?.length} {education?.length === 1 ? 'degree' : 'degrees'}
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
          {education?.map((edu, index) => (
            <div key={edu?.id} className="border rounded-lg p-4 bg-muted/20">
              <div className="flex items-center justify-between mb-4">
                <h4 className="font-medium text-foreground">
                  Education #{index + 1}
                </h4>
                {education?.length > 1 && (
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => removeEducation(edu?.id)}
                    iconName="Trash2"
                    className="text-error hover:text-error hover:bg-error/10"
                  >
                    Remove
                  </Button>
                )}
              </div>

              <div className="space-y-4">
                <Input
                  label="Institution Name"
                  type="text"
                  placeholder="Stanford University"
                  value={edu?.institution}
                  onChange={(e) => updateEducation(edu?.id, 'institution', e?.target?.value)}
                  error={errors?.[`education_${edu?.id}_institution`]}
                  required
                />

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <Input
                    label="Degree"
                    type="text"
                    placeholder="Bachelor of Science"
                    value={edu?.degree}
                    onChange={(e) => updateEducation(edu?.id, 'degree', e?.target?.value)}
                    error={errors?.[`education_${edu?.id}_degree`]}
                    required
                  />
                  <Input
                    label="Field of Study"
                    type="text"
                    placeholder="Computer Science"
                    value={edu?.field}
                    onChange={(e) => updateEducation(edu?.id, 'field', e?.target?.value)}
                    error={errors?.[`education_${edu?.id}_field`]}
                    required
                  />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <Input
                    label="Graduation Date"
                    type="date"
                    value={edu?.graduationDate}
                    onChange={(e) => updateEducation(edu?.id, 'graduationDate', e?.target?.value)}
                    error={errors?.[`education_${edu?.id}_graduationDate`]}
                    required
                  />
                  <Input
                    label="GPA (Optional)"
                    type="text"
                    placeholder="3.8/4.0"
                    value={edu?.gpa}
                    onChange={(e) => updateEducation(edu?.id, 'gpa', e?.target?.value)}
                    error={errors?.[`education_${edu?.id}_gpa`]}
                    description="Include if 3.5 or higher"
                  />
                </div>
              </div>
            </div>
          ))}

          <Button
            variant="outline"
            onClick={addEducation}
            iconName="Plus"
            iconPosition="left"
            className="w-full border-dashed"
          >
            Add Education
          </Button>

          {education?.length === 0 && (
            <div className="text-center py-8 text-muted-foreground">
              <Icon name="GraduationCap" size={48} className="mx-auto mb-3 opacity-50" />
              <p className="text-sm">No education added yet</p>
              <p className="text-xs">Click "Add Education" to get started</p>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default EducationSection;