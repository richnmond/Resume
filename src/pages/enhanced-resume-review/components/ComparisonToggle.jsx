import React from 'react';
import Icon from '../../../components/AppIcon';

const ComparisonToggle = ({ 
  activeView, 
  onViewChange, 
  className = '' 
}) => {
  const views = [
    { id: 'original', label: 'Original', icon: 'FileText' },
    { id: 'enhanced', label: 'Enhanced', icon: 'Sparkles' },
    { id: 'split', label: 'Compare', icon: 'ArrowLeftRight' }
  ];

  return (
    <div className={`flex items-center bg-muted rounded-lg p-1 ${className}`}>
      {views?.map((view) => (
        <button
          key={view?.id}
          onClick={() => onViewChange(view?.id)}
          className={`flex items-center space-x-2 px-4 py-2 rounded-md text-sm font-medium transition-all duration-200 ${
            activeView === view?.id
              ? 'bg-background text-foreground shadow-professional-sm'
              : 'text-muted-foreground hover:text-foreground hover:bg-background/50'
          }`}
        >
          <Icon name={view?.icon} size={16} />
          <span className="hidden sm:inline">{view?.label}</span>
        </button>
      ))}
    </div>
  );
};

export default ComparisonToggle;