import React, { useState } from 'react';
import ChartTooltip from './ChartTooltip';

interface DonutRingData {
  name: string;
  value: number;
  color: string;
  parentStatus?: string;
}

interface NestedDonutChartProps {
  innerRing: DonutRingData[];
  outerRing: DonutRingData[];
  title: string;
  size?: number;
}

const NestedDonutChart: React.FC<NestedDonutChartProps> = ({
  innerRing,
  outerRing,
  title,
  size = 280
}) => {
  const [hoveredInnerSegment, setHoveredInnerSegment] = useState<number | null>(null);
  const [hoveredOuterSegment, setHoveredOuterSegment] = useState<number | null>(null);
  const [tooltipPos, setTooltipPos] = useState({ x: 0, y: 0 });

  const centerX = size / 2;
  const centerY = size / 2;
  const innerRadius = size * 0.25;
  const innerOuterRadius = size * 0.38;
  const outerInnerRadius = size * 0.40;
  const outerRadius = size * 0.48;

  const totalInner = innerRing.reduce((sum, item) => sum + item.value, 0);
  const totalOuter = outerRing.reduce((sum, item) => sum + item.value, 0);

  const polarToCartesian = (centerX: number, centerY: number, radius: number, angleInDegrees: number) => {
    const angleInRadians = ((angleInDegrees - 90) * Math.PI) / 180.0;
    return {
      x: centerX + radius * Math.cos(angleInRadians),
      y: centerY + radius * Math.sin(angleInRadians)
    };
  };

  const createDonutArc = (
    startAngle: number,
    endAngle: number,
    innerR: number,
    outerR: number
  ) => {
    const startOuter = polarToCartesian(centerX, centerY, outerR, endAngle);
    const endOuter = polarToCartesian(centerX, centerY, outerR, startAngle);
    const startInner = polarToCartesian(centerX, centerY, innerR, endAngle);
    const endInner = polarToCartesian(centerX, centerY, innerR, startAngle);

    const largeArcFlag = endAngle - startAngle <= 180 ? '0' : '1';

    return [
      'M', startOuter.x, startOuter.y,
      'A', outerR, outerR, 0, largeArcFlag, 0, endOuter.x, endOuter.y,
      'L', endInner.x, endInner.y,
      'A', innerR, innerR, 0, largeArcFlag, 1, startInner.x, startInner.y,
      'Z'
    ].join(' ');
  };

  let currentInnerAngle = 0;
  const innerSegments = innerRing.map((item) => {
    const percentage = (item.value / totalInner) * 100;
    const angle = (percentage / 100) * 360;
    const path = createDonutArc(currentInnerAngle, currentInnerAngle + angle, innerRadius, innerOuterRadius);
    const midAngle = currentInnerAngle + angle / 2;
    const labelPos = polarToCartesian(centerX, centerY, (innerRadius + innerOuterRadius) / 2, midAngle);

    const segment = {
      path,
      color: item.color,
      name: item.name,
      value: item.value,
      percentage: Math.round(percentage),
      labelPos,
      startAngle: currentInnerAngle,
      endAngle: currentInnerAngle + angle
    };

    currentInnerAngle += angle;
    return segment;
  });

  let currentOuterAngle = 0;
  const outerSegments = outerRing.map((item) => {
    const percentage = (item.value / totalOuter) * 100;
    const angle = (percentage / 100) * 360;
    const path = createDonutArc(currentOuterAngle, currentOuterAngle + angle, outerInnerRadius, outerRadius);
    const midAngle = currentOuterAngle + angle / 2;
    const labelPos = polarToCartesian(centerX, centerY, (outerInnerRadius + outerRadius) / 2, midAngle);

    const segment = {
      path,
      color: item.color,
      name: item.name,
      value: item.value,
      percentage: Math.round(percentage),
      labelPos,
      parentStatus: item.parentStatus
    };

    currentOuterAngle += angle;
    return segment;
  });

  const handleInnerMouseEnter = (index: number, event: React.MouseEvent) => {
    setHoveredInnerSegment(index);
    setHoveredOuterSegment(null);
    setTooltipPos({ x: event.clientX, y: event.clientY });
  };

  const handleOuterMouseEnter = (index: number, event: React.MouseEvent) => {
    setHoveredOuterSegment(index);
    setHoveredInnerSegment(null);
    setTooltipPos({ x: event.clientX, y: event.clientY });
  };

  const handleMouseMove = (event: React.MouseEvent) => {
    setTooltipPos({ x: event.clientX, y: event.clientY });
  };

  const handleMouseLeave = () => {
    setHoveredInnerSegment(null);
    setHoveredOuterSegment(null);
  };

  return (
    <div className="bg-white rounded-lg border border-gray-200 p-6">
      <h3 className="text-sm font-semibold text-gray-900 mb-4">{title}</h3>
      <div className="flex flex-col items-center">
        <div className="relative flex-shrink-0 mb-4">
          <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`}>
            {innerSegments.map((segment, index) => (
              <g key={`inner-${index}`}>
                <path
                  d={segment.path}
                  fill={segment.color}
                  className="transition-all duration-200 cursor-pointer"
                  style={{ opacity: (hoveredInnerSegment === null && hoveredOuterSegment === null) || hoveredInnerSegment === index ? 1 : 0.4 }}
                  stroke="#fff"
                  strokeWidth="2"
                  onMouseEnter={(e) => handleInnerMouseEnter(index, e)}
                  onMouseMove={handleMouseMove}
                  onMouseLeave={handleMouseLeave}
                />
                {segment.percentage >= 15 && (
                  <text
                    x={segment.labelPos.x}
                    y={segment.labelPos.y}
                    textAnchor="middle"
                    dominantBaseline="middle"
                    className="text-xs font-bold fill-white pointer-events-none"
                    style={{ textShadow: '0 1px 2px rgba(0,0,0,0.3)' }}
                  >
                    {segment.percentage}%
                  </text>
                )}
              </g>
            ))}

            {outerSegments.map((segment, index) => (
              <g key={`outer-${index}`}>
                <path
                  d={segment.path}
                  fill={segment.color}
                  className="transition-all duration-200 cursor-pointer"
                  style={{ opacity: (hoveredInnerSegment === null && hoveredOuterSegment === null) || hoveredOuterSegment === index ? 1 : 0.4 }}
                  stroke="#fff"
                  strokeWidth="1"
                  onMouseEnter={(e) => handleOuterMouseEnter(index, e)}
                  onMouseMove={handleMouseMove}
                  onMouseLeave={handleMouseLeave}
                />
                {segment.percentage >= 8 && (
                  <text
                    x={segment.labelPos.x}
                    y={segment.labelPos.y}
                    textAnchor="middle"
                    dominantBaseline="middle"
                    className="text-[9px] font-semibold fill-gray-700 pointer-events-none"
                  >
                    {segment.percentage}%
                  </text>
                )}
              </g>
            ))}
          </svg>
        </div>

        <div className="w-full space-y-3">
          {innerSegments.map((innerSegment, index) => {
            const relatedOuter = outerSegments.filter(
              outer => outer.parentStatus === innerSegment.name
            );

            return (
              <div key={index} className="space-y-1">
                <div className="flex items-center justify-between text-sm">
                  <div className="flex items-center">
                    <div
                      className="w-3 h-3 rounded-full mr-2"
                      style={{ backgroundColor: innerSegment.color }}
                    />
                    <span className="font-semibold text-gray-900">{innerSegment.name}</span>
                  </div>
                  <span className="font-bold text-gray-900">{innerSegment.value}%</span>
                </div>

                {relatedOuter.length > 0 && (
                  <div className="ml-5 space-y-1">
                    {relatedOuter.map((outerSegment, outerIndex) => (
                      <div key={outerIndex} className="flex items-center justify-between text-xs">
                        <div className="flex items-center">
                          <div
                            className="w-2 h-2 rounded-full mr-2"
                            style={{ backgroundColor: outerSegment.color }}
                          />
                          <span className="text-gray-600">{outerSegment.name}</span>
                        </div>
                        <span className="text-gray-700">{outerSegment.value}%</span>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
      {hoveredInnerSegment !== null && (
        <ChartTooltip
          x={tooltipPos.x}
          y={tooltipPos.y}
          name={innerSegments[hoveredInnerSegment].name}
          value={innerSegments[hoveredInnerSegment].value}
          percentage={innerSegments[hoveredInnerSegment].percentage}
          visible={true}
        />
      )}
      {hoveredOuterSegment !== null && (
        <ChartTooltip
          x={tooltipPos.x}
          y={tooltipPos.y}
          name={outerSegments[hoveredOuterSegment].name}
          value={outerSegments[hoveredOuterSegment].value}
          percentage={outerSegments[hoveredOuterSegment].percentage}
          parentInfo={outerSegments[hoveredOuterSegment].parentStatus ? `Parent: ${outerSegments[hoveredOuterSegment].parentStatus}` : undefined}
          visible={true}
        />
      )}
    </div>
  );
};

export default NestedDonutChart;
