import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import NavigationHeader from '../../components/ui/NavigationHeader';
import WorkflowActions from '../../components/ui/WorkflowActions';
import ComparisonToggle from './components/ComparisonToggle';
import ResumePreview from './components/ResumePreview';
import ChangeSummary from './components/ChangeSummary';
import ActionPanel from './components/ActionPanel';
import ZoomControls from './components/ZoomControls';
import Icon from '../../components/AppIcon';

const EnhancedResumeReview = () => {
  const navigate = useNavigate();
  const [activeView, setActiveView] = useState('enhanced');
  const [zoomLevel, setZoomLevel] = useState(100);
  const [acceptedChanges, setAcceptedChanges] = useState(new Set());
  const [isProcessing, setIsProcessing] = useState(false);

  // Mock resume data
  const originalResumeData = {
    personalInfo: {
      name: "Sarah Johnson",
      title: "Software Developer",
      email: "sarah.johnson@email.com",
      phone: "(555) 123-4567",
      location: "San Francisco, CA"
    },
    summary: `I am a software developer with 3 years of experience. I have worked on various projects using different technologies. I am looking for new opportunities to grow my career.`,
    skills: ["JavaScript", "React", "Node.js", "Python", "SQL", "Git"],
    experience: [
      {
        position: "Software Developer",
        company: "Tech Solutions Inc.",
        duration: "2021 - Present",
        achievements: [
          "Developed web applications using React and Node.js",
          "Worked with databases and APIs",
          "Collaborated with team members on projects"
        ]
      },
      {
        position: "Junior Developer",
        company: "StartupXYZ",
        duration: "2020 - 2021",
        achievements: [
          "Built features for mobile app",
          "Fixed bugs and improved performance",
          "Learned new technologies"
        ]
      }
    ],
    education: [
      {
        degree: "Bachelor of Science in Computer Science",
        institution: "University of California, Berkeley",
        year: "2020"
      }
    ]
  };

  const enhancedResumeData = {
    personalInfo: {
      name: "Sarah Johnson",
      title: "Full-Stack Software Engineer",
      email: "sarah.johnson@email.com",
      phone: "(555) 123-4567",
      location: "San Francisco, CA"
    },
    summary: `Results-driven Full-Stack Software Engineer with 3+ years of experience developing scalable web applications and RESTful APIs. Proven track record of delivering high-quality solutions using modern JavaScript frameworks, with expertise in React, Node.js, and database optimization. Passionate about clean code, agile methodologies, and continuous learning in emerging technologies.`,
    skills: ["JavaScript", "React.js", "Node.js", "Python", "PostgreSQL", "Git", "RESTful APIs", "Agile/Scrum", "AWS", "Docker"],
    experience: [
      {
        position: "Full-Stack Software Engineer",
        company: "Tech Solutions Inc.",
        duration: "2021 - Present",
        achievements: [
          "Architected and developed 5+ responsive web applications using React.js and Node.js, serving 10,000+ active users",
          "Optimized database queries and API endpoints, reducing response times by 40% and improving user experience",
          "Collaborated with cross-functional teams in Agile environment to deliver features 25% faster than project timelines"
        ]
      },
      {
        position: "Junior Software Developer",
        company: "StartupXYZ",
        duration: "2020 - 2021",
        achievements: [
          "Developed and maintained mobile-responsive features for React Native application with 5,000+ downloads",
          "Identified and resolved 50+ critical bugs, improving application stability by 30%",
          "Rapidly acquired proficiency in new technologies including GraphQL and TypeScript within 3 months"
        ]
      }
    ],
    education: [
      {
        degree: "Bachelor of Science in Computer Science",
        institution: "University of California, Berkeley",
        year: "2020"
      }
    ]
  };

  // Mock AI enhancement changes
  const aiChanges = [
    {
      id: 1,
      type: 'tone',
      section: 'Professional Summary',
      title: 'Professional Language Enhancement',
      description: 'Improved tone and added quantifiable achievements',
      before: `I am a software developer with 3 years of experience. I have worked on various projects using different technologies. I am looking for new opportunities to grow my career.`,
      after: `Results-driven Full-Stack Software Engineer with 3+ years of experience developing scalable web applications and RESTful APIs. Proven track record of delivering high-quality solutions using modern JavaScript frameworks, with expertise in React, Node.js, and database optimization.`,
      rationale: 'Enhanced professional tone, added specific technologies, and emphasized results-driven approach to appeal to hiring managers.',
      status: 'pending'
    },
    {
      id: 2,
      type: 'keyword',
      section: 'Skills',
      title: 'ATS Keyword Optimization',
      description: 'Added industry-relevant keywords and technologies',
      before: `JavaScript, React, Node.js, Python, SQL, Git`,
      after: `JavaScript, React.js, Node.js, Python, PostgreSQL, Git, RESTful APIs, Agile/Scrum, AWS, Docker`,
      rationale: 'Added specific framework versions, cloud technologies, and methodologies commonly searched by ATS systems.',
      status: 'pending'
    },
    {
      id: 3,
      type: 'content',
      section: 'Experience',
      title: 'Achievement Quantification',
      description: 'Added metrics and specific accomplishments',
      before: `Developed web applications using React and Node.js`,
      after: `Architected and developed 5+ responsive web applications using React.js and Node.js, serving 10,000+ active users`,
      rationale: 'Quantified achievements with specific numbers and user impact to demonstrate measurable value to employers.',
      status: 'pending'
    },
    {
      id: 4,
      type: 'format',
      section: 'Job Titles',
      title: 'Title Standardization',
      description: 'Updated job titles to industry standards',
      before: `Software Developer`,
      after: `Full-Stack Software Engineer`,
      rationale: 'Aligned job title with current industry standards and better reflects full-stack capabilities.',
      status: 'pending'
    }
  ];

  const [changes, setChanges] = useState(aiChanges);

  useEffect(() => {
    // Simulate loading state
    setIsProcessing(true);
    const timer = setTimeout(() => {
      setIsProcessing(false);
    }, 1000);

    return () => clearTimeout(timer);
  }, []);

  const handleAcceptChange = (changeId) => {
    setAcceptedChanges(prev => new Set([...prev, changeId]));
    setChanges(prev => 
      prev?.map(change => 
        change?.id === changeId 
          ? { ...change, status: 'accepted' }
          : change
      )
    );
  };

  const handleRejectChange = (changeId) => {
    setAcceptedChanges(prev => {
      const newSet = new Set(prev);
      newSet?.delete(changeId);
      return newSet;
    });
    setChanges(prev => 
      prev?.map(change => 
        change?.id === changeId 
          ? { ...change, status: 'rejected' }
          : change
      )
    );
  };

  const handleAcceptAll = () => {
    const allChangeIds = changes?.map(change => change?.id);
    setAcceptedChanges(new Set(allChangeIds));
    setChanges(prev => 
      prev?.map(change => ({ ...change, status: 'accepted' }))
    );
  };

  const handleRequestRevisions = () => {
    // Navigate back to AI processing with revision request
    navigate('/ai-enhancement-processing', { 
      state: { requestRevisions: true } 
    });
  };

  const handleProceedToTemplates = () => {
    navigate('/template-selection');
  };

  const handleBack = () => {
    navigate('/ai-enhancement-processing');
  };

  const getHighlightedSections = () => {
    const acceptedChangeIds = Array.from(acceptedChanges);
    const sections = [];
    
    acceptedChangeIds?.forEach(changeId => {
      const change = changes?.find(c => c?.id === changeId);
      if (change) {
        switch (change?.section) {
          case 'Professional Summary': sections?.push('summary');
            break;
          case 'Skills': sections?.push('skills');
            break;
          case 'Experience': sections?.push('experience');
            break;
          default:
            break;
        }
      }
    });
    
    return sections;
  };

  return (
    <div className="min-h-screen bg-background">
      <NavigationHeader 
        currentStep={3}
        totalSteps={5}
        onStepChange={(step, path) => navigate(path)}
      />
      <div className="pt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          {/* Header */}
          <div className="mb-8">
            <div className="flex items-center space-x-3 mb-4">
              <div className="w-10 h-10 bg-success/10 rounded-lg flex items-center justify-center">
                <Icon name="Eye" size={20} className="text-success" />
              </div>
              <div>
                <h1 className="text-2xl font-bold text-foreground">
                  Review Enhanced Resume
                </h1>
                <p className="text-muted-foreground">
                  Compare your original resume with AI-enhanced version
                </p>
              </div>
            </div>

            {/* Controls */}
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
              <ComparisonToggle 
                activeView={activeView}
                onViewChange={setActiveView}
              />
              <ZoomControls 
                zoomLevel={zoomLevel}
                onZoomChange={setZoomLevel}
              />
            </div>
          </div>

          {/* Main Content */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Resume Preview Area */}
            <div className="lg:col-span-2">
              {activeView === 'split' ? (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 h-[800px]">
                  <div>
                    <h3 className="text-lg font-semibold text-foreground mb-4 flex items-center">
                      <Icon name="FileText" size={20} className="mr-2" />
                      Original Resume
                    </h3>
                    <ResumePreview 
                      resumeData={originalResumeData}
                      type="original"
                      className="h-full"
                      style={{ transform: `scale(${zoomLevel / 100})`, transformOrigin: 'top left' }}
                    />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-foreground mb-4 flex items-center">
                      <Icon name="Sparkles" size={20} className="mr-2 text-success" />
                      Enhanced Resume
                    </h3>
                    <ResumePreview 
                      resumeData={enhancedResumeData}
                      type="enhanced"
                      highlights={getHighlightedSections()}
                      className="h-full"
                      style={{ transform: `scale(${zoomLevel / 100})`, transformOrigin: 'top left' }}
                    />
                  </div>
                </div>
              ) : (
                <div className="h-[800px]">
                  <h3 className="text-lg font-semibold text-foreground mb-4 flex items-center">
                    <Icon 
                      name={activeView === 'original' ? 'FileText' : 'Sparkles'} 
                      size={20} 
                      className={`mr-2 ${activeView === 'enhanced' ? 'text-success' : ''}`}
                    />
                    {activeView === 'original' ? 'Original Resume' : 'Enhanced Resume'}
                  </h3>
                  <ResumePreview 
                    resumeData={activeView === 'original' ? originalResumeData : enhancedResumeData}
                    type={activeView}
                    highlights={activeView === 'enhanced' ? getHighlightedSections() : []}
                    className="h-full"
                    style={{ transform: `scale(${zoomLevel / 100})`, transformOrigin: 'top left' }}
                  />
                </div>
              )}
            </div>

            {/* Sidebar */}
            <div className="space-y-6">
              {/* Action Panel */}
              <ActionPanel 
                onAcceptAll={handleAcceptAll}
                onRequestRevisions={handleRequestRevisions}
                onProceedToTemplates={handleProceedToTemplates}
                acceptedChanges={acceptedChanges?.size}
                totalChanges={changes?.length}
                isProcessing={isProcessing}
              />

              {/* Change Summary */}
              <ChangeSummary 
                changes={changes}
                onAcceptChange={handleAcceptChange}
                onRejectChange={handleRejectChange}
              />
            </div>
          </div>

          {/* Bottom Actions */}
          <div className="mt-12 pt-8 border-t">
            <WorkflowActions
              currentStep={3}
              onBack={handleBack}
              onNext={handleProceedToTemplates}
              onGetStarted={() => {}}
              onExport={() => {}}
              canProceed={true}
              isLoading={isProcessing}
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default EnhancedResumeReview;