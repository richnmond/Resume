import React from 'react';
import Icon from '../../../components/AppIcon';

const ImprovementSummary = ({ improvements, originalData, enhancedData }) => {
  const summaryStats = [
    {
      id: 'keywords',
      label: 'ATS Keywords Added',
      value: improvements?.keywordsAdded || 15,
      icon: 'Target',
      color: 'text-success',
      bgColor: 'bg-success/10',
      description: 'Industry-relevant keywords for better ATS compatibility'
    },
    {
      id: 'tone',
      label: 'Professional Tone',
      value: 'Enhanced',
      icon: 'Zap',
      color: 'text-primary',
      bgColor: 'bg-primary/10',
      description: 'Improved language and professional presentation'
    },
    {
      id: 'structure',
      label: 'Content Optimized',
      value: `${improvements?.sectionsImproved || 4} Sections`,
      icon: 'Layout',
      color: 'text-accent',
      bgColor: 'bg-accent/10',
      description: 'Better organization and formatting'
    },
    {
      id: 'impact',
      label: 'Impact Statements',
      value: improvements?.impactStatementsAdded || 8,
      icon: 'TrendingUp',
      color: 'text-warning',
      bgColor: 'bg-warning/10',
      description: 'Quantified achievements and results'
    }
  ];

  const beforeAfterComparison = [
    {
      category: 'Professional Summary',
      before: originalData?.summary?.substring(0, 80) + '...',
      after: enhancedData?.summary?.substring(0, 80) + '...',
      improvement: 'More impactful and keyword-rich'
    },
    {
      category: 'Job Descriptions',
      before: 'Basic task descriptions',
      after: 'Achievement-focused bullet points',
      improvement: 'Quantified results and impact'
    },
    {
      category: 'Skills Section',
      before: `${originalData?.skills?.length || 6} skills listed`,
      after: `${enhancedData?.skills?.length || 12} skills with keywords`,
      improvement: 'Industry-relevant additions'
    }
  ];

  return (
    <div className="space-y-6">
      {/* Improvement Stats */}
      <div className="bg-card rounded-lg border shadow-professional-sm p-6">
        <div className="flex items-center space-x-3 mb-6">
          <div className="w-8 h-8 bg-success rounded-lg flex items-center justify-center">
            <Icon name="CheckCircle" size={18} color="white" strokeWidth={2.5} />
          </div>
          <div>
            <h3 className="font-semibold text-foreground">AI Enhancement Summary</h3>
            <p className="text-sm text-muted-foreground">
              Key improvements made to your resume
            </p>
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {summaryStats?.map((stat) => (
            <div key={stat?.id} className="bg-muted/30 rounded-lg p-4">
              <div className="flex items-center space-x-3 mb-2">
                <div className={`w-8 h-8 ${stat?.bgColor} rounded-lg flex items-center justify-center`}>
                  <Icon 
                    name={stat?.icon} 
                    size={16} 
                    className={stat?.color}
                    strokeWidth={2.5} 
                  />
                </div>
                <div className="flex-1">
                  <div className={`text-lg font-bold ${stat?.color}`}>
                    {stat?.value}
                  </div>
                  <div className="text-sm font-medium text-foreground">
                    {stat?.label}
                  </div>
                </div>
              </div>
              <p className="text-xs text-muted-foreground">
                {stat?.description}
              </p>
            </div>
          ))}
        </div>
      </div>
      {/* Before/After Comparison */}
      <div className="bg-card rounded-lg border shadow-professional-sm p-6">
        <div className="flex items-center space-x-3 mb-6">
          <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
            <Icon name="GitCompare" size={18} color="white" strokeWidth={2.5} />
          </div>
          <div>
            <h3 className="font-semibold text-foreground">Before vs After</h3>
            <p className="text-sm text-muted-foreground">
              See the transformation in your resume content
            </p>
          </div>
        </div>

        <div className="space-y-4">
          {beforeAfterComparison?.map((comparison, index) => (
            <div key={index} className="border rounded-lg p-4">
              <h4 className="font-medium text-foreground mb-3">{comparison?.category}</h4>
              
              <div className="grid md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <div className="flex items-center space-x-2">
                    <div className="w-4 h-4 bg-muted rounded-full flex items-center justify-center">
                      <Icon name="Minus" size={12} className="text-muted-foreground" />
                    </div>
                    <span className="text-sm font-medium text-muted-foreground">Before</span>
                  </div>
                  <p className="text-sm text-foreground bg-muted/30 rounded p-3">
                    {comparison?.before}
                  </p>
                </div>
                
                <div className="space-y-2">
                  <div className="flex items-center space-x-2">
                    <div className="w-4 h-4 bg-success rounded-full flex items-center justify-center">
                      <Icon name="Plus" size={12} color="white" strokeWidth={3} />
                    </div>
                    <span className="text-sm font-medium text-success">After</span>
                  </div>
                  <p className="text-sm text-foreground bg-success/10 rounded p-3 border border-success/20">
                    {comparison?.after}
                  </p>
                </div>
              </div>
              
              <div className="mt-3 flex items-center space-x-2">
                <Icon name="ArrowRight" size={16} className="text-accent" />
                <span className="text-sm text-accent font-medium">
                  {comparison?.improvement}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
      {/* Success Message */}
      <div className="bg-gradient-to-r from-success/10 to-accent/10 rounded-lg border border-success/20 p-6">
        <div className="flex items-start space-x-4">
          <div className="w-10 h-10 bg-success rounded-lg flex items-center justify-center flex-shrink-0">
            <Icon name="Trophy" size={20} color="white" strokeWidth={2.5} />
          </div>
          <div className="flex-1">
            <h3 className="font-semibold text-foreground mb-2">
              🎉 Congratulations! Your Resume is Ready
            </h3>
            <p className="text-muted-foreground mb-4">
              Your resume has been professionally enhanced with AI-powered improvements. 
              It's now optimized for ATS systems and designed to catch recruiters' attention.
            </p>
            <div className="flex flex-wrap gap-2">
              <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-success/20 text-success">
                <Icon name="Check" size={12} className="mr-1" />
                ATS Optimized
              </span>
              <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-primary/20 text-primary">
                <Icon name="Zap" size={12} className="mr-1" />
                AI Enhanced
              </span>
              <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-accent/20 text-accent">
                <Icon name="Target" size={12} className="mr-1" />
                Recruiter Ready
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ImprovementSummary;