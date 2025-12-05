import React, { useState, useEffect } from 'react';
import Icon from '../../../components/AppIcon';

const ProcessingTips = () => {
  const [currentTipIndex, setCurrentTipIndex] = useState(0);

  const tips = [
    {
      icon: 'Target',
      title: 'ATS Optimization',
      description: 'We\'re adding industry-specific keywords to help your resume pass Applicant Tracking Systems used by 75% of employers.',
      stat: '75% of employers use ATS systems'
    },
    {
      icon: 'TrendingUp',
      title: 'Quantified Achievements',
      description: 'Adding numbers and metrics to your accomplishments makes them 3x more impactful to hiring managers.',
      stat: '3x more impactful with metrics'
    },
    {
      icon: 'Users',
      title: 'Professional Language',
      description: 'Enhancing your content with action verbs and professional terminology that recruiters look for.',
      stat: 'Used by top 1% of candidates'
    },
    {
      icon: 'Award',
      title: 'Industry Standards',
      description: 'Formatting your resume to match current industry standards and best practices for your field.',
      stat: '2024 formatting standards'
    },
    {
      icon: 'Eye',
      title: 'Readability Enhancement',
      description: 'Improving structure and flow to ensure hiring managers can quickly identify your key qualifications.',
      stat: '6-second average review time'
    }
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentTipIndex((prev) => (prev + 1) % tips?.length);
    }, 4000);

    return () => clearInterval(interval);
  }, [tips?.length]);

  return (
    <div className="w-full max-w-md">
      <div className="bg-card rounded-lg border p-6 shadow-professional-sm">
        {/* Header */}
        <div className="flex items-center space-x-2 mb-4">
          <div className="w-8 h-8 bg-primary/10 rounded-lg flex items-center justify-center">
            <Icon name="Lightbulb" size={18} className="text-primary" />
          </div>
          <h3 className="text-lg font-semibold text-foreground">Enhancement Tips</h3>
        </div>

        {/* Current Tip */}
        <div className="space-y-4">
          <div className="flex items-start space-x-3">
            <div className="w-10 h-10 bg-accent/10 rounded-lg flex items-center justify-center flex-shrink-0">
              <Icon 
                name={tips?.[currentTipIndex]?.icon} 
                size={20} 
                className="text-accent" 
              />
            </div>
            <div className="flex-1 min-w-0">
              <h4 className="text-sm font-semibold text-foreground mb-1">
                {tips?.[currentTipIndex]?.title}
              </h4>
              <p className="text-sm text-muted-foreground leading-relaxed mb-2">
                {tips?.[currentTipIndex]?.description}
              </p>
              <div className="inline-flex items-center px-2 py-1 bg-success/10 text-success text-xs rounded-full">
                <Icon name="TrendingUp" size={12} className="mr-1" />
                {tips?.[currentTipIndex]?.stat}
              </div>
            </div>
          </div>
        </div>

        {/* Progress Indicators */}
        <div className="flex items-center justify-center space-x-2 mt-6">
          {tips?.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentTipIndex(index)}
              className={`w-2 h-2 rounded-full transition-all duration-300 ${
                index === currentTipIndex
                  ? 'bg-primary w-6' :'bg-muted hover:bg-muted-foreground/30'
              }`}
              aria-label={`View tip ${index + 1}`}
            />
          ))}
        </div>

        {/* Additional Stats */}
        <div className="mt-6 pt-4 border-t">
          <div className="grid grid-cols-2 gap-4 text-center">
            <div>
              <div className="text-lg font-bold text-primary">40-60%</div>
              <div className="text-xs text-muted-foreground">Higher ATS Score</div>
            </div>
            <div>
              <div className="text-lg font-bold text-success">2.5x</div>
              <div className="text-xs text-muted-foreground">More Interviews</div>
            </div>
          </div>
        </div>
      </div>
      {/* Quick Facts */}
      <div className="mt-4 space-y-2">
        <div className="flex items-center space-x-2 text-xs text-muted-foreground">
          <Icon name="Clock" size={14} />
          <span>Average processing time: 45-60 seconds</span>
        </div>
        <div className="flex items-center space-x-2 text-xs text-muted-foreground">
          <Icon name="Shield" size={14} />
          <span>Your data is processed securely and never stored</span>
        </div>
        <div className="flex items-center space-x-2 text-xs text-muted-foreground">
          <Icon name="Zap" size={14} />
          <span>Powered by advanced AI language models</span>
        </div>
      </div>
    </div>
  );
};

export default ProcessingTips;