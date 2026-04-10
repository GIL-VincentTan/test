import React, { useState } from 'react';
import UsersTab from './config/UsersTab';
import SecuritySection from './config/SecuritySection';
import BusinessParametersSection from './config/BusinessParametersSection';
import TemplateManagementTab from './template/TemplateManagementTab';

interface ConfigurationPageProps {
  onSectionChange: (section: string) => void;
}

const ConfigurationPage: React.FC<ConfigurationPageProps> = ({ onSectionChange }) => {
  const [activeTab, setActiveTab] = useState<'users' | 'security' | 'settings' | 'template' | 'business-parameters'>('users');

  const tabs = [
    { id: 'users' as const, label: 'Users' },
    { id: 'security' as const, label: 'Security' },
    { id: 'settings' as const, label: 'Settings' },
    { id: 'template' as const, label: 'Template' },
    { id: 'business-parameters' as const, label: 'Business Parameters' }
  ];

  const renderTabContent = () => {
    switch (activeTab) {
      case 'users':
        return <UsersTab />;
      case 'security':
        return <SecuritySection />;
      case 'settings':
        return <div className="p-8 text-gray-600">Settings configuration - Coming Soon</div>;
      case 'template':
        return <TemplateManagementTab />;
      case 'business-parameters':
        return <BusinessParametersSection />;
      default:
        return <div className="p-8">Select a tab</div>;
    }
  };

  return (
    <div className="bg-gray-50 min-h-full">
      <div className="bg-slate-700 text-white px-8 py-4 h-16 flex items-center">
        <h1 className="text-xl font-semibold">Configuration</h1>
      </div>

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

      <div className="bg-gray-50">
        {renderTabContent()}
      </div>
    </div>
  );
};

export default ConfigurationPage;
