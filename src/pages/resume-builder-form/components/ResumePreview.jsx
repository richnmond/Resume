import React from 'react';
import Icon from '../../../components/AppIcon';

const ResumePreview = ({ formData, className = '' }) => {
  const { personalInfo, professionalSummary, workExperience, education, skills } = formData;

  const formatDate = (dateString) => {
    if (!dateString) return '';
    const date = new Date(dateString);
    return date?.toLocaleDateString('en-US', { month: 'short', year: 'numeric' });
  };

  const getSkillsByCategory = (category) => {
    return skills?.filter(skill => skill?.category === category) || [];
  };

  return (
    <div className={`bg-card border rounded-lg shadow-professional-sm ${className}`}>
      <div className="p-4 border-b">
        <div className="flex items-center space-x-2">
          <Icon name="Eye" size={18} color="var(--color-primary)" />
          <h3 className="font-semibold text-foreground">Live Preview</h3>
        </div>
        <p className="text-xs text-muted-foreground mt-1">
          Your resume updates as you type
        </p>
      </div>
      <div className="p-6 max-h-[600px] overflow-y-auto">
        <div className="space-y-6 text-sm">
          {/* Header */}
          <div className="text-center border-b pb-4">
            <h1 className="text-xl font-bold text-foreground">
              {personalInfo?.firstName || 'First'} {personalInfo?.lastName || 'Last'}
            </h1>
            <p className="text-primary font-medium mt-1">
              {personalInfo?.title || 'Professional Title'}
            </p>
            <div className="flex flex-wrap justify-center gap-4 mt-2 text-xs text-muted-foreground">
              {personalInfo?.email && (
                <span className="flex items-center space-x-1">
                  <Icon name="Mail" size={12} />
                  <span>{personalInfo?.email}</span>
                </span>
              )}
              {personalInfo?.phone && (
                <span className="flex items-center space-x-1">
                  <Icon name="Phone" size={12} />
                  <span>{personalInfo?.phone}</span>
                </span>
              )}
              {(personalInfo?.city || personalInfo?.state) && (
                <span className="flex items-center space-x-1">
                  <Icon name="MapPin" size={12} />
                  <span>{personalInfo?.city}{personalInfo?.city && personalInfo?.state && ', '}{personalInfo?.state}</span>
                </span>
              )}
            </div>
          </div>

          {/* Professional Summary */}
          {professionalSummary && (
            <div>
              <h2 className="font-semibold text-foreground mb-2 flex items-center space-x-2">
                <Icon name="FileText" size={14} />
                <span>Professional Summary</span>
              </h2>
              <p className="text-muted-foreground leading-relaxed">
                {professionalSummary}
              </p>
            </div>
          )}

          {/* Work Experience */}
          {workExperience && workExperience?.length > 0 && (
            <div>
              <h2 className="font-semibold text-foreground mb-3 flex items-center space-x-2">
                <Icon name="Briefcase" size={14} />
                <span>Work Experience</span>
              </h2>
              <div className="space-y-4">
                {workExperience?.map(exp => (
                  <div key={exp?.id} className="border-l-2 border-primary/20 pl-4">
                    <div className="flex justify-between items-start mb-1">
                      <h3 className="font-medium text-foreground">
                        {exp?.position || 'Job Title'}
                      </h3>
                      <span className="text-xs text-muted-foreground">
                        {formatDate(exp?.startDate)} - {exp?.current ? 'Present' : formatDate(exp?.endDate)}
                      </span>
                    </div>
                    <p className="text-primary text-sm font-medium mb-2">
                      {exp?.company || 'Company Name'}
                    </p>
                    {exp?.description && (
                      <div className="text-muted-foreground text-xs leading-relaxed whitespace-pre-line">
                        {exp?.description}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Education */}
          {education && education?.length > 0 && (
            <div>
              <h2 className="font-semibold text-foreground mb-3 flex items-center space-x-2">
                <Icon name="GraduationCap" size={14} />
                <span>Education</span>
              </h2>
              <div className="space-y-3">
                {education?.map(edu => (
                  <div key={edu?.id} className="border-l-2 border-accent/20 pl-4">
                    <div className="flex justify-between items-start mb-1">
                      <h3 className="font-medium text-foreground">
                        {edu?.degree || 'Degree'} {edu?.field && `in ${edu?.field}`}
                      </h3>
                      <span className="text-xs text-muted-foreground">
                        {formatDate(edu?.graduationDate)}
                      </span>
                    </div>
                    <p className="text-accent text-sm">
                      {edu?.institution || 'Institution Name'}
                    </p>
                    {edu?.gpa && (
                      <p className="text-xs text-muted-foreground">GPA: {edu?.gpa}</p>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Skills */}
          {skills && skills?.length > 0 && (
            <div>
              <h2 className="font-semibold text-foreground mb-3 flex items-center space-x-2">
                <Icon name="Star" size={14} />
                <span>Skills</span>
              </h2>
              <div className="space-y-3">
                {['Technical Skills', 'Soft Skills', 'Languages', 'Tools & Software']?.map(category => {
                  const categorySkills = getSkillsByCategory(category);
                  if (categorySkills?.length === 0) return null;
                  
                  return (
                    <div key={category}>
                      <h3 className="font-medium text-foreground text-xs mb-2">{category}</h3>
                      <div className="flex flex-wrap gap-2">
                        {categorySkills?.map(skill => (
                          <span
                            key={skill?.id}
                            className="px-2 py-1 bg-muted text-muted-foreground text-xs rounded"
                          >
                            {skill?.name}
                          </span>
                        ))}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* Empty State */}
          {!personalInfo?.firstName && !professionalSummary && (!workExperience || workExperience?.length === 0) && (
            <div className="text-center py-12 text-muted-foreground">
              <Icon name="FileText" size={48} className="mx-auto mb-4 opacity-30" />
              <p className="text-sm">Your resume preview will appear here</p>
              <p className="text-xs">Start filling out the form to see live updates</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ResumePreview;