import React, { useState } from 'react';
import GeneralGlobalChangeRelationOfficer from './GeneralGlobalChangeRelationOfficer';
import GeneralGlobalChangeAddress from './GeneralGlobalChangeAddress';
import GeneralGlobalChangeBankSignatory from './GeneralGlobalChangeBankSignatory';

const GeneralGlobalChange: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'relation-officer' | 'address-card' | 'bank-signatory'>('relation-officer');

  const renderTabContent = () => {
    switch (activeTab) {
      case 'relation-officer':
        return <GeneralGlobalChangeRelationOfficer />;
      case 'address-card':
        return <GeneralGlobalChangeAddress />;
      case 'bank-signatory':
        return <GeneralGlobalChangeBankSignatory />;
      default:
        return <GeneralGlobalChangeRelationOfficer />;
    }
  };

  return (
    <div className="h-full flex flex-col bg-gray-50">
      <div className="bg-white border-b border-gray-200">
        <div className="px-8">
          <nav className="flex space-x-8">
            <button
              onClick={() => setActiveTab('relation-officer')}
              className={`py-4 px-1 border-b-2 font-medium text-sm ${
                activeTab === 'relation-officer'
                  ? 'border-blue-500 text-blue-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
              }`}
            >
              Relation/Officer
            </button>
            <button
              onClick={() => setActiveTab('address-card')}
              className={`py-4 px-1 border-b-2 font-medium text-sm ${
                activeTab === 'address-card'
                  ? 'border-blue-500 text-blue-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
              }`}
            >
              Address Card
            </button>
            <button
              onClick={() => setActiveTab('bank-signatory')}
              className={`py-4 px-1 border-b-2 font-medium text-sm ${
                activeTab === 'bank-signatory'
                  ? 'border-blue-500 text-blue-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
              }`}
            >
              Bank Signatory
            </button>
          </nav>
        </div>
      </div>

      {renderTabContent()}
    </div>
  );
};

export default GeneralGlobalChange;
