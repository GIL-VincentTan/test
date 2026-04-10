import React, { useState, useEffect } from 'react';
import {
  ArrowLeft,
  Building2,
  Bell,
  Calendar,
  Clock,
  FileText,
  Users,
  AlertTriangle,
  CheckCircle,
  XCircle,
  Plus,
  Search,
  ExternalLink,
  Edit,
  MessageSquare,
  Upload,
  Network,
  User,
  MapPin,
  Globe,
  ChevronRight,
  Filter,
  Eye,
  Briefcase
} from 'lucide-react';
import EntityDetailPageGeneral from './EntityDetailPageGeneral';
import EntityDetailPageStatAddress from './EntityDetailPageStatAddress';
import EntityDetailPageRelations from './EntityDetailPageRelations';
import EntityDetailPageRegistration from './EntityDetailPageRegistration';
import EntityDetailPageShareholding from './EntityDetailPageShareholding';
import EntityDetailPageAssetsLiabilities from './EntityDetailPageAssetsLiabilities';
import EntityDetailPageOwnersControllers from './EntityDetailPageOwnersControllers';
import EntityDetailPageCharges from './EntityDetailPageCharges';
import EntityDetailPageGovernance from './EntityDetailPageGovernance';
import { masterfileService } from '../services/masterfileService';

interface EntityDetailPageProps {
  entityId: string | number;
  onBack: () => void;
}

interface EntityData {
  name: string;
  registrationNumber: string;
  type: string;
  jurisdiction: string;
  status: string;
  incorporationDate: string;
  financialYearEnd: string;
  registeredAgent: string;
  registeredOffice: string;
  clientGroup: string;
  project: string;
}

const EntityDetailPage: React.FC<EntityDetailPageProps> = ({ entityId, onBack }) => {
  const entityIdString = String(entityId);
  const [activeSubSection, setActiveSubSection] = useState('dashboard');
  const [newNote, setNewNote] = useState('');
  const [selectedDeadlineFilter, setSelectedDeadlineFilter] = useState('all');
  const [entity, setEntity] = useState<EntityData | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchEntityData();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [entityId]);

  const fetchEntityData = async () => {
    try {
      setLoading(true);
      const data = await masterfileService.getMasterFileById(entityIdString);

      if (data) {
        let addresses = [];
        let relations = [];

        try {
          addresses = await masterfileService.getMasterFileAddresses(entityIdString);
        } catch (err) {
          console.error('Error fetching addresses:', err);
        }

        try {
          relations = await masterfileService.getRelations('EP', entityIdString);
        } catch (err) {
          console.error('Error fetching relations:', err);
        }

        const registeredOfficeAddress = addresses?.find((addr: any) => addr.address_type === 'RO' && addr.is_active);
        const projectRelation = relations?.find((rel: any) => rel.is_active && rel.to_masterfile);

        setEntity({
          name: data.full_legal_name || data.name || 'Unknown Entity',
          registrationNumber: data.code || 'N/A',
          type: data.master_file_type_lookup?.name || getEntityType(data.master_file_type) || 'Unknown',
          jurisdiction: data.jurisdiction_lookup?.name || 'N/A',
          status: data.status_lookup?.name || getStatusLabel(data.status) || 'Unknown',
          incorporationDate: data.incorporation_date ? new Date(data.incorporation_date).toLocaleDateString() : 'N/A',
          financialYearEnd: 'N/A',
          registeredAgent: 'N/A',
          registeredOffice: registeredOfficeAddress?.address_card ?
            formatAddress(registeredOfficeAddress.address_card) : 'N/A',
          clientGroup: data.assigned_group?.full_legal_name || 'N/A',
          project: projectRelation?.to_masterfile?.full_legal_name || 'N/A'
        });
      } else {
        setEntity({
          name: 'Unknown Entity',
          registrationNumber: 'N/A',
          type: 'Unknown',
          jurisdiction: 'Unknown',
          status: 'Unknown',
          incorporationDate: 'N/A',
          financialYearEnd: 'N/A',
          registeredAgent: 'N/A',
          registeredOffice: 'N/A',
          clientGroup: 'N/A',
          project: 'N/A'
        });
      }
    } catch (err) {
      console.error('Error fetching entity:', err);
      setEntity({
        name: 'Unknown Entity',
        registrationNumber: 'N/A',
        type: 'Unknown',
        jurisdiction: 'Unknown',
        status: 'Unknown',
        incorporationDate: 'N/A',
        financialYearEnd: 'N/A',
        registeredAgent: 'N/A',
        registeredOffice: 'N/A',
        clientGroup: 'N/A',
        project: 'N/A'
      });
    } finally {
      setLoading(false);
    }
  };

  const formatAddress = (addressCard: any): string => {
    const parts = [
      addressCard.address_line1,
      addressCard.address_line2,
      addressCard.address_line3,
      addressCard.city,
      addressCard.postal_code,
      addressCard.country
    ].filter(part => part && part.trim() !== '');

    return parts.join(', ') || 'N/A';
  };

  const getEntityType = (type: string) => {
    switch (type) {
      case 'C': return 'Company';
      case 'L': return 'Legal Entity';
      case 'Trust': return 'Trust';
      default: return type;
    }
  };

  const getStatusLabel = (status: string) => {
    switch (status) {
      case 'A': return 'Active';
      case 'I': return 'Inactive';
      default: return status;
    }
  };

  if (loading) {
    return (
      <div className="bg-gray-50 min-h-full flex items-center justify-center">
        <div className="text-center">
          <p className="text-gray-600">Loading entity...</p>
        </div>
      </div>
    );
  }

  if (!entity) {
    return (
      <div className="bg-gray-50 min-h-full flex items-center justify-center">
        <div className="text-center">
          <p className="text-gray-600">Entity not found</p>
        </div>
      </div>
    );
  }

  const getStatusColor = (status: string) => {
    switch (status.toLowerCase()) {
      case 'active': return 'bg-green-100 text-green-800 border-green-200';
      case 'struck off': return 'bg-red-100 text-red-800 border-red-200';
      case 'in liquidation': return 'bg-amber-100 text-amber-800 border-amber-200';
      default: return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  const upcomingDeadlines = [
    { type: 'Annual Return', dueDate: '2025-01-15', status: 'Not Started', assignedTo: 'Sarah Chen', daysLeft: 14, urgency: 'medium' },
    { type: 'Tax Filing', dueDate: '2025-01-31', status: 'In Progress', assignedTo: 'Mike Johnson', daysLeft: 30, urgency: 'low' },
    { type: 'Board Resolution', dueDate: '2024-12-20', status: 'Overdue', assignedTo: 'Lisa Wong', daysLeft: -2, urgency: 'high' }
  ];

  const activities = [
    { type: 'note', user: 'John Smith', action: 'Added note: Discussed director appointment with client', time: '2 hours ago', icon: MessageSquare },
    { type: 'system', user: 'System', action: 'Annual Return filed successfully', time: '1 day ago', icon: CheckCircle },
    { type: 'upload', user: 'Sarah Chen', action: 'Uploaded Register of Members', time: '3 days ago', icon: Upload },
    { type: 'note', user: 'Mike Johnson', action: 'Client meeting scheduled for next week', time: '1 week ago', icon: MessageSquare }
  ];

  const recentDocuments = [
    { name: 'Certificate of Incorporation', category: 'Constitutional Docs', lastAccessed: '2 hours ago' },
    { name: 'Register of Directors', category: 'Registers', lastAccessed: '1 day ago' },
    { name: 'Board Resolution 2024-001', category: 'Resolutions & Minutes', lastAccessed: '3 days ago' },
    { name: 'Annual Return 2023', category: 'Compliance Filings', lastAccessed: '1 week ago' }
  ];

  const ContactPersons = [
    { name: 'John Anderson', role: 'Contact Person 1', appointmentDate: '2020-03-15', nationality: 'Singapore' },
    { name: 'Sarah Chen', role: 'Contact Person 2', appointmentDate: '2020-03-15', nationality: 'Singapore' },
    { name: 'Michael Wong', role: 'Contact Person 3', appointmentDate: '2021-06-01', nationality: 'Malaysia' }
  ];

  const FinancialContacts = [
    { name: 'Sarah Chen', role: 'Financial Contact 1', appointmentDate: '2020-03-15', nationality: 'Singapore' },
    { name: 'Michael Wong', role: 'Financial Contact 2', appointmentDate: '2020-03-15', nationality: 'Singapore' },
    { name: 'John Anderson', role: 'Financial Contact 3', appointmentDate: '2020-03-15', nationality: 'Singapore' }
  ];

  const relatedEntities = [
    { name: 'TechCorp Singapore Pte Ltd', relationship: 'Subsidiary' },
    { name: 'TechCorp Malaysia Sdn Bhd', relationship: 'Subsidiary' },
    { name: 'Global Tech Holdings Ltd', relationship: 'Parent Company' },
    { name: 'Innovation Partners LP', relationship: 'Sister Company' }
  ];

  const filteredDeadlines = selectedDeadlineFilter === 'all' 
    ? upcomingDeadlines 
    : upcomingDeadlines.filter(deadline => deadline.urgency === selectedDeadlineFilter);

  const subSections = [
    { id: 'dashboard', label: 'Dashboard' },
    { id: 'general', label: 'General' },
    { id: 'statutory-information', label: 'Statutory Addresses' },
    { id: 'relations', label: 'Relations' },
    { id: 'shareholdings', label: 'Shareholdings' },
    { id: 'registration', label: 'Registration' },
    { id: 'assets', label: 'Assets & Liabilities' },
    { id: 'owners-controllers', label: 'Owners & Controllers' },
    { id: 'charges', label: 'Charges' },
    { id: 'governance', label: 'Governance' },
  ];

  const renderSubSectionContent = () => {
    if (activeSubSection === 'dashboard') {
      return (
        <div className="space-y-8">
          {/* Header Band */}
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-6">
                <div>
                  <h2 className="text-2xl font-bold text-gray-900">
                    {entity.name} | {entity.registrationNumber}
                  </h2>
                  <div className="flex items-center space-x-4 mt-2">
                    <div className="flex items-center text-gray-600">
                      <Globe className="w-4 h-4 mr-2" />
                      <span>{entity.jurisdiction} – {entity.type}</span>
                    </div>
                    <span className={`px-3 py-1 rounded-full text-sm font-medium border ${getStatusColor(entity.status)}`}>
                      {entity.status}
                    </span>
                  </div>
                </div>
              </div>
              <div className="flex space-x-3">
                <button className="flex items-center space-x-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">
                  <Plus className="w-4 h-4" />
                  <span>New Task</span>
                </button>
                <button className="flex items-center space-x-2 px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors">
                  <MessageSquare className="w-4 h-4" />
                  <span>Log Activity</span>
                </button>
              </div>
            </div>
          </div>

          {/* Section 1: At-a-Glance Summary */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Vital Stats */}
            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Vital Statistics</h3>
              <div className="space-y-3">
                <div className="flex items-center">
                  <Calendar className="w-4 h-4 text-gray-400 mr-3" />
                  <div>
                    <p className="text-sm text-gray-600">Incorporation Date</p>
                    <p className="font-medium">{entity.incorporationDate}</p>
                  </div>
                </div>
                <div className="flex items-center">
                  <Clock className="w-4 h-4 text-gray-400 mr-3" />
                  <div>
                    <p className="text-sm text-gray-600">Financial Year-End</p>
                    <p className="font-medium">{entity.financialYearEnd}</p>
                  </div>
                </div>
                <div className="flex items-start">
                  <Building2 className="w-4 h-4 text-gray-400 mr-3 mt-1" />
                  <div>
                    <p className="text-sm text-gray-600">Registered Agent</p>
                    <p className="font-medium text-blue-600 hover:text-blue-800 cursor-pointer">
                      {entity.registeredAgent}
                    </p>
                  </div>
                </div>
                <div className="flex items-start">
                  <MapPin className="w-4 h-4 text-gray-400 mr-3 mt-1" />
                  <div>
                    <p className="text-sm text-gray-600">Registered Office</p>
                    <p className="font-medium text-sm">{entity.registeredOffice}</p>
                  </div>
                </div>
                <div className="flex items-center">
                  <Users className="w-4 h-4 text-gray-400 mr-3" />
                  <div>
                    <p className="text-sm text-gray-600">Client / Group</p>
                    <p className="font-medium text-blue-600 hover:text-blue-800 cursor-pointer">
                      {entity.clientGroup}
                    </p>
                  </div>
                </div>
                <div className="flex items-center">
                  <Briefcase className="w-4 h-4 text-gray-400 mr-3" />
                  <div>
                    <p className="text-sm text-gray-600">Project</p>
                    <p className="font-medium text-blue-600 hover:text-blue-800 cursor-pointer">
                      {entity.project}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Key People Overview */}
            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Key People</h3>
              <div className="space-y-4">
                <div>
                  <p className="text-sm text-gray-600 mb-2">Contact Person</p>
                  <div className="space-y-1">
                    {ContactPersons.slice(0, 2).map((director, index) => (
                      <p key={index} className="text-sm font-medium text-blue-600 hover:text-blue-800 cursor-pointer">
                        {director.name}
                      </p>
                    ))}
                    <p className="text-xs text-gray-500">+{ContactPersons.length - 2} more</p>
                  </div>
                </div>
                <div>
                  <p className="text-sm text-gray-600 mb-2">Financial Contact</p>
                  <div className="space-y-1">
                    {FinancialContacts.slice(0, 2).map((FinancialContact, index) => (
                      <p key={index} className="text-sm">
                        <span className="font-medium text-blue-600 hover:text-blue-800 cursor-pointer">
                          {FinancialContact.name}
                        </span>                        
                      </p>
                    ))}
                  </div>
                </div>
                <div>
                  <p className="text-sm text-gray-600 mb-1">Company Secretary</p>
                  <p className="text-sm font-medium text-blue-600 hover:text-blue-800 cursor-pointer">
                    Corporate Secretarial Services Ltd
                  </p>
                </div>
              </div>
            </div>

            {/* Critical Date Countdown */}
            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Next Deadline</h3>
              <div className="text-center">
                <div className="w-20 h-20 mx-auto mb-4 rounded-full bg-orange-100 flex items-center justify-center">
                  <div className="text-center">
                    <div className="text-2xl font-bold text-orange-600">14</div>
                    <div className="text-xs text-orange-600">DAYS</div>
                  </div>
                </div>
                <p className="font-semibold text-gray-900">Annual Return</p>
                <p className="text-sm text-gray-600">Due January 15, 2025</p>
                <button className="mt-3 px-4 py-2 bg-orange-600 text-white rounded-lg hover:bg-orange-700 transition-colors text-sm">
                  Start Filing
                </button>
              </div>
            </div>
          </div>

          {/* Section 2: Core Widgets */}
          <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
            {/* Left Column - Main Widgets */}
            <div className="xl:col-span-2 space-y-6">
              {/* Widget A: Compliance & Deadline Tracker */}
              <div className="bg-white rounded-lg shadow-sm border border-gray-200">
                <div className="p-6 border-b border-gray-200">
                  <div className="flex items-center justify-between">
                    <h3 className="text-lg font-semibold text-gray-900">Compliance & Deadlines</h3>
                    <div className="flex items-center space-x-2">
                      <select 
                        value={selectedDeadlineFilter}
                        onChange={(e) => setSelectedDeadlineFilter(e.target.value)}
                        className="text-sm border border-gray-300 rounded-lg px-3 py-1"
                      >
                        <option value="all">All Deadlines</option>
                        <option value="high">High Priority</option>
                        <option value="medium">Medium Priority</option>
                        <option value="low">Low Priority</option>
                      </select>
                    </div>
                  </div>
                </div>
                <div className="p-6">
                  {/* Overdue Tasks Alert */}
                  <div className="bg-red-50 border border-red-200 rounded-lg p-4 mb-4">
                    <div className="flex items-center">
                      <AlertTriangle className="w-5 h-5 text-red-600 mr-2" />
                      <span className="font-medium text-red-800">1 Overdue Task</span>
                    </div>
                  </div>
                  
                  <div className="space-y-3">
                    {filteredDeadlines.map((deadline, index) => (
                      <div key={index} className={`p-4 rounded-lg border ${
                        deadline.urgency === 'high' ? 'bg-red-50 border-red-200' :
                        deadline.urgency === 'medium' ? 'bg-orange-50 border-orange-200' :
                        'bg-green-50 border-green-200'
                      }`}>
                        <div className="flex items-center justify-between">
                          <div className="flex-1">
                            <div className="flex items-center space-x-3">
                              <h4 className="font-medium text-gray-900">{deadline.type}</h4>
                              <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                                deadline.status === 'Overdue' ? 'bg-red-100 text-red-800' :
                                deadline.status === 'In Progress' ? 'bg-blue-100 text-blue-800' :
                                'bg-gray-100 text-gray-800'
                              }`}>
                                {deadline.status}
                              </span>
                            </div>
                            <div className="mt-1 text-sm text-gray-600">
                              <span>Due: {deadline.dueDate}</span>
                              <span className="mx-2">•</span>
                              <span>Assigned to: {deadline.assignedTo}</span>
                            </div>
                          </div>
                          <button className="px-3 py-1 bg-blue-600 text-white rounded text-sm hover:bg-blue-700 transition-colors">
                            {deadline.status === 'Overdue' ? 'File Now' : 'View'}
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Widget B: Activity & Communications Feed */}
              <div className="bg-white rounded-lg shadow-sm border border-gray-200">
                <div className="p-6 border-b border-gray-200">
                  <h3 className="text-lg font-semibold text-gray-900">Activity Feed</h3>
                </div>
                <div className="p-6">
                  {/* Quick Note Entry */}
                  <div className="mb-6">
                    <div className="flex space-x-3">
                      <input
                        type="text"
                        placeholder="Add a quick note..."
                        value={newNote}
                        onChange={(e) => setNewNote(e.target.value)}
                        className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                      />
                      <button className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">
                        Add
                      </button>
                    </div>
                  </div>
                  
                  <div className="space-y-4">
                    {activities.map((activity, index) => {
                      const Icon = activity.icon;
                      return (
                        <div key={index} className="flex items-start space-x-3 p-3 hover:bg-gray-50 rounded-lg">
                          <div className={`p-2 rounded-full ${
                            activity.type === 'note' ? 'bg-blue-100' :
                            activity.type === 'system' ? 'bg-green-100' :
                            'bg-purple-100'
                          }`}>
                            <Icon className={`w-4 h-4 ${
                              activity.type === 'note' ? 'text-blue-600' :
                              activity.type === 'system' ? 'text-green-600' :
                              'text-purple-600'
                            }`} />
                          </div>
                          <div className="flex-1">
                            <p className="text-sm text-gray-900">{activity.action}</p>
                            <p className="text-xs text-gray-500 mt-1">
                              {activity.user} • {activity.time}
                            </p>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>
            </div>

            {/* Right Column - Secondary Widgets */}
            <div className="space-y-6">
              {/* Widget C: Document Repository Preview */}
              <div className="bg-white rounded-lg shadow-sm border border-gray-200">
                <div className="p-6 border-b border-gray-200">
                  <div className="flex items-center justify-between">
                    <h3 className="text-lg font-semibold text-gray-900">Documents</h3>
                    <Search className="w-4 h-4 text-gray-400" />
                  </div>
                </div>
                <div className="p-6">
                  <div className="space-y-3 mb-4">
                    {recentDocuments.map((doc, index) => (
                      <div key={index} className="flex items-center justify-between p-2 hover:bg-gray-50 rounded">
                        <div className="flex items-center space-x-2">
                          <FileText className="w-4 h-4 text-gray-400" />
                          <div>
                            <p className="text-sm font-medium text-gray-900">{doc.name}</p>
                            <p className="text-xs text-gray-500">{doc.category}</p>
                          </div>
                        </div>
                        <Eye className="w-4 h-4 text-gray-400 hover:text-gray-600 cursor-pointer" />
                      </div>
                    ))}
                  </div>
                  
                  <div className="border-t pt-4">
                    <p className="text-sm font-medium text-gray-900 mb-2">Quick Access</p>
                    <div className="grid grid-cols-2 gap-2 text-xs">
                      <button className="p-2 text-left hover:bg-gray-50 rounded">Constitutional Docs</button>
                      <button className="p-2 text-left hover:bg-gray-50 rounded">Registers</button>
                      <button className="p-2 text-left hover:bg-gray-50 rounded">Resolutions</button>
                      <button className="p-2 text-left hover:bg-gray-50 rounded">Certificates</button>
                    </div>
                  </div>
                </div>
              </div>

              {/* Widget D: Corporate Structure Visualization */}
              <div className="bg-white rounded-lg shadow-sm border border-gray-200">
                <div className="p-6 border-b border-gray-200">
                  <h3 className="text-lg font-semibold text-gray-900">Corporate Structure</h3>
                </div>
                <div className="p-6">
                  <div className="text-center">
                    <div className="inline-block p-3 bg-blue-100 rounded-lg mb-4">
                      <Network className="w-8 h-8 text-blue-600" />
                    </div>
                    <p className="text-sm text-gray-600 mb-4">Interactive structure diagram</p>
                    <button className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors text-sm">
                      View Full Structure
                    </button>
                  </div>
                </div>
              </div>

              {/* Widget F: Related Entities */}
              <div className="bg-white rounded-lg shadow-sm border border-gray-200">
                <div className="p-6 border-b border-gray-200">
                  <h3 className="text-lg font-semibold text-gray-900">Related Entities</h3>
                </div>
                <div className="p-6">
                  <div className="space-y-3">
                    {relatedEntities.map((entity, index) => (
                      <div key={index} className="flex items-center justify-between p-2 hover:bg-gray-50 rounded cursor-pointer">
                        <div>
                          <p className="text-sm font-medium text-blue-600 hover:text-blue-800">
                            {entity.name}
                          </p>
                          <p className="text-xs text-gray-500">{entity.relationship}</p>
                        </div>
                        <ChevronRight className="w-4 h-4 text-gray-400" />
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      );
    }

    if (activeSubSection === 'general') {
      return <EntityDetailPageGeneral entityId={entityIdString} />;
    }

    if (activeSubSection === 'statutory-information') {
      return <EntityDetailPageStatAddress entityId={entityIdString} />;
    }

    if (activeSubSection === 'relations') {
      return <EntityDetailPageRelations entityId={entityIdString} />;
    }

    if (activeSubSection === 'registration') {
      return <EntityDetailPageRegistration entityId={entityIdString} />;
    }

    if (activeSubSection === 'shareholdings') {
      return <EntityDetailPageShareholding entityId={entityIdString} />;
    }

    if (activeSubSection === 'assets') {
      return <EntityDetailPageAssetsLiabilities entityId={entityIdString} />;
    }

    if (activeSubSection === 'owners-controllers') {
      return <EntityDetailPageOwnersControllers entityId={entityIdString} />;
    }

    if (activeSubSection === 'charges') {
      return <EntityDetailPageCharges entityId={entityIdString} />;
    }

    if (activeSubSection === 'governance') {
      return <EntityDetailPageGovernance entityId={entityIdString} />;
    };

    return (
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-8">
        <h3 className="text-xl font-bold text-gray-900 mb-4">
          {sectionTitles[activeSubSection as keyof typeof sectionTitles]}
        </h3>
        <p className="text-gray-600">
          Content for {sectionTitles[activeSubSection as keyof typeof sectionTitles]} will be displayed here.
        </p>
        <div className="mt-6 p-4 bg-gray-50 rounded-lg">
          <p className="text-sm text-gray-500">
            This section will contain detailed information about the {activeSubSection} for {entity.name}.
          </p>
        </div>
      </div>
    );
  };

  return (
    <div className="bg-gray-50 min-h-full">
      {/* Dark Top Bar */}
      <div className="bg-slate-700 text-white px-8 py-4 h-16 flex items-center">
        <div className="flex items-center justify-between w-full">
          <div className="flex items-center space-x-4">
            <div>
              <h1 className="text-xl font-semibold">{entity.name}</h1>
              <p className="text-sm text-gray-300">{entity.type} • {entity.jurisdiction}</p>
            </div>
          </div>
          <div className="flex items-center space-x-4">
            <button
              onClick={onBack}
              className="flex items-center space-x-2 px-4 py-2 text-gray-300 hover:text-white hover:bg-slate-600 rounded-lg transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
              <span className="text-sm font-medium">Back to Entities</span>
            </button>
            <button className="p-2 text-gray-300 hover:text-white hover:bg-slate-600 rounded-lg transition-colors">
              <Bell className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>

      {/* Horizontal Menu - Tab Style - Positioned directly under top bar */}
      <div className="bg-white border-b border-gray-200">
        <div className="flex flex-wrap">
          {subSections.map((section) => (
            <button
              key={section.id}
              onClick={() => setActiveSubSection(section.id)}
              className={`px-6 py-4 text-sm font-medium transition-colors whitespace-nowrap border-b-2 ${
                activeSubSection === section.id
                  ? 'border-blue-600 text-blue-600 bg-blue-50'
                  : 'border-transparent text-gray-600 hover:text-gray-800 hover:border-gray-300'
              }`}
            >
              {section.label}
            </button>
          ))}
        </div>
      </div>

      {/* Main Content */}
      <div className="p-8">
        {/* Sub-section Content */}
        {renderSubSectionContent()}
      </div>
    </div>
  );
};

export default EntityDetailPage;