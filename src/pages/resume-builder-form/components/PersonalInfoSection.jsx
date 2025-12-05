import React from 'react';
import Input from '../../../components/ui/Input';
import Icon from '../../../components/AppIcon';

const PersonalInfoSection = ({ 
  formData, 
  updateFormData, 
  errors = {}, 
  isExpanded, 
  onToggle 
}) => {
  const handleInputChange = (field, value) => {
    updateFormData('personalInfo', { ...formData?.personalInfo, [field]: value });
  };

  return (
    <div className="bg-card rounded-lg border shadow-professional-sm">
      <button
        type="button"
        onClick={onToggle}
        className="w-full px-6 py-4 flex items-center justify-between text-left hover:bg-muted/50 transition-colors duration-150 rounded-t-lg"
      >
        <div className="flex items-center space-x-3">
          <div className="w-8 h-8 bg-primary/10 rounded-lg flex items-center justify-center">
            <Icon name="User" size={18} color="var(--color-primary)" />
          </div>
          <div>
            <h3 className="font-semibold text-foreground">Personal Information</h3>
            <p className="text-sm text-muted-foreground">Basic details and contact info</p>
          </div>
        </div>
        <Icon 
          name={isExpanded ? "ChevronUp" : "ChevronDown"} 
          size={20} 
          color="var(--color-muted-foreground)" 
        />
      </button>
      {isExpanded && (
        <div className="px-6 pb-6 space-y-4 animate-fade-in-stagger">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Input
              label="First Name"
              type="text"
              placeholder="John"
              value={formData?.personalInfo?.firstName || ''}
              onChange={(e) => handleInputChange('firstName', e?.target?.value)}
              error={errors?.firstName}
              required
            />
            <Input
              label="Last Name"
              type="text"
              placeholder="Doe"
              value={formData?.personalInfo?.lastName || ''}
              onChange={(e) => handleInputChange('lastName', e?.target?.value)}
              error={errors?.lastName}
              required
            />
          </div>

          <Input
            label="Professional Title"
            type="text"
            placeholder="Senior Software Engineer"
            value={formData?.personalInfo?.title || ''}
            onChange={(e) => handleInputChange('title', e?.target?.value)}
            error={errors?.title}
            description="Your current or desired job title"
            required
          />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Input
              label="Email Address"
              type="email"
              placeholder="john.doe@email.com"
              value={formData?.personalInfo?.email || ''}
              onChange={(e) => handleInputChange('email', e?.target?.value)}
              error={errors?.email}
              required
            />
            <Input
              label="Phone Number"
              type="tel"
              placeholder="+1 (555) 123-4567"
              value={formData?.personalInfo?.phone || ''}
              onChange={(e) => handleInputChange('phone', e?.target?.value)}
              error={errors?.phone}
              required
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Input
              label="City"
              type="text"
              placeholder="San Francisco"
              value={formData?.personalInfo?.city || ''}
              onChange={(e) => handleInputChange('city', e?.target?.value)}
              error={errors?.city}
            />
            <Input
              label="State/Province"
              type="text"
              placeholder="CA"
              value={formData?.personalInfo?.state || ''}
              onChange={(e) => handleInputChange('state', e?.target?.value)}
              error={errors?.state}
            />
          </div>

          <Input
            label="LinkedIn Profile"
            type="url"
            placeholder="https://linkedin.com/in/johndoe"
            value={formData?.personalInfo?.linkedin || ''}
            onChange={(e) => handleInputChange('linkedin', e?.target?.value)}
            error={errors?.linkedin}
            description="Optional: Your LinkedIn profile URL"
          />
        </div>
      )}
    </div>
  );
};

export default PersonalInfoSection;