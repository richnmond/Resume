import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import NavigationHeader from '../../components/ui/NavigationHeader';
import WorkflowActions from '../../components/ui/WorkflowActions';
import TemplateCard from './components/TemplateCard';
import TemplatePreviewModal from './components/TemplatePreviewModal';
import SelectionPanel from './components/SelectionPanel';
import IndustryGuide from './components/IndustryGuide';
import Icon from '../../components/AppIcon';

const TemplateSelection = () => {
  const navigate = useNavigate();
  const [selectedTemplate, setSelectedTemplate] = useState(null);
  const [previewTemplate, setPreviewTemplate] = useState(null);
  const [selectedColor, setSelectedColor] = useState('blue');
  const [selectedFont, setSelectedFont] = useState('inter');
  const [isLoading, setIsLoading] = useState(false);

  // Mock user content from previous steps
  const [userContent] = useState({
    name: 'Sarah Johnson',
    title: 'Senior Product Manager',
    email: 'sarah.johnson@email.com',
    phone: '+1 (555) 987-6543',
    location: 'New York, NY',
    linkedin: 'linkedin.com/in/sarahjohnson',
    summary: `Results-driven Product Manager with 7+ years of experience leading cross-functional teams to deliver innovative digital products. Proven track record of increasing user engagement by 45% and driving $2M+ in annual revenue growth through data-driven product strategies and agile methodologies.`
  });

  // Template data
  const templates = [
    {
      id: 'minimalist',
      name: 'Minimalist',
      description: 'Clean, ATS-friendly design perfect for any industry',
      features: ['ATS-Optimized', 'Clean Layout', 'Professional', 'Versatile'],
      industries: ['Technology', 'Finance', 'Healthcare', 'Consulting'],
      isPremium: false,
      previewClass: 'font-sans text-gray-900'
    },
    {
      id: 'modern',
      name: 'Modern',
      description: 'Contemporary design with subtle visual elements',
      features: ['Eye-catching', 'Modern Typography', 'Color Accents', 'Creative-Friendly'],
      industries: ['Design', 'Marketing', 'Startups', 'Media'],
      isPremium: false,
      previewClass: 'font-sans text-gray-800'
    },
    {
      id: 'executive',
      name: 'Executive',
      description: 'Sophisticated template for senior-level positions',
      features: ['Premium Design', 'Executive Style', 'Elegant Typography', 'Leadership Focus'],
      industries: ['Executive', 'Finance', 'Consulting', 'Legal'],
      isPremium: true,
      previewClass: 'font-serif text-gray-900'
    },
    {
      id: 'creative',
      name: 'Creative',
      description: 'Bold design for creative professionals',
      features: ['Visual Impact', 'Creative Layout', 'Portfolio-Ready', 'Unique Design'],
      industries: ['Design', 'Creative', 'Marketing', 'Arts'],
      isPremium: true,
      previewClass: 'font-sans text-gray-800'
    }
  ];

  useEffect(() => {
    // Auto-select first template if none selected
    if (!selectedTemplate && templates?.length > 0) {
      setSelectedTemplate(templates?.[0]);
    }
  }, []);

  const handleTemplateSelect = (template) => {
    setSelectedTemplate(template);
  };

  const handlePreview = (template) => {
    setPreviewTemplate(template);
  };

  const handleClosePreview = () => {
    setPreviewTemplate(null);
  };

  const handleApplyTemplate = async (template) => {
    setIsLoading(true);
    
    // Simulate template application
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    // Save template selection to localStorage
    localStorage.setItem('selectedTemplate', JSON.stringify({
      ...template,
      customization: {
        color: selectedColor,
        font: selectedFont
      }
    }));
    
    setIsLoading(false);
    navigate('/final-export-dashboard');
  };

  const handleStepChange = (step, path) => {
    navigate(path);
  };

  const handleBack = () => {
    navigate('/enhanced-resume-review');
  };

  const handleNext = () => {
    if (selectedTemplate) {
      handleApplyTemplate(selectedTemplate);
    }
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Navigation */}
      <NavigationHeader 
        currentStep={4}
        totalSteps={5}
        onStepChange={handleStepChange}
      />
      {/* Main Content */}
      <main className="pt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          {/* Header Section */}
          <div className="text-center mb-8">
            <div className="flex items-center justify-center space-x-2 mb-4">
              <Icon name="Layout" size={32} color="var(--color-primary)" />
              <h1 className="text-3xl font-bold text-foreground">Choose Your Template</h1>
            </div>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Select a professional template that matches your industry and personal style. 
              All templates are ATS-optimized and fully customizable.
            </p>
          </div>

          {/* Content Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
            {/* Templates Grid */}
            <div className="lg:col-span-3">
              <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
                {templates?.map((template) => (
                  <TemplateCard
                    key={template?.id}
                    template={template}
                    isSelected={selectedTemplate?.id === template?.id}
                    onSelect={handleTemplateSelect}
                    onPreview={handlePreview}
                    userContent={userContent}
                  />
                ))}
              </div>

              {/* Mobile Selection Panel */}
              <div className="lg:hidden mt-8">
                <SelectionPanel
                  selectedTemplate={selectedTemplate}
                  onApply={handleApplyTemplate}
                  onColorChange={setSelectedColor}
                  onFontChange={setSelectedFont}
                  selectedColor={selectedColor}
                  selectedFont={selectedFont}
                />
              </div>
            </div>

            {/* Sidebar */}
            <div className="lg:col-span-1 space-y-6">
              {/* Desktop Selection Panel */}
              <div className="hidden lg:block">
                <SelectionPanel
                  selectedTemplate={selectedTemplate}
                  onApply={handleApplyTemplate}
                  onColorChange={setSelectedColor}
                  onFontChange={setSelectedFont}
                  selectedColor={selectedColor}
                  selectedFont={selectedFont}
                />
              </div>

              {/* Industry Guide */}
              <IndustryGuide />
            </div>
          </div>

          {/* Action Buttons */}
          <div className="mt-12 max-w-2xl mx-auto">
            <WorkflowActions
              currentStep={4}
              onBack={handleBack}
              onNext={handleNext}
              onGetStarted={() => {}}
              onExport={() => {}}
              isLoading={isLoading}
              canProceed={!!selectedTemplate}
            />
          </div>
        </div>
      </main>
      {/* Preview Modal */}
      <TemplatePreviewModal
        template={previewTemplate}
        userContent={userContent}
        isOpen={!!previewTemplate}
        onClose={handleClosePreview}
        onSelect={handleTemplateSelect}
      />
    </div>
  );
};

export default TemplateSelection;