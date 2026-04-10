import React from 'react';

interface BarChartData {
  name: string;
  value: number;
  color?: string;
}

interface HorizontalBarChartProps {
  data: BarChartData[];
  title: string;
  defaultColor?: string;
}

const HorizontalBarChart: React.FC<HorizontalBarChartProps> = ({
  data,
  title,
  defaultColor = '#991b1b'
}) => {
  const maxValue = Math.max(...data.map(item => item.value));

  return (
    <div className="bg-white rounded-lg border border-gray-200 p-6">
      <h3 className="text-sm font-semibold text-gray-900 mb-6">{title}</h3>
      <div className="space-y-4">
        {data.map((item, index) => {
          const widthPercentage = maxValue > 0 ? (item.value / maxValue) * 100 : 0;
          const barColor = item.color || defaultColor;

          return (
            <div key={index} className="flex items-center">
              <div className="w-24 text-sm text-gray-700 text-right pr-4">
                {item.name}
              </div>
              <div className="flex-1 flex items-center">
                <div className="relative flex-1 group">
                  <div
                    className="h-8 rounded transition-all duration-300 hover:opacity-80 cursor-pointer flex items-center justify-end pr-2"
                    style={{
                      width: `${Math.max(widthPercentage, 2)}%`,
                      backgroundColor: barColor,
                      minWidth: item.value > 0 ? '40px' : '0px'
                    }}
                  >
                    <span className="text-xs font-semibold text-white">
                      {item.value}
                    </span>
                  </div>
                  <div className="absolute left-0 top-10 opacity-0 group-hover:opacity-100 transition-opacity bg-gray-900 text-white px-2 py-1 rounded text-xs whitespace-nowrap z-10">
                    {item.name}: {item.value}
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default HorizontalBarChart;
