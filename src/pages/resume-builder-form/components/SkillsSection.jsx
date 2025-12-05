import React, { useState } from 'react';
import Button from '../../../components/ui/Button';
import Input from '../../../components/ui/Input';
import Icon from '../../../components/AppIcon';

const SkillsSection = ({ 
  formData, 
  updateFormData, 
  errors = {}, 
  isExpanded, 
  onToggle 
}) => {
  const [newSkill, setNewSkill] = useState('');
  const skills = formData?.skills || [];

  const skillCategories = [
    { name: 'Technical Skills', icon: 'Code', color: 'var(--color-primary)' },
    { name: 'Soft Skills', icon: 'Users', color: 'var(--color-accent)' },
    { name: 'Languages', icon: 'Globe', color: 'var(--color-success)' },
    { name: 'Tools & Software', icon: 'Settings', color: 'var(--color-warning)' }
  ];

  const suggestedSkills = {
    'Technical Skills': ['JavaScript', 'React', 'Node.js', 'Python', 'SQL', 'AWS', 'Docker', 'Git'],
    'Soft Skills': ['Leadership', 'Communication', 'Problem Solving', 'Team Collaboration', 'Project Management'],
    'Languages': ['English (Native)', 'Spanish (Fluent)', 'French (Conversational)', 'Mandarin (Basic)'],
    'Tools & Software': ['Microsoft Office', 'Adobe Creative Suite', 'Slack', 'Jira', 'Figma', 'Salesforce']
  };

  const addSkill = (skillText = newSkill) => {
    if (skillText?.trim() && !skills?.some(skill => skill?.name?.toLowerCase() === skillText?.toLowerCase())) {
      const newSkillObj = {
        id: Date.now(),
        name: skillText?.trim(),
        category: 'Technical Skills',
        level: 'Intermediate'
      };
      updateFormData('skills', [...skills, newSkillObj]);
      setNewSkill('');
    }
  };

  const removeSkill = (id) => {
    const updatedSkills = skills?.filter(skill => skill?.id !== id);
    updateFormData('skills', updatedSkills);
  };

  const updateSkill = (id, field, value) => {
    const updatedSkills = skills?.map(skill => 
      skill?.id === id ? { ...skill, [field]: value } : skill
    );
    updateFormData('skills', updatedSkills);
  };

  const handleKeyPress = (e) => {
    if (e?.key === 'Enter') {
      e?.preventDefault();
      addSkill();
    }
  };

  return (
    <div className="bg-card rounded-lg border shadow-professional-sm">
      <button
        type="button"
        onClick={onToggle}
        className="w-full px-6 py-4 flex items-center justify-between text-left hover:bg-muted/50 transition-colors duration-150 rounded-t-lg"
      >
        <div className="flex items-center space-x-3">
          <div className="w-8 h-8 bg-secondary/10 rounded-lg flex items-center justify-center">
            <Icon name="Star" size={18} color="var(--color-secondary)" />
          </div>
          <div>
            <h3 className="font-semibold text-foreground">Skills</h3>
            <p className="text-sm text-muted-foreground">Technical and soft skills</p>
          </div>
        </div>
        <div className="flex items-center space-x-2">
          {skills?.length > 0 && (
            <span className="text-xs bg-primary/10 text-primary px-2 py-1 rounded-full">
              {skills?.length} {skills?.length === 1 ? 'skill' : 'skills'}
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
          {/* Add New Skill */}
          <div className="flex space-x-2">
            <Input
              placeholder="Add a skill (e.g., JavaScript, Leadership)"
              value={newSkill}
              onChange={(e) => setNewSkill(e?.target?.value)}
              onKeyPress={handleKeyPress}
              className="flex-1"
            />
            <Button
              variant="default"
              onClick={() => addSkill()}
              iconName="Plus"
              disabled={!newSkill?.trim()}
            >
              Add
            </Button>
          </div>

          {/* Skills List */}
          {skills?.length > 0 && (
            <div className="space-y-4">
              {skillCategories?.map(category => {
                const categorySkills = skills?.filter(skill => skill?.category === category?.name);
                if (categorySkills?.length === 0) return null;

                return (
                  <div key={category?.name} className="space-y-3">
                    <div className="flex items-center space-x-2">
                      <Icon name={category?.icon} size={16} color={category?.color} />
                      <h4 className="font-medium text-foreground">{category?.name}</h4>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                      {categorySkills?.map(skill => (
                        <div key={skill?.id} className="flex items-center justify-between p-3 bg-muted/30 rounded-lg">
                          <div className="flex-1 min-w-0">
                            <input
                              type="text"
                              value={skill?.name}
                              onChange={(e) => updateSkill(skill?.id, 'name', e?.target?.value)}
                              className="w-full bg-transparent border-none outline-none font-medium text-foreground"
                            />
                            <select
                              value={skill?.level}
                              onChange={(e) => updateSkill(skill?.id, 'level', e?.target?.value)}
                              className="text-xs text-muted-foreground bg-transparent border-none outline-none"
                            >
                              <option value="Beginner">Beginner</option>
                              <option value="Intermediate">Intermediate</option>
                              <option value="Advanced">Advanced</option>
                              <option value="Expert">Expert</option>
                            </select>
                          </div>
                          <div className="flex items-center space-x-2">
                            <select
                              value={skill?.category}
                              onChange={(e) => updateSkill(skill?.id, 'category', e?.target?.value)}
                              className="text-xs bg-transparent border border-border rounded px-2 py-1"
                            >
                              {skillCategories?.map(cat => (
                                <option key={cat?.name} value={cat?.name}>{cat?.name}</option>
                              ))}
                            </select>
                            <Button
                              variant="ghost"
                              size="sm"
                              onClick={() => removeSkill(skill?.id)}
                              iconName="X"
                              className="text-error hover:text-error hover:bg-error/10"
                            />
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>
          )}

          {/* Suggested Skills */}
          <div className="space-y-4">
            <h4 className="font-medium text-foreground flex items-center space-x-2">
              <Icon name="Lightbulb" size={16} color="var(--color-accent)" />
              <span>Suggested Skills</span>
            </h4>
            {skillCategories?.map(category => (
              <div key={category?.name} className="space-y-2">
                <h5 className="text-sm font-medium text-muted-foreground">{category?.name}</h5>
                <div className="flex flex-wrap gap-2">
                  {suggestedSkills?.[category?.name]?.map(suggestedSkill => (
                    <button
                      key={suggestedSkill}
                      onClick={() => addSkill(suggestedSkill)}
                      disabled={skills?.some(skill => skill?.name?.toLowerCase() === suggestedSkill?.toLowerCase())}
                      className="px-3 py-1 text-xs bg-muted hover:bg-muted/80 text-muted-foreground hover:text-foreground rounded-full transition-colors duration-150 disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      {suggestedSkill}
                    </button>
                  ))}
                </div>
              </div>
            ))}
          </div>

          {skills?.length === 0 && (
            <div className="text-center py-8 text-muted-foreground">
              <Icon name="Star" size={48} className="mx-auto mb-3 opacity-50" />
              <p className="text-sm">No skills added yet</p>
              <p className="text-xs">Add your skills or choose from suggestions above</p>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default SkillsSection;