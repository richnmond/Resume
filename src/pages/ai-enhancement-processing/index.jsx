import React, { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import NavigationHeader from '../../components/ui/NavigationHeader';
import WorkflowActions from '../../components/ui/WorkflowActions';
import ProcessingProgress from './components/ProcessingProgress';
import ProcessingStages from './components/ProcessingStages';
import LivePreview from './components/LivePreview';
import ProcessingTips from './components/ProcessingTips';
import ErrorHandler from './components/ErrorHandler';

const AIEnhancementProcessing = () => {
  const navigate = useNavigate();
  const location = useLocation();
  
  // Processing state
  const [progress, setProgress] = useState(0);
  const [currentStage, setCurrentStage] = useState(0);
  const [currentStageText, setCurrentStageText] = useState('Initializing AI enhancement...');
  const [isProcessing, setIsProcessing] = useState(true);
  const [isComplete, setIsComplete] = useState(false);
  const [error, setError] = useState(null);
  
  // Resume data from previous step
  const [resumeData] = useState(location?.state?.resumeData || {});
  const [enhancedResume, setEnhancedResume] = useState({});
  
  // Preview state
  const [showPreview, setShowPreview] = useState(false);
  const [currentPreviewSection, setCurrentPreviewSection] = useState('summary');

  const stages = [
    {
      text: 'Analyzing your resume content and structure...',
      duration: 8000,
      section: 'header'
    },
    {
      text: 'Optimizing for ATS keywords and formatting...',
      duration: 12000,
      section: 'summary'
    },
    {
      text: 'Enhancing professional language and tone...',
      duration: 15000,
      section: 'experience'
    },
    {
      text: 'Finalizing improvements and quality check...',
      duration: 8000,
      section: 'skills'
    }
  ];

  // Simulate AI processing
  useEffect(() => {
    if (!isProcessing || error) return;

    let progressInterval;
    let stageTimeout;
    let currentStageIndex = 0;
    let currentProgress = 0;

    const processStage = (stageIndex) => {
      if (stageIndex >= stages?.length) {
        setIsComplete(true);
        setIsProcessing(false);
        setProgress(100);
        setCurrentStageText('Enhancement complete! Preparing your optimized resume...');
        
        // Simulate enhanced resume data
        setTimeout(() => {
          setEnhancedResume({
            name: resumeData?.name || "John Smith",
            title: resumeData?.title || "Full-Stack Software Developer",
            summary: "Results-driven Full-Stack Software Developer with 3+ years of experience designing and implementing scalable web applications...",
            // ... other enhanced fields
          });
        }, 1000);
        
        return;
      }

      const stage = stages?.[stageIndex];
      setCurrentStage(stageIndex);
      setCurrentStageText(stage?.text);
      setCurrentPreviewSection(stage?.section);

      const stageProgress = (100 / stages?.length);
      const startProgress = stageIndex * stageProgress;
      const endProgress = (stageIndex + 1) * stageProgress;

      // Animate progress for this stage
      const progressStep = (endProgress - startProgress) / (stage?.duration / 100);
      
      progressInterval = setInterval(() => {
        currentProgress += progressStep;
        if (currentProgress >= endProgress) {
          currentProgress = endProgress;
          clearInterval(progressInterval);
        }
        setProgress(Math.min(currentProgress, 100));
      }, 100);

      // Move to next stage
      stageTimeout = setTimeout(() => {
        clearInterval(progressInterval);
        processStage(stageIndex + 1);
      }, stage?.duration);
    };

    // Start processing with a small delay
    const startTimeout = setTimeout(() => {
      processStage(0);
    }, 1000);

    // Simulate potential errors (5% chance)
    const errorTimeout = setTimeout(() => {
      if (Math.random() < 0.05 && !isComplete) {
        const errorTypes = ['network', 'api', 'timeout'];
        const randomError = errorTypes?.[Math.floor(Math.random() * errorTypes?.length)];
        
        setError({
          type: randomError,
          details: 'Simulated error for demonstration purposes'
        });
        setIsProcessing(false);
        clearInterval(progressInterval);
        clearTimeout(stageTimeout);
      }
    }, Math.random() * 20000 + 10000); // Random error between 10-30 seconds

    return () => {
      clearTimeout(startTimeout);
      clearTimeout(stageTimeout);
      clearTimeout(errorTimeout);
      clearInterval(progressInterval);
    };
  }, [isProcessing, error, resumeData]);

  // Show preview after 50% progress
  useEffect(() => {
    if (progress >= 50 && !showPreview) {
      setShowPreview(true);
    }
  }, [progress, showPreview]);

  // Navigation handlers
  const handleBack = () => {
    navigate('/resume-builder-form');
  };

  const handleNext = () => {
    if (isComplete) {
      navigate('/enhanced-resume-review', {
        state: {
          originalResume: resumeData,
          enhancedResume: enhancedResume
        }
      });
    }
  };

  const handleRetry = () => {
    setError(null);
    setProgress(0);
    setCurrentStage(0);
    setIsProcessing(true);
    setIsComplete(false);
    setShowPreview(false);
  };

  const handleStepChange = (step, path) => {
    if (step <= 2) {
      navigate(path);
    }
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Navigation Header */}
      <NavigationHeader 
        currentStep={2}
        totalSteps={5}
        onStepChange={handleStepChange}
      />
      {/* Main Content */}
      <main className="pt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          {error ? (
            /* Error State */
            (<div className="flex flex-col items-center justify-center min-h-[60vh] space-y-8">
              <ErrorHandler
                error={error}
                onRetry={handleRetry}
                onGoBack={handleBack}
              />
            </div>)
          ) : (
            /* Processing State */
            (<div className="space-y-8">
              {/* Header */}
              <div className="text-center space-y-2">
                <h1 className="text-2xl md:text-3xl font-bold text-foreground">
                  {isComplete ? 'Enhancement Complete!' : 'Enhancing Your Resume'}
                </h1>
                <p className="text-muted-foreground max-w-2xl mx-auto">
                  {isComplete 
                    ? 'Your resume has been successfully optimized with AI-powered enhancements.' :'Our AI is analyzing and optimizing your resume for maximum impact with employers and ATS systems.'
                  }
                </p>
              </div>
              {/* Desktop Layout */}
              <div className="hidden lg:grid lg:grid-cols-12 gap-8">
                {/* Left Column - Progress & Stages */}
                <div className="lg:col-span-4 space-y-8">
                  <div className="flex flex-col items-center">
                    <ProcessingProgress
                      progress={progress}
                      currentStage={currentStageText}
                      isComplete={isComplete}
                    />
                  </div>
                  
                  <ProcessingStages
                    currentStageIndex={currentStage}
                    isComplete={isComplete}
                  />
                </div>

                {/* Right Column - Preview & Tips */}
                <div className="lg:col-span-8 space-y-8">
                  {showPreview && (
                    <LivePreview
                      originalResume={resumeData}
                      enhancedResume={enhancedResume}
                      currentSection={currentPreviewSection}
                    />
                  )}
                  
                  {!showPreview && (
                    <div className="flex justify-center">
                      <ProcessingTips />
                    </div>
                  )}
                </div>
              </div>
              {/* Mobile Layout */}
              <div className="lg:hidden space-y-8">
                {/* Progress */}
                <div className="flex justify-center">
                  <ProcessingProgress
                    progress={progress}
                    currentStage={currentStageText}
                    isComplete={isComplete}
                  />
                </div>

                {/* Stages */}
                <ProcessingStages
                  currentStageIndex={currentStage}
                  isComplete={isComplete}
                />

                {/* Tips or Preview */}
                {showPreview ? (
                  <LivePreview
                    originalResume={resumeData}
                    enhancedResume={enhancedResume}
                    currentSection={currentPreviewSection}
                  />
                ) : (
                  <div className="flex justify-center">
                    <ProcessingTips />
                  </div>
                )}
              </div>
              {/* Actions */}
              <div className="flex justify-center pt-8">
                <WorkflowActions
                  currentStep={2}
                  onBack={handleBack}
                  onNext={handleNext}
                  onGetStarted={() => {}}
                  onExport={() => {}}
                  isProcessing={isProcessing}
                  canProceed={isComplete}
                />
              </div>
            </div>)
          )}
        </div>
      </main>
    </div>
  );
};

export default AIEnhancementProcessing;