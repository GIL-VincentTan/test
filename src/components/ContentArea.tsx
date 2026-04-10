import React, { useState } from 'react';
import Dashboard from './Dashboard';
import EntitiesPage from './EntitiesPage';
import EntityDetailPage from './EntityDetailPage';
import TasksPage from './TasksPage';
import CalendarPage from './CalendarPage';
import { Building2, FileText, BarChart3, Settings, FolderOpen } from 'lucide-react';
import EntityDetailPageCharges from './EntityDetailPageCharges';
import EntityDetailPageGovernance from './EntityDetailPageGovernance';
import MasterFiles from './MasterFiles';
import MasterFileDetailPage from './MasterFileDetailPage';
import GeneralSection from './GeneralSection';
import ReportingPage from './ReportingPage';
import ConfigurationPage from './ConfigurationPage';
import FormGenerationQueuePage from './FormGenerationQueuePage';
import ClientManagementDashboard from './ClientManagementDashboard';
import ClientsPage from './ClientsPage';
import ProjectsPage from './ProjectsPage';
import ProjectDetailPage from './ProjectDetailPage';
import ClientDetailPage from './ClientDetailPage';

interface ContentAreaProps {
  activeSection: string;
  selectedEntityId: number | string | null;
  activeFilter?: string;
  onSectionChange: (section: string, entityId?: number | string, filter?: string) => void;
}

const ContentArea: React.FC<ContentAreaProps> = ({ activeSection, selectedEntityId, activeFilter, onSectionChange }) => {
  const renderContent = () => {
    switch (activeSection) {
      case 'dashboard':
        return <Dashboard onSectionChange={onSectionChange} />;

      case 'tasks':
        return <TasksPage onSectionChange={onSectionChange} initialFilter={activeFilter} />;

      case 'calendar':
        return <CalendarPage onSectionChange={onSectionChange} />;

      case 'entity-detail':
        return selectedEntityId ? (
          <EntityDetailPage
            entityId={selectedEntityId}
            onBack={() => onSectionChange('entities')}
          />
        ) : (
          <div className="p-8 bg-gray-50 min-h-full">
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-8 text-center">
              <p className="text-gray-600">No entity selected</p>
            </div>
          </div>
        );

      case 'master-file-detail':
        return selectedEntityId ? (
          <MasterFileDetailPage
            masterFileId={selectedEntityId}
            onBack={() => onSectionChange('master-files')}
          />
        ) : (
          <div className="p-8 bg-gray-50 min-h-full">
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-8 text-center">
              <p className="text-gray-600">No master file selected</p>
            </div>
          </div>
        );

      case 'master-files':
        return (
          <MasterFiles onSectionChange={onSectionChange} />
        );

      case 'client-management-dashboard':
        return <ClientManagementDashboard onSectionChange={onSectionChange} />;

      case 'clients':
        return <ClientsPage onSectionChange={onSectionChange} />;

      case 'client-detail':
        return selectedEntityId ? (
          <ClientDetailPage
            clientId={selectedEntityId}
            onBack={() => onSectionChange('clients')}
            onSectionChange={onSectionChange}
          />
        ) : (
          <div className="p-8 bg-gray-50 min-h-full">
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-8 text-center">
              <p className="text-gray-600">No client selected</p>
            </div>
          </div>
        );

      case 'projects':
        return <ProjectsPage onSectionChange={onSectionChange} />;

      case 'project-detail':
        return selectedEntityId ? (
          <ProjectDetailPage
            projectId={selectedEntityId}
            onBack={() => onSectionChange('projects')}
          />
        ) : (
          <div className="p-8 bg-gray-50 min-h-full">
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-8 text-center">
              <p className="text-gray-600">No project selected</p>
            </div>
          </div>
        );

      case 'entities':
        return <EntitiesPage onSectionChange={onSectionChange} />;

      case 'general':
        return (
          <GeneralSection onSectionChange={onSectionChange} />
        );

      case 'reporting':
        return <ReportingPage onSectionChange={onSectionChange} />;

      case 'configuration':
        return <ConfigurationPage onSectionChange={onSectionChange} />;

      case 'form-queue':
        return <FormGenerationQueuePage />;

      default:
        return <Dashboard onSectionChange={onSectionChange} />;
    }
  };

  return (
    <div className="flex-1 overflow-auto">
      {renderContent()}
    </div>
  );
};

export default ContentArea;