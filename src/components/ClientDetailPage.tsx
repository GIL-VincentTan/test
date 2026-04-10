import React, { useState, useEffect } from 'react';
import {
  ArrowLeft,
  Bell,
  Users,
  Briefcase,
  Building2,
  CheckCircle,
  Calendar,
  MapPin,
  Globe,
  Phone,
  Mail,
  User
} from 'lucide-react';
import { masterfileService, type MasterFile } from '../services/masterfileService';
import NestedDonutChart from './charts/NestedDonutChart';
import HorizontalBarChart from './charts/HorizontalBarChart';
import VerticalBarChart from './charts/VerticalBarChart';
import ClientDetailPageGeneral from './ClientDetailPageGeneral';
import ClientDetailPageRelatedProjects from './ClientDetailPageRelatedProjects';
import ClientDetailPageRelatedEntities from './ClientDetailPageRelatedEntities';
import ClientDetailPageRelations from './ClientDetailPageRelations';

interface ClientDetailPageProps {
  clientId: string;
  onBack: () => void;
  onSectionChange: (section: string, entityId?: string) => void;
}

const ClientDetailPage: React.FC<ClientDetailPageProps> = ({ clientId, onBack, onSectionChange }) => {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [client, setClient] = useState<MasterFile | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadClient();
  }, [clientId]);

  const loadClient = async () => {
    try {
      setLoading(true);
      const clientData = await masterfileService.getMasterFileById(clientId);
      setClient(clientData);
    } catch (error) {
      console.error('Error loading client:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="bg-gray-50 min-h-full p-8">
        <p className="text-gray-600">Loading client...</p>
      </div>
    );
  }

  if (!client) {
    return (
      <div className="bg-gray-50 min-h-full p-8">
        <p className="text-gray-600">Client not found</p>
      </div>
    );
  }

  const mockClient = {
    id: 0,
    name: client.name || client.full_legal_name || 'Unknown Client',
    type: client.category || 'Unknown',
    identificationNumber: client.business_registration_number || 'N/A',
    status: client.status === 'A' ? 'Active' : 'Inactive',
    since: client.client_since || 'N/A',
    jurisdiction: client.jurisdiction || 'Unknown',
    primaryContact: client.office_email || 'N/A',
    phone: client.office_telephone || 'N/A',
    relationshipManager: 'N/A',
    industry: client.industry_sector || 'N/A',
    riskRating: client.risk_rating || 'Unknown',
    lastUpdated: 'N/A',
    totalProjects: 0,
    activeProjects: 0,
    completedProjects: 0,
    totalEntities: 0,
    activeEntities: 0,
    closingEntities: 0,
    closedEntities: 0,
    entityStatus: { innerRing: [], outerRing: [] },
    masterfileTypes: [],
    businessRegistration: [],
    foreignRegistration: [],
    relatedProjects: [],
    relatedEntities: []
  };

  const getStatusColor = (status: string) => {
    switch (status.toLowerCase()) {
      case 'active': return 'bg-green-100 text-green-800 border-green-200';
      case 'inactive': return 'bg-gray-100 text-gray-800 border-gray-200';
      case 'pending': return 'bg-amber-100 text-amber-800 border-amber-200';
      default: return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  const tabs = [
    { id: 'dashboard', label: 'Dashboard' },
    { id: 'general', label: 'General' },
    { id: 'related-projects', label: 'Related Projects' },
    { id: 'related-entities', label: 'Related Entities' },
    { id: 'relations', label: 'Relations' }
  ];

  const renderDashboard = () => (
    <div className="space-y-6">
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <div>
            <h3 className="text-sm font-medium text-gray-500 mb-1">Client Name</h3>
            <p className="text-lg font-semibold text-gray-900">{mockClient.name}</p>
          </div>
          <div>
            <h3 className="text-sm font-medium text-gray-500 mb-1">ID Number</h3>
            <p className="text-lg font-semibold text-gray-900">{mockClient.identificationNumber}</p>
          </div>
          <div>
            <h3 className="text-sm font-medium text-gray-500 mb-1">Status</h3>
            <span className={`inline-flex px-3 py-1 rounded-full text-sm font-medium border ${getStatusColor(mockClient.status)}`}>
              {mockClient.status}
            </span>
          </div>
          <div>
            <h3 className="text-sm font-medium text-gray-500 mb-1">Type</h3>
            <p className="text-lg font-semibold text-gray-900">{mockClient.type}</p>
          </div>
          <div>
            <h3 className="text-sm font-medium text-gray-500 mb-1">Client Since</h3>
            <p className="text-lg font-semibold text-gray-900">
              {mockClient.since && mockClient.since !== 'N/A' ? new Date(mockClient.since).toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' }) : 'N/A'}
            </p>
          </div>
          <div>
            <h3 className="text-sm font-medium text-gray-500 mb-1">Jurisdiction</h3>
            <p className="text-lg font-semibold text-gray-900">{mockClient.jurisdiction}</p>
          </div>
          <div>
            <h3 className="text-sm font-medium text-gray-500 mb-1">Primary Contact</h3>
            <div className="flex items-center text-blue-600 hover:text-blue-800 cursor-pointer">
              <Mail className="w-4 h-4 mr-2" />
              <p className="text-sm font-medium">{mockClient.primaryContact}</p>
            </div>
          </div>
          <div>
            <h3 className="text-sm font-medium text-gray-500 mb-1">Relationship Manager</h3>
            <div className="flex items-center text-blue-600 hover:text-blue-800 cursor-pointer">
              <User className="w-4 h-4 mr-2" />
              <p className="text-sm font-medium">{mockClient.relationshipManager}</p>
            </div>
          </div>
          <div>
            <h3 className="text-sm font-medium text-gray-500 mb-1">Industry</h3>
            <p className="text-lg font-semibold text-gray-900">{mockClient.industry}</p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-white rounded-lg shadow-sm border-l-4 border-red-700 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600 mb-1">Total Projects</p>
              <p className="text-3xl font-bold text-gray-900">{mockClient.totalProjects}</p>
            </div>
            <div className="p-3 bg-red-100 rounded-lg">
              <Briefcase className="w-8 h-8 text-red-700" />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-sm border-l-4 border-green-600 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600 mb-1">Active Projects</p>
              <p className="text-3xl font-bold text-gray-900">{mockClient.activeProjects}</p>
            </div>
            <div className="p-3 bg-green-100 rounded-lg">
              <CheckCircle className="w-8 h-8 text-green-700" />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-sm border-l-4 border-red-700 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600 mb-1">Total Entities</p>
              <p className="text-3xl font-bold text-gray-900">{mockClient.totalEntities}</p>
            </div>
            <div className="p-3 bg-red-100 rounded-lg">
              <Building2 className="w-8 h-8 text-red-700" />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-sm border-l-4 border-green-600 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600 mb-1">Active Entities</p>
              <p className="text-3xl font-bold text-gray-900">{mockClient.activeEntities}</p>
            </div>
            <div className="p-3 bg-green-100 rounded-lg">
              <CheckCircle className="w-8 h-8 text-green-700" />
            </div>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
        <p className="text-gray-500 text-center py-8">Dashboard charts will be available soon</p>
      </div>
    </div>
  );

  const renderTabContent = () => {
    switch (activeTab) {
      case 'dashboard':
        return renderDashboard();
      case 'general':
        return <ClientDetailPageGeneral clientId={clientId} />;
      case 'related-projects':
        return <ClientDetailPageRelatedProjects clientId={clientId} onSectionChange={onSectionChange} />;
      case 'related-entities':
        return <ClientDetailPageRelatedEntities clientId={clientId} onSectionChange={onSectionChange} />;
      case 'relations':
        return <ClientDetailPageRelations clientId={clientId} />;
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
              <h1 className="text-xl font-semibold">{mockClient.name}</h1>
              <p className="text-sm text-gray-300">{mockClient.type} • {mockClient.jurisdiction}</p>
            </div>
          </div>
          <div className="flex items-center space-x-4">
            <button
              onClick={onBack}
              className="flex items-center space-x-2 px-4 py-2 text-gray-300 hover:text-white hover:bg-slate-600 rounded-lg transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
              <span className="text-sm font-medium">Back to Clients</span>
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

export default ClientDetailPage;
