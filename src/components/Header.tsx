import React from 'react';
import { Bell, Search, User } from 'lucide-react';

interface HeaderProps {
  activeSection: string;
}

const Header: React.FC<HeaderProps> = ({ activeSection }) => {
  const getSectionTitle = (section: string) => {
    const titles: Record<string, string> = {
      'dashboard': 'Dashboard',
      'master-files': 'Master Files',
      'entities': 'Entities',
      'general': 'General',
      'reporting': 'Reporting',
      'configuration': 'Configuration',
    };
    return titles[section] || 'Dashboard';
  };

  return (
    <header className="bg-white border-b border-gray-200 px-8 py-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-gray-900">{getSectionTitle(activeSection)}</h2>
          <p className="text-gray-600 mt-1">Manage your corporate entities and trust structures</p>
        </div>
        
        <div className="flex items-center space-x-4">
          {/* Search */}
          <div className="relative">
            <Search className="w-5 h-5 text-gray-400 absolute left-3 top-1/2 transform -translate-y-1/2" />
            <input
              type="text"
              placeholder="Search entities, files..."
              className="pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent w-80"
            />
          </div>

          {/* Notifications */}
          <button className="p-2 text-gray-600 hover:text-gray-900 hover:bg-gray-100 rounded-lg transition-colors">
            <Bell className="w-5 h-5" />
          </button>
        </div>
      </div>
    </header>
  );
};

export default Header;