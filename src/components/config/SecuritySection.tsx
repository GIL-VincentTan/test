import React, { useState } from 'react';
import AdminGroupsTab from './AdminGroupsTab';
import UserGroupsTab from './UserGroupsTab';
import UserRolesTab from './UserRolesTab';

const SecuritySection: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'admin-groups' | 'user-groups' | 'user-roles'>('admin-groups');

  const tabs = [
    { id: 'admin-groups' as const, label: 'Administrator Groups' },
    { id: 'user-groups' as const, label: 'User Groups' },
    { id: 'user-roles' as const, label: 'User Roles' }
  ];

  const renderTabContent = () => {
    switch (activeTab) {
      case 'admin-groups':
        return <AdminGroupsTab />;
      case 'user-groups':
        return <UserGroupsTab />;
      case 'user-roles':
        return <UserRolesTab />;
      default:
        return null;
    }
  };

  return (
    <div>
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
      {renderTabContent()}
    </div>
  );
};

export default SecuritySection;
