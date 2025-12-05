import React from 'react';
import Button from '../../../components/ui/Button';


const ZoomControls = ({ 
  zoomLevel = 100, 
  onZoomChange, 
  className = '' 
}) => {
  const zoomLevels = [75, 100, 125, 150];
  
  const handleZoomIn = () => {
    const currentIndex = zoomLevels?.indexOf(zoomLevel);
    if (currentIndex < zoomLevels?.length - 1) {
      onZoomChange(zoomLevels?.[currentIndex + 1]);
    }
  };

  const handleZoomOut = () => {
    const currentIndex = zoomLevels?.indexOf(zoomLevel);
    if (currentIndex > 0) {
      onZoomChange(zoomLevels?.[currentIndex - 1]);
    }
  };

  const canZoomIn = zoomLevel < Math.max(...zoomLevels);
  const canZoomOut = zoomLevel > Math.min(...zoomLevels);

  return (
    <div className={`flex items-center space-x-2 bg-background border rounded-lg p-2 ${className}`}>
      <Button
        variant="ghost"
        size="sm"
        onClick={handleZoomOut}
        disabled={!canZoomOut}
        iconName="ZoomOut"
      />
      <select
        value={zoomLevel}
        onChange={(e) => onZoomChange(Number(e?.target?.value))}
        className="bg-transparent text-sm font-medium text-foreground border-none outline-none cursor-pointer"
      >
        {zoomLevels?.map((level) => (
          <option key={level} value={level}>
            {level}%
          </option>
        ))}
      </select>
      <Button
        variant="ghost"
        size="sm"
        onClick={handleZoomIn}
        disabled={!canZoomIn}
        iconName="ZoomIn"
      />
    </div>
  );
};

export default ZoomControls;