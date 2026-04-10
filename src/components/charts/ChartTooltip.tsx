import React from 'react';

interface ChartTooltipProps {
  x: number;
  y: number;
  name: string;
  value: number;
  percentage: number;
  parentInfo?: string;
  visible: boolean;
}

const ChartTooltip: React.FC<ChartTooltipProps> = ({
  x,
  y,
  name,
  value,
  percentage,
  parentInfo,
  visible
}) => {
  if (!visible) return null;

  const tooltipWidth = 200;
  const tooltipHeight = parentInfo ? 90 : 75;

  let adjustedX = x + 15;
  let adjustedY = y - tooltipHeight / 2;

  if (adjustedX + tooltipWidth > window.innerWidth - 20) {
    adjustedX = x - tooltipWidth - 15;
  }

  if (adjustedY < 10) {
    adjustedY = 10;
  } else if (adjustedY + tooltipHeight > window.innerHeight - 20) {
    adjustedY = window.innerHeight - tooltipHeight - 20;
  }

  return (
    <div
      className="fixed pointer-events-none z-50 transition-opacity duration-150"
      style={{
        left: `${adjustedX}px`,
        top: `${adjustedY}px`,
      }}
    >
      <div className="bg-white rounded-lg shadow-lg border border-gray-200 p-3 min-w-[200px]">
        <div className="text-sm font-semibold text-gray-900 mb-2 truncate">
          {name}
        </div>
        {parentInfo && (
          <div className="text-xs text-gray-500 mb-2">
            {parentInfo}
          </div>
        )}
        <div className="flex items-center justify-between">
          <span className="text-xs text-gray-600">Value:</span>
          <span className="text-sm font-bold text-gray-900">{value}</span>
        </div>
        <div className="flex items-center justify-between mt-1">
          <span className="text-xs text-gray-600">Percentage:</span>
          <span className="text-sm font-bold text-blue-600">{percentage}%</span>
        </div>
      </div>
    </div>
  );
};

export default ChartTooltip;
