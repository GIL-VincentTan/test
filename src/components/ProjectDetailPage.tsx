import React, { useState, useEffect } from 'react';
import {
  ArrowLeft,
  Bell,
  Building2,
  CheckCircle,
  Briefcase,
  Calendar,
  User,
  Mail,
  Globe,
  Hourglass,
  XCircle
} from 'lucide-react';
import { masterfileService, type MasterFile, type Relation } from '../services/masterfileService';
import ProjectDetailPageGeneral from './ProjectDetailPageGeneral';
import ProjectDetailPageRelatedEntities from './ProjectDetailPageRelatedEntities';
import ProjectDetailPageRelations from './ProjectDetailPageRelations';

interface ProjectDetailPageProps {
  projectId: string | number;
  onBack: () => void;
}

const ProjectDetailPage: React.FC<ProjectDetailPageProps> = ({ projectId, onBack }) => {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [project, setProject] = useState<MasterFile | null>(null);
  const [relatedEntities, setRelatedEntities] = useState<Relation[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadProject();
  }, [projectId]);

  const loadProject = async () => {
    try {
      setLoading(true);
      const data = await masterfileService.getMasterFileById(String(projectId));
      setProject(data);
      if (data) {
        try {
          const entities = await masterfileService.getRelations('PE', data.id);
          setRelatedEntities(entities || []);
        } catch {
          setRelatedEntities([]);
        }
      }
    } catch (error) {
      console.error('Error loading project:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="bg-gray-50 min-h-full p-8">
        <p className="text-gray-600">Loading project...</p>
      </div>
    );
  }

  if (!project) {
    return (
      <div className="bg-gray-50 min-h-full p-8">
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-8 text-center">
          <p className="text-gray-600">Project not found</p>
          <button
            onClick={onBack}
            className="mt-4 px-4 py-2 text-blue-600 hover:text-blue-800 transition-colors"
          >
            Back to Projects
          </button>
        </div>
      </div>
    );
  }

  const getStatusLabel = (status: string | null) => {
    if (!status) return 'Unknown';
    const lookup = project.status_lookup;
    if (lookup) return lookup.name;
    switch (status) {
      case 'A': return 'Active';
      case 'C': return 'Completed';
      case 'I': return 'Inactive';
      default: return status;
    }
  };

  const getStatusColor = (status: string | null) => {
    switch (status) {
      case 'A': return 'bg-green-100 text-green-800 border-green-200';
      case 'C': return 'bg-gray-100 text-gray-800 border-gray-200';
      case 'I': return 'bg-amber-100 text-amber-800 border-amber-200';
      default: return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  const tabs = [
    { id: 'dashboard', label: 'Dashboard' },
    { id: 'general', label: 'General' },
    { id: 'related-entities', label: 'Related Entities' },
    { id: 'relations', label: 'Relations' }
  ];

  const activeEntities = relatedEntities.filter(r => r.is_active);
  const inactiveEntities = relatedEntities.filter(r => !r.is_active);

  const rmName = project.relationship_manager
    ? `${project.relationship_manager.first_name} ${project.relationship_manager.last_name}`
    : 'N/A';

  const jurisdictionName = project.jurisdiction_lookup?.name || 'N/A';
  const categoryLabel = project.category || project.master_file_type_lookup?.name || 'N/A';

  const renderDashboard = () => (
    <div className="space-y-6">
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <div>
            <h3 className="text-sm font-medium text-gray-500 mb-1">Project Name</h3>
            <p className="text-lg font-semibold text-gray-900">{project.full_legal_name || project.name}</p>
          </div>
          <div>
            <h3 className="text-sm font-medium text-gray-500 mb-1">Code</h3>
            <p className="text-lg font-semibold text-gray-900">{project.code}</p>
          </div>
          <div>
            <h3 className="text-sm font-medium text-gray-500 mb-1">Status</h3>
            <span className={`inline-flex px-3 py-1 rounded-full text-sm font-medium border ${getStatusColor(project.status)}`}>
              {getStatusLabel(project.status)}
            </span>
          </div>
          <div>
            <h3 className="text-sm font-medium text-gray-500 mb-1">Type</h3>
            <p className="text-lg font-semibold text-gray-900">{categoryLabel}</p>
          </div>
          <div>
            <h3 className="text-sm font-medium text-gray-500 mb-1">Jurisdiction</h3>
            <div className="flex items-center">
              <Globe className="w-4 h-4 mr-2 text-gray-400" />
              <p className="text-lg font-semibold text-gray-900">{jurisdictionName}</p>
            </div>
          </div>
          <div>
            <h3 className="text-sm font-medium text-gray-500 mb-1">Relationship Manager</h3>
            <div className="flex items-center">
              <User className="w-4 h-4 mr-2 text-gray-400" />
              <p className="text-lg font-semibold text-gray-900">{rmName}</p>
            </div>
          </div>
          {project.client_since && (
            <div>
              <h3 className="text-sm font-medium text-gray-500 mb-1">Start Date</h3>
              <div className="flex items-center">
                <Calendar className="w-4 h-4 mr-2 text-gray-400" />
                <p className="text-lg font-semibold text-gray-900">
                  {new Date(project.client_since).toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' })}
                </p>
              </div>
            </div>
          )}
          {project.office_email && (
            <div>
              <h3 className="text-sm font-medium text-gray-500 mb-1">Contact Email</h3>
              <div className="flex items-center text-blue-600">
                <Mail className="w-4 h-4 mr-2" />
                <p className="text-sm font-medium">{project.office_email}</p>
              </div>
            </div>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white rounded-lg shadow-sm border-l-4 border-blue-600 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600 mb-1">Total Entities</p>
              <p className="text-3xl font-bold text-gray-900">{relatedEntities.length}</p>
            </div>
            <div className="p-3 bg-blue-100 rounded-lg">
              <Building2 className="w-8 h-8 text-blue-700" />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-sm border-l-4 border-green-600 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600 mb-1">Active Relations</p>
              <p className="text-3xl font-bold text-gray-900">{activeEntities.length}</p>
            </div>
            <div className="p-3 bg-green-100 rounded-lg">
              <CheckCircle className="w-8 h-8 text-green-700" />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-sm border-l-4 border-gray-400 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600 mb-1">Inactive Relations</p>
              <p className="text-3xl font-bold text-gray-900">{inactiveEntities.length}</p>
            </div>
            <div className="p-3 bg-gray-100 rounded-lg">
              <XCircle className="w-8 h-8 text-gray-500" />
            </div>
          </div>
        </div>
      </div>

      {relatedEntities.length > 0 && (
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <h3 className="text-sm font-semibold text-gray-900 mb-4">Related Entities</h3>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50 border-b border-gray-200">
                <tr>
                  <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Entity</th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Code</th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Relationship</th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {relatedEntities.slice(0, 5).map((rel) => (
                  <tr key={rel.id} className="hover:bg-gray-50 transition-colors">
                    <td className="px-4 py-3 text-sm font-medium text-blue-600">
                      {rel.to_masterfile?.full_legal_name || 'Unknown'}
                    </td>
                    <td className="px-4 py-3 text-sm text-gray-900">
                      {rel.to_masterfile?.code || rel.to_mf_code || '-'}
                    </td>
                    <td className="px-4 py-3">
                      <span className="inline-flex px-2 py-1 text-xs font-medium bg-blue-100 text-blue-800 rounded-full">
                        {rel.relationship_type?.description || '-'}
                      </span>
                    </td>
                    <td className="px-4 py-3">
                      <span className={`inline-flex px-2 py-1 text-xs font-medium rounded-full ${
                        rel.is_active ? 'bg-green-100 text-green-800' : 'bg-gray-100 text-gray-800'
                      }`}>
                        {rel.is_active ? 'Active' : 'Inactive'}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          {relatedEntities.length > 5 && (
            <div className="mt-4 text-center">
              <button
                onClick={() => setActiveTab('related-entities')}
                className="text-sm text-blue-600 hover:text-blue-800 font-medium transition-colors"
              >
                View all {relatedEntities.length} entities
              </button>
            </div>
          )}
        </div>
      )}

      {project.notes && (
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <h3 className="text-sm font-semibold text-gray-900 mb-2">Notes</h3>
          <p className="text-sm text-gray-700 whitespace-pre-wrap">{project.notes}</p>
        </div>
      )}
    </div>
  );

  const renderTabContent = () => {
    switch (activeTab) {
      case 'dashboard':
        return renderDashboard();
      case 'general':
        return <ProjectDetailPageGeneral projectId={project.id} />;
      case 'related-entities':
        return <ProjectDetailPageRelatedEntities projectId={project.id} />;
      case 'relations':
        return <ProjectDetailPageRelations projectId={project.id} />;
      default:
        return renderDashboard();
    }
  };

  return (
    <div className="bg-gray-50 min-h-full">
      <div className="bg-slate-700 text-white px-8 py-4 h-16 flex items-center">
        <div className="flex items-center justify-between w-full">
          <div className="flex items-center space-x-4">
            <div>
              <h1 className="text-xl font-semibold">{project.full_legal_name || project.name}</h1>
              <p className="text-sm text-gray-300">{project.code}</p>
            </div>
            <span className={`inline-flex px-3 py-1 rounded-full text-xs font-medium border ${getStatusColor(project.status)}`}>
              {getStatusLabel(project.status)}
            </span>
          </div>
          <div className="flex items-center space-x-4">
            <button
              onClick={onBack}
              className="flex items-center space-x-2 px-4 py-2 text-gray-300 hover:text-white hover:bg-slate-600 rounded-lg transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
              <span className="text-sm font-medium">Back to Projects</span>
            </button>
            <button className="p-2 text-gray-300 hover:text-white hover:bg-slate-600 rounded-lg transition-colors">
              <Bell className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>

      <div className="bg-white border-b border-gray-200">
        <div className="flex flex-wrap">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`px-6 py-4 text-sm font-medium transition-colors whitespace-nowrap border-b-2 ${
                activeTab === tab.id
                  ? 'border-blue-600 text-blue-600 bg-blue-50'
                  : 'border-transparent text-gray-600 hover:text-gray-800 hover:border-gray-300'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      <div className="p-8">
        {renderTabContent()}
      </div>
    </div>
  );
};

export default ProjectDetailPage;
