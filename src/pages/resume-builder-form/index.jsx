import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import NavigationHeader from '../../components/ui/NavigationHeader';
import WorkflowActions from '../../components/ui/WorkflowActions';
import PersonalInfoSection from './components/PersonalInfoSection';
import ProfessionalSummarySection from './components/ProfessionalSummarySection';
import WorkExperienceSection from './components/WorkExperienceSection';
import EducationSection from './components/EducationSection';
import SkillsSection from './components/SkillsSection';
import ResumePreview from './components/ResumePreview';
import FormProgress from './components/FormProgress';
import Icon from '../../components/AppIcon';

const ResumeBuilderForm = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    personalInfo: {
      firstName: '',
      lastName: '',
      title: '',
      email: '',
      phone: '',
      city: '',
      state: '',
      linkedin: ''
    },
    professionalSummary: '',
    workExperience: [],
    education: [],
    skills: []
  });

  const [expandedSections, setExpandedSections] = useState({
    personalInfo: true,
    professionalSummary: false,
    workExperience: false,
    education: false,
    skills: false
  });

  const [errors, setErrors] = useState({});
  const [isAutoSaving, setIsAutoSaving] = useState(false);

  // Auto-save functionality
  useEffect(() => {
    const saveTimer = setTimeout(() => {
      setIsAutoSaving(true);
      localStorage.setItem('resumeFormData', JSON.stringify(formData));
      setTimeout(() => setIsAutoSaving(false), 1000);
    }, 2000);

    return () => clearTimeout(saveTimer);
  }, [formData]);

  // Load saved data on mount
  useEffect(() => {
    const savedData = localStorage.getItem('resumeFormData');
    if (savedData) {
      try {
        const parsedData = JSON.parse(savedData);
        setFormData(parsedData);
      } catch (error) {
        console.error('Error loading saved form data:', error);
      }
    }
  }, []);

  const updateFormData = (section, data) => {
    setFormData(prev => ({
      ...prev,
      [section]: data
    }));
    
    // Clear errors for the updated section
    if (errors?.[section]) {
      setErrors(prev => ({
        ...prev,
        [section]: undefined
      }));
    }
  };

  const toggleSection = (section) => {
    setExpandedSections(prev => ({
      ...prev,
      [section]: !prev?.[section]
    }));
  };

  const validateForm = () => {
    const newErrors = {};

    // Personal Info validation
    const personalInfo = formData?.personalInfo;
    if (!personalInfo?.firstName?.trim()) newErrors.firstName = 'First name is required';
    if (!personalInfo?.lastName?.trim()) newErrors.lastName = 'Last name is required';
    if (!personalInfo?.title?.trim()) newErrors.title = 'Professional title is required';
    if (!personalInfo?.email?.trim()) newErrors.email = 'Email is required';
    if (!personalInfo?.phone?.trim()) newErrors.phone = 'Phone number is required';

    // Professional Summary validation
    if (!formData?.professionalSummary?.trim()) {
      newErrors.professionalSummary = 'Professional summary is required';
    } else if (formData?.professionalSummary?.length < 50) {
      newErrors.professionalSummary = 'Professional summary should be at least 50 characters';
    }

    // Work Experience validation
    if (!formData?.workExperience || formData?.workExperience?.length === 0) {
      newErrors.workExperience = 'At least one work experience is required';
    }

    // Education validation
    if (!formData?.education || formData?.education?.length === 0) {
      newErrors.education = 'At least one education entry is required';
    }

    // Skills validation
    if (!formData?.skills || formData?.skills?.length < 3) {
      newErrors.skills = 'At least 3 skills are required';
    }

    setErrors(newErrors);
    return Object.keys(newErrors)?.length === 0;
  };

  const handleNext = () => {
    if (validateForm()) {
      localStorage.setItem('resumeFormData', JSON.stringify(formData));
      navigate('/ai-enhancement-processing');
    } else {
      // Expand sections with errors
      const sectionsWithErrors = Object.keys(errors);
      const newExpandedSections = { ...expandedSections };
      
      if (errors?.firstName || errors?.lastName || errors?.title || errors?.email || errors?.phone) {
        newExpandedSections.personalInfo = true;
      }
      if (errors?.professionalSummary) newExpandedSections.professionalSummary = true;
      if (errors?.workExperience) newExpandedSections.workExperience = true;
      if (errors?.education) newExpandedSections.education = true;
      if (errors?.skills) newExpandedSections.skills = true;
      
      setExpandedSections(newExpandedSections);
    }
  };

  const canProceed = () => {
    const { personalInfo, professionalSummary, workExperience, education, skills } = formData;
    return (
      personalInfo?.firstName?.trim() &&
      personalInfo?.lastName?.trim() &&
      personalInfo?.title?.trim() &&
      personalInfo?.email?.trim() &&
      personalInfo?.phone?.trim() &&
      professionalSummary?.trim() &&
      workExperience?.length > 0 &&
      education?.length > 0 &&
      skills?.length >= 3
    );
  };

  return (
    <div className="min-h-screen bg-background">
      <NavigationHeader 
        currentStep={1} 
        totalSteps={5} 
        onStepChange={() => {}} 
      />
      <div className="pt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          {/* Header */}
          <div className="text-center mb-8">
            <h1 className="text-3xl font-bold text-foreground mb-2">
              Build Your Resume
            </h1>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Fill out your information below. Our AI will enhance and optimize your content for maximum impact with recruiters and ATS systems.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Form Section */}
            <div className="lg:col-span-2 space-y-6">
              {/* Auto-save indicator */}
              {isAutoSaving && (
                <div className="flex items-center justify-center p-2 bg-success/10 text-success rounded-lg text-sm">
                  <Icon name="Check" size={16} className="mr-2" />
                  Changes saved automatically
                </div>
              )}

              {/* Form Sections */}
              <PersonalInfoSection
                formData={formData}
                updateFormData={updateFormData}
                errors={errors}
                isExpanded={expandedSections?.personalInfo}
                onToggle={() => toggleSection('personalInfo')}
              />

              <ProfessionalSummarySection
                formData={formData}
                updateFormData={updateFormData}
                errors={errors}
                isExpanded={expandedSections?.professionalSummary}
                onToggle={() => toggleSection('professionalSummary')}
              />

              <WorkExperienceSection
                formData={formData}
                updateFormData={updateFormData}
                errors={errors}
                isExpanded={expandedSections?.workExperience}
                onToggle={() => toggleSection('workExperience')}
              />

              <EducationSection
                formData={formData}
                updateFormData={updateFormData}
                errors={errors}
                isExpanded={expandedSections?.education}
                onToggle={() => toggleSection('education')}
              />

              <SkillsSection
                formData={formData}
                updateFormData={updateFormData}
                errors={errors}
                isExpanded={expandedSections?.skills}
                onToggle={() => toggleSection('skills')}
              />

              {/* Error Summary */}
              {Object.keys(errors)?.length > 0 && (
                <div className="bg-error/10 border border-error/20 rounded-lg p-4">
                  <div className="flex items-center space-x-2 mb-2">
                    <Icon name="AlertCircle" size={18} color="var(--color-error)" />
                    <h3 className="font-medium text-error">Please fix the following errors:</h3>
                  </div>
                  <ul className="text-sm text-error space-y-1">
                    {Object.entries(errors)?.map(([field, error]) => (
                      <li key={field}>• {error}</li>
                    ))}
                  </ul>
                </div>
              )}
            </div>

            {/* Preview Section */}
            <div className="space-y-6">
              <FormProgress formData={formData} />
              
              <div className="sticky top-24">
                <ResumePreview formData={formData} />
              </div>
            </div>
          </div>

          {/* Actions */}
          <div className="mt-12 pt-8 border-t">
            <WorkflowActions
              currentStep={1}
              onNext={handleNext}
              onBack={() => navigate(-1)}
              onGetStarted={() => {}}
              onExport={() => {}}
              canProceed={canProceed()}
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default ResumeBuilderForm;