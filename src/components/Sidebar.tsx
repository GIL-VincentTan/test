import React, { useState } from 'react';
import {
  LayoutDashboard,
  FolderOpen,
  Building2,
  Settings,
  FileText,
  BarChart3,
  CheckSquare,
  Calendar,
  ListChecks,
  Users,
  ChevronDown,
  ChevronRight,
  Briefcase
} from 'lucide-react';

interface SidebarProps {
  activeSection: string;
  onSectionChange: (section: string, entityId?: number) => void;
}

const Sidebar: React.FC<SidebarProps> = ({ activeSection, onSectionChange }) => {
  const [clientManagementOpen, setClientManagementOpen] = useState(
    ['client-management-dashboard', 'clients', 'projects', 'entities'].includes(activeSection)
  );

  const menuItems = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard, color: 'bg-blue-500' },
    { id: 'tasks', label: 'Tasks', icon: CheckSquare, color: 'bg-red-500' },
    { id: 'calendar', label: 'Calendar', icon: Calendar, color: 'bg-teal-500' },
    { id: 'form-queue', label: 'Form Queue', icon: ListChecks, color: 'bg-purple-500' },
    { id: 'master-files', label: 'Master Files', icon: FolderOpen, color: 'bg-green-500' },
  ];

  const clientManagementItems = [
    { id: 'client-management-dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'clients', label: 'Clients', icon: Users },
    { id: 'projects', label: 'Projects', icon: Briefcase },
    { id: 'entities', label: 'Entities', icon: Building2 },
  ];

  const bottomMenuItems = [
    { id: 'general', label: 'General', icon: FileText, color: 'bg-orange-500' },
    { id: 'reporting', label: 'Reporting', icon: BarChart3, color: 'bg-amber-500' },
    { id: 'configuration', label: 'Configuration', icon: Settings, color: 'bg-gray-500' },
  ];

  const isClientManagementActive = ['client-management-dashboard', 'clients', 'projects', 'entities'].includes(activeSection);

  return (
    <div className="w-64 bg-white border-r border-gray-200 h-screen flex flex-col">
      {/* Logo Header */}
      <div className="px-6 py-6 border-b border-gray-200">
        <div className="flex items-center space-x-3">
          <div className="w-8 h-8 bg-blue-600 rounded-md flex items-center justify-center">
            <Building2 className="w-5 h-5 text-white" />
          </div>
          <h1 className="text-xl font-bold text-gray-900">Opus</h1>
        </div>
        <p className="text-gray-500 text-sm mt-1">Entity Management</p>
      </div>

      {/* Navigation Menu */}
      <nav className="flex-1 px-6 py-6 overflow-y-auto">
        <ul className="space-y-3">
          {menuItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeSection === item.id;

            return (
              <li key={item.id}>
                <button
                  onClick={() => onSectionChange(item.id)}
                  className={`w-full flex items-center px-3 py-2 rounded-lg transition-all duration-200 group ${
                    isActive
                      ? 'bg-blue-50 text-blue-700'
                      : 'text-gray-700 hover:bg-gray-50'
                  }`}
                >
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center mr-3 ${item.color}`}>
                    <Icon className="w-4 h-4 text-white" />
                  </div>
                  <span className="font-medium text-sm">{item.label}</span>
                </button>
              </li>
            );
          })}

          <li>
            <button
              onClick={() => setClientManagementOpen(!clientManagementOpen)}
              className={`w-full flex items-center px-3 py-2 rounded-lg transition-all duration-200 group ${
                isClientManagementActive
                  ? 'bg-blue-50 text-blue-700'
                  : 'text-gray-700 hover:bg-gray-50'
              }`}
            >
              <div className="w-8 h-8 rounded-full flex items-center justify-center mr-3 bg-cyan-600">
                <Users className="w-4 h-4 text-white" />
              </div>
              <span className="font-medium text-sm flex-1 text-left">Client Management</span>
              {clientManagementOpen ? (
                <ChevronDown className="w-4 h-4" />
              ) : (
                <ChevronRight className="w-4 h-4" />
              )}
            </button>

            {clientManagementOpen && (
              <ul className="mt-2 ml-11 space-y-1">
                {clientManagementItems.map((subItem) => {
                  const SubIcon = subItem.icon;
                  const isActive = activeSection === subItem.id;

                  return (
                    <li key={subItem.id}>
                      <button
                        onClick={() => onSectionChange(subItem.id)}
                        className={`w-full flex items-center px-3 py-2 rounded-lg transition-all duration-200 text-sm ${
                          isActive
                            ? 'bg-blue-100 text-blue-700 font-medium'
                            : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
                        }`}
                      >
                        <SubIcon className="w-4 h-4 mr-2" />
                        <span>{subItem.label}</span>
                      </button>
                    </li>
                  );
                })}
              </ul>
            )}
          </li>

          {bottomMenuItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeSection === item.id;

            return (
              <li key={item.id}>
                <button
                  onClick={() => onSectionChange(item.id)}
                  className={`w-full flex items-center px-3 py-2 rounded-lg transition-all duration-200 group ${
                    isActive
                      ? 'bg-blue-50 text-blue-700'
                      : 'text-gray-700 hover:bg-gray-50'
                  }`}
                >
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center mr-3 ${item.color}`}>
                    <Icon className="w-4 h-4 text-white" />
                  </div>
                  <span className="font-medium text-sm">{item.label}</span>
                </button>
              </li>
            );
          })}
        </ul>
      </nav>

      {/* User Profile Section */}
      <div className="px-6 py-4 border-t border-gray-200">
        <div className="flex items-center space-x-3 mb-3">
          <div className="w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center text-xs font-medium text-white">
            JD
          </div>
          <div>
            <p className="text-sm font-medium text-gray-900">John Doe</p>
            <p className="text-xs text-gray-500">Administrator</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Sidebar;