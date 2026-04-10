import React, { useState } from 'react';
import ChartTooltip from './ChartTooltip';

interface PieChartData {
  name: string;
  value: number;
  color: string;
}

interface PieChartProps {
  data: PieChartData[];
  title: string;
  size?: number;
}

const PieChart: React.FC<PieChartProps> = ({ data, title, size = 200 }) => {
  const [hoveredSegment, setHoveredSegment] = useState<number | null>(null);
  const [tooltipPos, setTooltipPos] = useState({ x: 0, y: 0 });
  const total = data.reduce((sum, item) => sum + item.value, 0);
  let currentAngle = -90;

  const createArc = (startAngle: number, endAngle: number) => {
    const start = polarToCartesian(size / 2, size / 2, size / 2 - 10, endAngle);
    const end = polarToCartesian(size / 2, size / 2, size / 2 - 10, startAngle);
    const largeArcFlag = endAngle - startAngle <= 180 ? '0' : '1';

    return [
      'M', size / 2, size / 2,
      'L', start.x, start.y,
      'A', size / 2 - 10, size / 2 - 10, 0, largeArcFlag, 0, end.x, end.y,
      'Z'
    ].join(' ');
  };

  const polarToCartesian = (centerX: number, centerY: number, radius: number, angleInDegrees: number) => {
    const angleInRadians = (angleInDegrees * Math.PI) / 180.0;
    return {
      x: centerX + radius * Math.cos(angleInRadians),
      y: centerY + radius * Math.sin(angleInRadians)
    };
  };

  const handleMouseEnter = (index: number, event: React.MouseEvent) => {
    setHoveredSegment(index);
    setTooltipPos({ x: event.clientX, y: event.clientY });
  };

  const handleMouseMove = (event: React.MouseEvent) => {
    setTooltipPos({ x: event.clientX, y: event.clientY });
  };

  const handleMouseLeave = () => {
    setHoveredSegment(null);
  };

  return (
    <div className="bg-white rounded-lg border border-gray-200 p-6">
      <h3 className="text-sm font-semibold text-gray-900 mb-4">{title}</h3>
      <div className="flex flex-col items-center">
        <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} className="flex-shrink-0 mb-4">
          {data.map((item, index) => {
            const percentage = (item.value / total) * 100;
            const angle = (percentage / 100) * 360;
            const path = createArc(currentAngle, currentAngle + angle);
            currentAngle += angle;

            return (
              <g key={index}>
                <path
                  d={path}
                  fill={item.color}
                  className="transition-all duration-200 cursor-pointer"
                  style={{ opacity: hoveredSegment === null || hoveredSegment === index ? 1 : 0.4 }}
                  onMouseEnter={(e) => handleMouseEnter(index, e)}
                  onMouseMove={handleMouseMove}
                  onMouseLeave={handleMouseLeave}
                />
              </g>
            );
          })}
        </svg>

        <div className="w-full space-y-2">
          {data.map((item, index) => (
            <div key={index} className="flex items-center justify-between text-sm">
              <div className="flex items-center">
                <div
                  className="w-3 h-3 rounded-full mr-2"
                  style={{ backgroundColor: item.color }}
                />
                <span className="text-gray-700">{item.name}</span>
              </div>
              <span className="font-medium text-gray-900">{item.value}%</span>
            </div>
          ))}
        </div>
      </div>
      {hoveredSegment !== null && (
        <ChartTooltip
          x={tooltipPos.x}
          y={tooltipPos.y}
          name={data[hoveredSegment].name}
          value={data[hoveredSegment].value}
          percentage={Math.round((data[hoveredSegment].value / total) * 100)}
          visible={true}
        />
      )}
    </div>
  );
};

export default PieChart;
