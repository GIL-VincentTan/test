import React, { useState } from 'react';
import FormLibraryTab from './FormLibraryTab';
import WordReportsTab from './WordReportsTab';
import ExcelReportsTab from './ExcelReportsTab';

const TemplateManagementTab: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'forms' | 'word' | 'excel'>('forms');

  const tabs = [
    { id: 'forms' as const, label: 'Form Library' },
    { id: 'word' as const, label: 'Word Reports' },
    { id: 'excel' as const, label: 'Excel Reports' }
  ];

  const renderTabContent = () => {
    switch (activeTab) {
      case 'forms':
        return <FormLibraryTab />;
      case 'word':
        return <WordReportsTab />;
      case 'excel':
        return <ExcelReportsTab />;
      default:
        return <div>Select a tab</div>;
    }
  };

  return (
    <div className="h-full flex flex-col">
      <div className="bg-white border-b border-gray-200">
        <div className="px-8">
          <nav className="flex space-x-8">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`py-4 px-2 border-b-2 font-medium text-sm transition-colors ${
                  activeTab === tab.id
                    ? 'border-blue-600 text-blue-600'
                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </nav>
        </div>
      </div>

      <div className="flex-1 bg-gray-50 overflow-hidden">
        {renderTabContent()}
      </div>
    </div>
  );
};

export default TemplateManagementTab;
