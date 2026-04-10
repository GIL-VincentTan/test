import React, { useState } from 'react';
import { Bell } from 'lucide-react';
import CustomReportBuilder from './CustomReportBuilder';
import WordReportsSection from './WordReportsSection';
import ExcelReportsSection from './ExcelReportsSection';

interface ReportingPageProps {
  onSectionChange: (section: string, entityId?: number, filter?: string) => void;
}

const ReportingPage: React.FC<ReportingPageProps> = ({ onSectionChange }) => {
  const [activeTab, setActiveTab] = useState('custom-report');

  const renderTabContent = () => {
    switch (activeTab) {
      case 'custom-report':
        return <CustomReportBuilder />;
      case 'word-reports':
        return <WordReportsSection />;
      case 'excel-reports':
        return <ExcelReportsSection />;
      default:
        return <CustomReportBuilder />;
    }
  };

  return (
    <div className="bg-gray-50 min-h-full">
      <div className="bg-slate-700 text-white px-8 py-4 h-16 flex items-center">
        <div className="flex items-center justify-between w-full">
          <h1 className="text-xl font-semibold">Reporting</h1>
          <div className="flex items-center space-x-4">
            <button className="p-2 text-gray-300 hover:text-white hover:bg-slate-600 rounded-lg transition-colors">
              <Bell className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>

      <div className="bg-white border-b border-gray-200">
        <div className="px-6">
          <nav className="flex space-x-8">
            <button
              onClick={() => setActiveTab('custom-report')}
              className={`py-4 px-1 border-b-2 font-medium text-sm ${
                activeTab === 'custom-report'
                  ? 'border-blue-500 text-blue-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
              }`}
            >
              Custom Report
            </button>
            <button
              onClick={() => setActiveTab('word-reports')}
              className={`py-4 px-1 border-b-2 font-medium text-sm ${
                activeTab === 'word-reports'
                  ? 'border-blue-500 text-blue-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
              }`}
            >
              Word Reports
            </button>
            <button
              onClick={() => setActiveTab('excel-reports')}
              className={`py-4 px-1 border-b-2 font-medium text-sm ${
                activeTab === 'excel-reports'
                  ? 'border-blue-500 text-blue-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
              }`}
            >
              Excel Reports
            </button>
          </nav>
        </div>
      </div>

      {renderTabContent()}
    </div>
  );
};

export default ReportingPage;
