import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';

const IndustryGuide = ({ className = '' }) => {
  const [expandedGuide, setExpandedGuide] = useState(null);

  const industryGuides = [
    {
      id: 'tech',
      title: 'Technology & Engineering',
      icon: 'Code',
      color: 'text-blue-600',
      bgColor: 'bg-blue-50',
      templates: ['Modern', 'Minimalist'],
      tips: [
        'Emphasize technical skills and programming languages',
        'Include links to GitHub, portfolio, or personal projects',
        'Use clean, modern designs that reflect tech industry standards',
        'Highlight quantifiable achievements and impact metrics'
      ]
    },
    {
      id: 'finance',
      title: 'Finance & Banking',
      icon: 'TrendingUp',
      color: 'text-green-600',
      bgColor: 'bg-green-50',
      templates: ['Minimalist', 'Executive'],
      tips: [
        'Choose conservative, professional templates',
        'Focus on quantifiable results and ROI achievements',
        'Include relevant certifications (CFA, FRM, etc.)',
        'Emphasize analytical and risk management skills'
      ]
    },
    {
      id: 'creative',
      title: 'Creative & Design',
      icon: 'Palette',
      color: 'text-purple-600',
      bgColor: 'bg-purple-50',
      templates: ['Modern', 'Creative'],
      tips: [
        'Showcase creativity while maintaining readability',
        'Include portfolio links and visual project examples',
        'Use templates that allow for creative expression',
        'Balance visual appeal with ATS compatibility'
      ]
    },
    {
      id: 'healthcare',
      title: 'Healthcare & Medical',
      icon: 'Heart',
      color: 'text-red-600',
      bgColor: 'bg-red-50',
      templates: ['Minimalist', 'Professional'],
      tips: [
        'Prioritize clean, trustworthy design',
        'Highlight certifications and continuing education',
        'Include patient care metrics and outcomes',
        'Emphasize compliance and safety achievements'
      ]
    }
  ];

  const toggleGuide = (guideId) => {
    setExpandedGuide(expandedGuide === guideId ? null : guideId);
  };

  return (
    <div className={`bg-card border rounded-lg overflow-hidden ${className}`}>
      {/* Header */}
      <div className="p-4 border-b bg-muted/30">
        <div className="flex items-center space-x-2">
          <Icon name="Lightbulb" size={20} color="var(--color-primary)" />
          <h3 className="font-semibold text-foreground">Industry Selection Guide</h3>
        </div>
        <p className="text-sm text-muted-foreground mt-1">
          Choose templates that align with your industry standards
        </p>
      </div>
      {/* Industry Guides */}
      <div className="divide-y">
        {industryGuides?.map((guide) => (
          <div key={guide?.id}>
            <button
              onClick={() => toggleGuide(guide?.id)}
              className="w-full p-4 flex items-center justify-between hover:bg-muted/30 transition-colors duration-150"
            >
              <div className="flex items-center space-x-3">
                <div className={`w-10 h-10 rounded-lg ${guide?.bgColor} flex items-center justify-center`}>
                  <Icon name={guide?.icon} size={20} className={guide?.color} />
                </div>
                <div className="text-left">
                  <h4 className="font-medium text-foreground">{guide?.title}</h4>
                  <p className="text-sm text-muted-foreground">
                    Best templates: {guide?.templates?.join(', ')}
                  </p>
                </div>
              </div>
              <Icon 
                name={expandedGuide === guide?.id ? "ChevronUp" : "ChevronDown"} 
                size={20} 
                className="text-muted-foreground" 
              />
            </button>

            {/* Expanded Content */}
            {expandedGuide === guide?.id && (
              <div className="px-4 pb-4 bg-muted/10">
                <div className="ml-13 space-y-3">
                  <h5 className="font-medium text-foreground text-sm">Key Recommendations:</h5>
                  <ul className="space-y-2">
                    {guide?.tips?.map((tip, index) => (
                      <li key={index} className="flex items-start space-x-2 text-sm">
                        <Icon name="ArrowRight" size={14} className="text-primary mt-0.5 flex-shrink-0" />
                        <span className="text-muted-foreground">{tip}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            )}
          </div>
        ))}
      </div>
      {/* Footer Tip */}
      <div className="p-4 bg-accent/5 border-t">
        <div className="flex items-start space-x-2">
          <Icon name="Info" size={16} className="text-accent mt-0.5 flex-shrink-0" />
          <div className="text-sm">
            <p className="text-accent font-medium">Pro Tip</p>
            <p className="text-muted-foreground">
              When in doubt, choose the Minimalist template - it's ATS-friendly and works well across all industries.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default IndustryGuide;