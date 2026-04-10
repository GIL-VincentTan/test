import React, { useState } from 'react';
import GeneralAddrCardMaintenance from './GeneralAddrCardMaintenance';
import GeneralGlobalChange from './GeneralGlobalChange';
import GeneralAEOIFiling from './GeneralAEOIFiling';

interface GeneralSectionProps {
  onSectionChange: (section: string, entityId?: number, filter?: string) => void;
}

const GeneralSection: React.FC<GeneralSectionProps> = ({ onSectionChange }) => {
  const [activeSubSection, setActiveSubSection] = useState('address-card-maintenance');

  const renderSubSection = () => {
    switch (activeSubSection) {
      case 'address-card-maintenance':
        return <GeneralAddrCardMaintenance />;
      case 'global-change':
        return <GeneralGlobalChange />;
      case 'aeoi-filing':
        return <GeneralAEOIFiling />;
      default:
        return <GeneralAddrCardMaintenance />;
    }
  };

  return (
    <div className="bg-gray-50 min-h-full">
      <div className="bg-slate-700 text-white px-8 py-4 h-16 flex items-center">
        <h1 className="text-xl font-semibold">General</h1>
      </div>

      <div className="bg-white border-b border-gray-200">
        <div className="px-6">
          <nav className="flex space-x-8">
            <button
              onClick={() => setActiveSubSection('address-card-maintenance')}
              className={`py-4 px-1 border-b-2 font-medium text-sm ${
                activeSubSection === 'address-card-maintenance'
                  ? 'border-blue-500 text-blue-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
              }`}
            >
              Address Card Maintenance
            </button>
            <button
              onClick={() => setActiveSubSection('global-change')}
              className={`py-4 px-1 border-b-2 font-medium text-sm ${
                activeSubSection === 'global-change'
                  ? 'border-blue-500 text-blue-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
              }`}
            >
              Global Change
            </button>
            <button
              onClick={() => setActiveSubSection('aeoi-filing')}
              className={`py-4 px-1 border-b-2 font-medium text-sm ${
                activeSubSection === 'aeoi-filing'
                  ? 'border-blue-500 text-blue-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
              }`}
            >
              AEOI Filing Management
            </button>
          </nav>
        </div>
      </div>

      {renderSubSection()}
    </div>
  );
};

export default GeneralSection;
