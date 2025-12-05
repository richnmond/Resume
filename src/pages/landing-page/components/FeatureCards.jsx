import React from 'react';
import Icon from '../../../components/AppIcon';

const FeatureCards = () => {
  const features = [
    {
      id: 1,
      icon: "Target",
      title: "ATS Optimization",
      description: "Automatically optimize your resume with relevant keywords and formatting that passes through Applicant Tracking Systems used by 95% of Fortune 500 companies.",
      benefits: ["Keyword optimization", "ATS-friendly formatting", "Higher visibility"]
    },
    {
      id: 2,
      icon: "PenTool",
      title: "Professional Writing",
      description: "AI-powered content enhancement transforms your experience into compelling, professional language that showcases your achievements and attracts recruiters.",
      benefits: ["Enhanced descriptions", "Professional tone", "Impact-focused content"]
    },
    {
      id: 3,
      icon: "Layout",
      title: "Multiple Templates",
      description: "Choose from professionally designed templates optimized for different industries and career levels, ensuring your resume looks polished and modern.",
      benefits: ["Industry-specific designs", "Modern layouts", "Customizable formats"]
    }
  ];

  return (
    <section className="py-16 lg:py-24 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl lg:text-4xl font-bold text-foreground mb-4">
            Why Choose Resume Booster?
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Our AI-powered platform combines cutting-edge technology with recruitment expertise to give you the competitive edge you need.
          </p>
        </div>

        {/* Feature Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features?.map((feature, index) => (
            <div
              key={feature?.id}
              className="group bg-card border border-border rounded-xl p-8 hover:shadow-professional-lg transition-all duration-300 hover:-translate-y-1 animate-fade-in-stagger"
              style={{ animationDelay: `${index * 150}ms` }}
            >
              {/* Icon */}
              <div className="w-14 h-14 bg-primary/10 rounded-lg flex items-center justify-center mb-6 group-hover:bg-primary/20 transition-colors duration-300">
                <Icon 
                  name={feature?.icon} 
                  size={28} 
                  className="text-primary group-hover:scale-110 transition-transform duration-300" 
                />
              </div>

              {/* Content */}
              <h3 className="text-xl font-semibold text-foreground mb-4 group-hover:text-primary transition-colors duration-300">
                {feature?.title}
              </h3>
              
              <p className="text-muted-foreground mb-6 leading-relaxed">
                {feature?.description}
              </p>

              {/* Benefits List */}
              <ul className="space-y-2">
                {feature?.benefits?.map((benefit, idx) => (
                  <li key={idx} className="flex items-center text-sm text-muted-foreground">
                    <Icon name="Check" size={16} className="text-success mr-2 flex-shrink-0" />
                    {benefit}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="text-center mt-16">
          <div className="inline-flex items-center px-6 py-3 bg-muted rounded-full text-sm text-muted-foreground">
            <Icon name="Clock" size={16} className="mr-2" />
            Transform your resume in under 5 minutes
          </div>
        </div>
      </div>
    </section>
  );
};

export default FeatureCards;