import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const LivePreview = ({ 
  originalResume = {}, 
  enhancedResume = {}, 
  currentSection = 'summary',
  showComparison = false 
}) => {
  const [viewMode, setViewMode] = useState('enhanced'); // 'original', 'enhanced', 'comparison'
  const [expandedSection, setExpandedSection] = useState(null);

  const mockOriginalResume = {
    name: "John Smith",
    title: "Software Developer",
    email: "john.smith@email.com",
    phone: "(555) 123-4567",
    summary: "I am a software developer with experience in web development. I have worked on various projects and know different programming languages.",
    experience: [
      {
        title: "Developer",
        company: "Tech Company",
        duration: "2021 - Present",
        description: "Work on web applications and fix bugs. Help with different projects."
      }
    ],
    skills: ["JavaScript", "HTML", "CSS", "React"],
    education: [
      {
        degree: "Computer Science",
        school: "State University",
        year: "2020"
      }
    ]
  };

  const mockEnhancedResume = {
    name: "John Smith",
    title: "Full-Stack Software Developer",
    email: "john.smith@email.com",
    phone: "(555) 123-4567",
    summary: "Results-driven Full-Stack Software Developer with 3+ years of experience designing and implementing scalable web applications. Proven expertise in modern JavaScript frameworks, responsive design, and agile development methodologies. Demonstrated ability to collaborate effectively with cross-functional teams to deliver high-quality software solutions that enhance user experience and drive business growth.",
    experience: [
      {
        title: "Full-Stack Software Developer",
        company: "Tech Company",
        duration: "2021 - Present",
        description: "• Developed and maintained 15+ responsive web applications using React.js and Node.js, serving 10,000+ active users\n• Collaborated with UX/UI designers and product managers to implement user-centric features, improving user engagement by 25%\n• Optimized application performance through code refactoring and database query optimization, reducing load times by 40%\n• Participated in agile development processes, including sprint planning, code reviews, and continuous integration practices"
      }
    ],
    skills: ["JavaScript (ES6+)", "React.js", "Node.js", "HTML5", "CSS3", "Git", "Agile Development", "RESTful APIs"],
    education: [
      {
        degree: "Bachelor of Science in Computer Science",
        school: "State University",
        year: "2020"
      }
    ]
  };

  const currentResume = originalResume?.name ? originalResume : mockOriginalResume;
  const currentEnhanced = enhancedResume?.name ? enhancedResume : mockEnhancedResume;

  const getSectionHighlight = (section) => {
    return currentSection === section ? 'ring-2 ring-primary ring-opacity-50 bg-primary/5' : '';
  };

  const renderResumeContent = (resume, isEnhanced = false) => (
    <div className="space-y-6">
      {/* Header */}
      <div className={`p-4 rounded-lg border ${getSectionHighlight('header')}`}>
        <h2 className="text-xl font-bold text-foreground">{resume?.name}</h2>
        <p className="text-lg text-primary font-medium">{resume?.title}</p>
        <div className="flex flex-wrap gap-4 mt-2 text-sm text-muted-foreground">
          <span>{resume?.email}</span>
          <span>{resume?.phone}</span>
        </div>
      </div>

      {/* Summary */}
      <div className={`p-4 rounded-lg border ${getSectionHighlight('summary')}`}>
        <h3 className="text-lg font-semibold text-foreground mb-2">Professional Summary</h3>
        <p className="text-sm text-muted-foreground leading-relaxed">
          {resume?.summary}
        </p>
        {isEnhanced && currentSection === 'summary' && (
          <div className="mt-2 flex items-center text-xs text-success">
            <Icon name="Sparkles" size={14} className="mr-1" />
            Enhanced with professional language and quantified achievements
          </div>
        )}
      </div>

      {/* Experience */}
      <div className={`p-4 rounded-lg border ${getSectionHighlight('experience')}`}>
        <h3 className="text-lg font-semibold text-foreground mb-3">Experience</h3>
        {resume?.experience?.map((exp, index) => (
          <div key={index} className="mb-4 last:mb-0">
            <div className="flex justify-between items-start mb-2">
              <div>
                <h4 className="font-medium text-foreground">{exp?.title}</h4>
                <p className="text-sm text-primary">{exp?.company}</p>
              </div>
              <span className="text-sm text-muted-foreground">{exp?.duration}</span>
            </div>
            <div className="text-sm text-muted-foreground whitespace-pre-line">
              {exp?.description}
            </div>
          </div>
        ))}
        {isEnhanced && currentSection === 'experience' && (
          <div className="mt-2 flex items-center text-xs text-success">
            <Icon name="Sparkles" size={14} className="mr-1" />
            Added quantified achievements and action verbs
          </div>
        )}
      </div>

      {/* Skills */}
      <div className={`p-4 rounded-lg border ${getSectionHighlight('skills')}`}>
        <h3 className="text-lg font-semibold text-foreground mb-3">Skills</h3>
        <div className="flex flex-wrap gap-2">
          {resume?.skills?.map((skill, index) => (
            <span
              key={index}
              className="px-3 py-1 bg-muted text-muted-foreground text-sm rounded-full"
            >
              {skill}
            </span>
          ))}
        </div>
        {isEnhanced && currentSection === 'skills' && (
          <div className="mt-2 flex items-center text-xs text-success">
            <Icon name="Sparkles" size={14} className="mr-1" />
            Optimized with ATS-friendly keywords
          </div>
        )}
      </div>

      {/* Education */}
      <div className={`p-4 rounded-lg border ${getSectionHighlight('education')}`}>
        <h3 className="text-lg font-semibold text-foreground mb-3">Education</h3>
        {resume?.education?.map((edu, index) => (
          <div key={index} className="mb-2 last:mb-0">
            <h4 className="font-medium text-foreground">{edu?.degree}</h4>
            <p className="text-sm text-muted-foreground">{edu?.school} • {edu?.year}</p>
          </div>
        ))}
      </div>
    </div>
  );

  return (
    <div className="w-full max-w-4xl">
      {/* View Mode Toggle */}
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-lg font-semibold text-foreground">Live Preview</h3>
        <div className="flex items-center space-x-2">
          <Button
            variant={viewMode === 'original' ? 'default' : 'outline'}
            size="sm"
            onClick={() => setViewMode('original')}
          >
            Original
          </Button>
          <Button
            variant={viewMode === 'enhanced' ? 'default' : 'outline'}
            size="sm"
            onClick={() => setViewMode('enhanced')}
          >
            Enhanced
          </Button>
          <Button
            variant={viewMode === 'comparison' ? 'default' : 'outline'}
            size="sm"
            onClick={() => setViewMode('comparison')}
            iconName="ArrowLeftRight"
            iconSize={16}
          >
            Compare
          </Button>
        </div>
      </div>

      {/* Preview Content */}
      <div className="bg-card rounded-lg border shadow-professional-sm">
        {viewMode === 'comparison' ? (
          <div className="grid md:grid-cols-2 gap-6 p-6">
            {/* Original */}
            <div>
              <div className="flex items-center mb-4">
                <h4 className="text-sm font-medium text-muted-foreground">Original</h4>
              </div>
              <div className="max-h-96 overflow-y-auto pr-2">
                {renderResumeContent(currentResume, false)}
              </div>
            </div>

            {/* Enhanced */}
            <div>
              <div className="flex items-center mb-4">
                <h4 className="text-sm font-medium text-success">Enhanced</h4>
                <Icon name="Sparkles" size={16} className="ml-2 text-success" />
              </div>
              <div className="max-h-96 overflow-y-auto pr-2">
                {renderResumeContent(currentEnhanced, true)}
              </div>
            </div>
          </div>
        ) : (
          <div className="p-6">
            <div className="max-h-96 overflow-y-auto">
              {viewMode === 'enhanced' 
                ? renderResumeContent(currentEnhanced, true)
                : renderResumeContent(currentResume, false)
              }
            </div>
          </div>
        )}
      </div>

      {/* Processing Tips */}
      <div className="mt-6 p-4 bg-muted/20 rounded-lg border">
        <div className="flex items-start space-x-3">
          <Icon name="Lightbulb" size={20} className="text-warning mt-0.5 flex-shrink-0" />
          <div>
            <h4 className="text-sm font-medium text-foreground mb-1">Enhancement Tips</h4>
            <p className="text-xs text-muted-foreground">
              Our AI is optimizing your resume for ATS systems by adding relevant keywords, 
              quantifying achievements, and improving professional language. The enhanced version 
              will be 40-60% more likely to pass initial screening filters.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LivePreview;