import React, { useState } from 'react';
import LookupTablesTab from './LookupTablesTab';
import LookupValuesEditPage from './LookupValuesEditPage';
import RelationshipTypesTab from './RelationshipTypesTab';
import IdentityTypesTab from './IdentityTypesTab';
import EntityTypesTab from './EntityTypesTab';
import { LookupTable } from '../../services/configurationService';

const BusinessParametersSection: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'lookup' | 'relationship' | 'identity' | 'entity'>('lookup');
  const [editingLookupTable, setEditingLookupTable] = useState<LookupTable | null>(null);

  const tabs = [
    { id: 'lookup' as const, label: 'Lookup' },
    { id: 'relationship' as const, label: 'Relationship Type' },
    { id: 'identity' as const, label: 'Identity Register Type' },
    { id: 'entity' as const, label: 'Entity Types' }
  ];

  const handleNavigateToEdit = (table: LookupTable) => {
    setEditingLookupTable(table);
  };

  const handleBackToList = () => {
    setEditingLookupTable(null);
  };

  const renderTabContent = () => {
    if (activeTab === 'lookup' && editingLookupTable) {
      return <LookupValuesEditPage table={editingLookupTable} onBack={handleBackToList} />;
    }

    switch (activeTab) {
      case 'lookup':
        return <LookupTablesTab onNavigateToEdit={handleNavigateToEdit} />;
      case 'relationship':
        return <RelationshipTypesTab />;
      case 'identity':
        return <IdentityTypesTab />;
      case 'entity':
        return <EntityTypesTab />;
      default:
        return null;
    }
  };

  return (
    <div>
      {!editingLookupTable && (
        <div className="bg-white border-b border-gray-200 px-8">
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
      )}
      {renderTabContent()}
    </div>
  );
};

export default BusinessParametersSection;
