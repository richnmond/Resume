import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import NavigationHeader from '../../components/ui/NavigationHeader';
import WorkflowActions from '../../components/ui/WorkflowActions';
import ResumePreview from './components/ResumePreview';
import ExportActions from './components/ExportActions';
import ImprovementSummary from './components/ImprovementSummary';
import NextStepsGuide from './components/NextStepsGuide';
import Icon from '../../components/AppIcon';

const FinalExportDashboard = () => {
  const navigate = useNavigate();
  const [isExporting, setIsExporting] = useState(false);
  const [activeTab, setActiveTab] = useState('export');
  const [showFullscreen, setShowFullscreen] = useState(false);
  const [zoomLevel, setZoomLevel] = useState(100);

  // Mock resume data - in real app this would come from state/context
  const resumeData = {
    name: "Sarah Johnson",
    title: "Senior Software Engineer",
    email: "sarah.johnson@email.com",
    phone: "(555) 123-4567",
    location: "San Francisco, CA",
    enhancedSummary: `Results-driven Senior Software Engineer with 8+ years of experience developing scalable web applications and leading cross-functional teams. Proven track record of delivering high-impact solutions that increased system performance by 40% and reduced deployment time by 60%. Expert in React, Node.js, and cloud technologies with strong leadership and mentoring capabilities.`,
    skills: [
      "JavaScript", "React", "Node.js", "Python", "AWS", "Docker", 
      "Kubernetes", "MongoDB", "PostgreSQL", "GraphQL", "TypeScript", "Git"
    ],
    experience: [
      {
        position: "Senior Software Engineer",
        company: "TechCorp Inc.",
        duration: "2020 - Present",
        achievements: [
          "Led development of microservices architecture serving 2M+ daily users",
          "Implemented CI/CD pipeline reducing deployment time from 2 hours to 15 minutes",
          "Mentored 5 junior developers and established code review best practices"
        ]
      },
      {
        position: "Software Engineer",
        company: "StartupXYZ",
        duration: "2018 - 2020",
        achievements: [
          "Built responsive web applications using React and Node.js",
          "Optimized database queries resulting in 50% performance improvement",
          "Collaborated with design team to implement pixel-perfect UI components"
        ]
      }
    ],
    education: {
      degree: "Bachelor of Science in Computer Science",
      institution: "University of California, Berkeley",
      year: "2018"
    }
  };

  const originalData = {
    summary: "Software engineer with experience in web development and programming.",
    skills: ["JavaScript", "HTML", "CSS", "React", "Node.js", "Python"]
  };

  const improvements = {
    keywordsAdded: 15,
    sectionsImproved: 4,
    impactStatementsAdded: 8,
    toneEnhanced: true
  };

  const tabs = [
    { id: 'export', label: 'Export & Share', icon: 'Download' },
    { id: 'summary', label: 'AI Improvements', icon: 'Zap' },
    { id: 'next-steps', label: 'Next Steps', icon: 'MapPin' }
  ];

  useEffect(() => {
    // Scroll to top on mount
    window.scrollTo(0, 0);
  }, []);

  const handleStepChange = (step, path) => {
    if (path) {
      navigate(path);
    }
  };

  const handleBack = () => {
    navigate('/template-selection');
  };

  const handleExport = async (type) => {
    setIsExporting(true);
    
    try {
      // Simulate export process
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      // Mock export actions
      switch (type) {
        case 'pdf': console.log('Exporting PDF...');
          // In real app: trigger PDF download
          break;
        case 'word': console.log('Exporting Word document...');
          // In real app: trigger DOCX download
          break;
        case 'link': console.log('Generating shareable link...');
          // In real app: create shareable link
          break;
        default:
          break;
      }
    } catch (error) {
      console.error('Export failed:', error);
    } finally {
      setIsExporting(false);
    }
  };

  const handleShare = (platform) => {
    console.log(`Sharing on ${platform}`);
    // In real app: implement sharing logic
  };

  const handleZoom = (level) => {
    setZoomLevel(level);
  };

  const handleFullscreen = () => {
    setShowFullscreen(true);
  };

  const handleNextStepAction = (action, stepId) => {
    console.log(`Action: ${action}, Step: ${stepId}`);
    // In real app: implement next step actions
  };

  return (
    <div className="min-h-screen bg-background">
      <NavigationHeader 
        currentStep={5}
        totalSteps={5}
        onStepChange={handleStepChange}
      />
      <main className="pt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          {/* Header Section */}
          <div className="text-center mb-8">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-success rounded-full mb-4">
              <Icon name="CheckCircle" size={32} color="white" strokeWidth={2} />
            </div>
            <h1 className="text-3xl sm:text-4xl font-bold text-foreground mb-4">
              🎉 Your Resume is Ready!
            </h1>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Congratulations! Your resume has been professionally enhanced with AI-powered improvements. 
              It's now optimized for ATS systems and ready to impress recruiters.
            </p>
          </div>

          {/* Tab Navigation */}
          <div className="flex justify-center mb-8">
            <div className="bg-muted rounded-lg p-1 inline-flex">
              {tabs?.map((tab) => (
                <button
                  key={tab?.id}
                  onClick={() => setActiveTab(tab?.id)}
                  className={`flex items-center space-x-2 px-4 py-2 rounded-md text-sm font-medium transition-all duration-200 ${
                    activeTab === tab?.id
                      ? 'bg-background text-foreground shadow-professional-sm'
                      : 'text-muted-foreground hover:text-foreground'
                  }`}
                >
                  <Icon name={tab?.icon} size={16} />
                  <span className="hidden sm:inline">{tab?.label}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Main Content */}
          <div className="grid lg:grid-cols-3 gap-8">
            {/* Resume Preview - Always Visible */}
            <div className="lg:col-span-1">
              <div className="sticky top-24">
                <ResumePreview
                  resumeData={resumeData}
                  selectedTemplate="Modern Professional"
                  onZoom={handleZoom}
                  onFullscreen={handleFullscreen}
                />
              </div>
            </div>

            {/* Tab Content */}
            <div className="lg:col-span-2">
              {activeTab === 'export' && (
                <ExportActions
                  onExport={handleExport}
                  onShare={handleShare}
                  resumeData={resumeData}
                />
              )}

              {activeTab === 'summary' && (
                <ImprovementSummary
                  improvements={improvements}
                  originalData={originalData}
                  enhancedData={resumeData}
                />
              )}

              {activeTab === 'next-steps' && (
                <NextStepsGuide
                  onActionClick={handleNextStepAction}
                />
              )}
            </div>
          </div>

          {/* Bottom Actions */}
          <div className="mt-12 pt-8 border-t">
            <WorkflowActions
              currentStep={5}
              onBack={handleBack}
              onNext={() => {}}
              onGetStarted={() => {}}
              onExport={() => handleExport('pdf')}
              isLoading={isExporting}
              canProceed={true}
            />
          </div>
        </div>
      </main>
      {/* Fullscreen Modal */}
      {showFullscreen && (
        <div className="fixed inset-0 bg-background z-50 overflow-auto">
          <div className="sticky top-0 bg-background border-b p-4 flex items-center justify-between">
            <h3 className="font-semibold text-foreground">Resume Preview</h3>
            <button
              onClick={() => setShowFullscreen(false)}
              className="p-2 hover:bg-muted rounded-lg transition-colors duration-200"
            >
              <Icon name="X" size={20} />
            </button>
          </div>
          <div className="p-8">
            <div className="max-w-4xl mx-auto">
              <ResumePreview
                resumeData={resumeData}
                selectedTemplate="Modern Professional"
                onZoom={handleZoom}
                onFullscreen={() => setShowFullscreen(false)}
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default FinalExportDashboard;