import React from 'react';

interface BarChartData {
  jurisdiction: string;
  count: number;
}

interface VerticalBarChartProps {
  data: BarChartData[];
  title: string;
}

const VerticalBarChart: React.FC<VerticalBarChartProps> = ({ data, title }) => {
  const maxValue = Math.max(...data.map(item => item.count));
  const colors = ['#3b82f6', '#10b981', '#f59e0b', '#8b5cf6', '#ef4444', '#6b7280'];

  return (
    <div className="bg-white rounded-lg border border-gray-200 p-6">
      <h3 className="text-sm font-semibold text-gray-900 mb-6">{title}</h3>
      <div className="flex items-end justify-between space-x-3 h-64">
        {data.map((item, index) => {
          const heightPercentage = (item.count / maxValue) * 100;
          const color = colors[index % colors.length];

          return (
            <div key={index} className="flex-1 flex flex-col items-center">
              <div className="w-full flex flex-col items-center justify-end flex-1 relative group">
                <div
                  className="absolute bottom-0 left-0 right-0 rounded-t-lg transition-all duration-300 hover:opacity-80 cursor-pointer"
                  style={{
                    height: `${heightPercentage}%`,
                    backgroundColor: color,
                    minHeight: '10px'
                  }}
                >
                  <div className="absolute -top-8 left-1/2 transform -translate-x-1/2 opacity-0 group-hover:opacity-100 transition-opacity bg-gray-900 text-white px-2 py-1 rounded text-xs whitespace-nowrap">
                    {item.count}
                  </div>
                </div>
              </div>
              <div className="mt-3 text-center">
                <div className="text-xs font-medium text-gray-900">{item.jurisdiction}</div>
                <div className="text-xs text-gray-500 mt-1">{item.count}</div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default VerticalBarChart;
