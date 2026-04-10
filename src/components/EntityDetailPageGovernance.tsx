import React, { useState } from 'react';
import { 
  Plus, 
  Search, 
  Filter, 
  Edit, 
  Eye, 
  CheckCircle, 
  Clock, 
  XCircle, 
  X, 
  ChevronLeft, 
  ChevronRight,
  Upload,
  FileText,
  Calendar,
  Users,
  Building2,
  AlertTriangle,
  Download,
  MessageSquare,
  User,
  MapPin,
  Video,
  Repeat,
  Target,
  BookOpen,
  Gavel,
  FileCheck,
  ClipboardCheck
} from 'lucide-react';

interface EntityDetailPageGovernanceProps {
  entityId: string | number;
}

const EntityDetailPageGovernance: React.FC<EntityDetailPageGovernanceProps> = ({ entityId }) => {
  const [quickFilter, setQuickFilter] = useState('All');
  const [filters, setFilters] = useState({
    status: 'All',
    dateRange: 'Next 90 Days',
    search: ''
  });
  const [showSlidePanel, setShowSlidePanel] = useState(false);
  const [panelType, setPanelType] = useState<'create' | 'edit' | 'log' | null>(null);
  const [slideStep, setSlideStep] = useState(1);
  const [selectedActivity, setSelectedActivity] = useState<any>(null);
  const [showDetailView, setShowDetailView] = useState(false);
  const [detailActiveTab, setDetailActiveTab] = useState('summary');
  const [formData, setFormData] = useState({
    activityType: '',
    title: '',
    description: '',
    assignedTo: '',
    priority: 'Medium',
    relatedTo: '',
    // Meeting specific
    meetingType: '',
    periodFrom: '',
    periodTo: '',
    dateTime: '',
    location: '',
    attendees: [] as string[],
    agendaItems: '',
    // Filing specific
    filingType: '',
    authority: '',
    dueDate: '',
    // Review specific
    reviewType: '',
    reviewPeriod: '',
    reviewers: [] as string[],
    // Recurrence
    recurrencePattern: 'None',
    endDate: '',
    occurrences: ''
  });
  const [logData, setLogData] = useState({
    actualDate: '',
    status: '',
    outcomeNotes: '',
    nextOccurrenceDate: '',
    // Filing specific
    dateFiled: '',
    filingReference: '',
    // Review specific
    findings: ''
  });
  const [uploadedFiles, setUploadedFiles] = useState<string[]>([]);

  // Mock data for activities
  const activities = [
    {
      id: 1,
      type: 'Meeting',
      title: 'Q4 Board Meeting',
      description: 'Quarterly board meeting to review financial performance',
      dueDate: '2024-12-20',
      status: 'Scheduled',
      assignedTo: 'John Smith',
      relatedTo: 'Board of Directors',
      priority: 'High',
      meetingType: 'Board',
      location: 'Conference Room A',
      recurrence: 'Quarterly'
    },
    {
      id: 2,
      type: 'Filing',
      title: 'Annual Return 2024',
      description: 'Submit annual return to ACRA',
      dueDate: '2025-01-15',
      status: 'Overdue',
      assignedTo: 'Sarah Chen',
      relatedTo: 'TechCorp Holdings Ltd',
      priority: 'High',
      filingType: 'Annual Return',
      authority: 'ACRA Singapore'
    },
    {
      id: 3,
      type: 'Review',
      title: 'KYC Review - John Anderson',
      description: 'Annual KYC review for beneficial owner',
      dueDate: '2024-12-25',
      status: 'Upcoming',
      assignedTo: 'Mike Johnson',
      relatedTo: 'John Anderson (BO)',
      priority: 'Medium',
      reviewType: 'KYC/AML',
      reviewPeriod: 'Annual'
    },
    {
      id: 4,
      type: 'Meeting',
      title: 'AGM 2024',
      description: 'Annual General Meeting',
      dueDate: '2024-11-15',
      status: 'Completed',
      assignedTo: 'Lisa Wong',
      relatedTo: 'Shareholders',
      priority: 'High',
      meetingType: 'AGM',
      location: 'Virtual'
    }
  ];

  // Mock data for occurrences
  const occurrences = [
    {
      id: 1,
      activityId: 1,
      scheduledDate: '2024-12-20',
      actualDate: '',
      status: 'Scheduled',
      outcomeNotes: '',
      documents: []
    },
    {
      id: 2,
      activityId: 1,
      scheduledDate: '2024-09-20',
      actualDate: '2024-09-20',
      status: 'Completed',
      outcomeNotes: 'All agenda items discussed. Approved Q3 financial statements.',
      documents: ['Q3 Board Minutes.pdf', 'Financial Statements Q3.pdf']
    },
    {
      id: 3,
      activityId: 4,
      scheduledDate: '2024-11-15',
      actualDate: '2024-11-15',
      status: 'Completed',
      outcomeNotes: 'AGM completed successfully. All resolutions passed.',
      documents: ['AGM Minutes 2024.pdf', 'Signed Resolutions.pdf']
    }
  ];

  const handleOpenPanel = (type: 'create' | 'edit' | 'log', activity?: any) => {
    setPanelType(type);
    setSelectedActivity(activity || null);
    setShowSlidePanel(true);
    setSlideStep(1);
    setUploadedFiles([]);
    
    if (type === 'edit' && activity) {
      setFormData({
        activityType: activity.type,
        title: activity.title,
        description: activity.description,
        assignedTo: activity.assignedTo,
        priority: activity.priority,
        relatedTo: activity.relatedTo,
        meetingType: activity.meetingType || '',
        periodFrom: '',
        periodTo: '',
        dateTime: activity.dueDate || '',
        location: activity.location || '',
        attendees: [],
        agendaItems: '',
        filingType: activity.filingType || '',
        authority: activity.authority || '',
        dueDate: activity.dueDate || '',
        reviewType: activity.reviewType || '',
        reviewPeriod: activity.reviewPeriod || '',
        reviewers: [],
        recurrencePattern: activity.recurrence ? 'Quarterly' : 'None',
        endDate: '',
        occurrences: ''
      });
    } else if (type === 'log' && activity) {
      setLogData({
        actualDate: new Date().toISOString().split('T')[0],
        status: '',
        outcomeNotes: '',
        nextOccurrenceDate: '',
        dateFiled: '',
        filingReference: '',
        findings: ''
      });
    } else {
      setFormData({
        activityType: '',
        title: '',
        description: '',
        assignedTo: '',
        priority: 'Medium',
        relatedTo: '',
        meetingType: '',
        periodFrom: '',
        periodTo: '',
        dateTime: '',
        location: '',
        attendees: [],
        agendaItems: '',
        filingType: '',
        authority: '',
        dueDate: '',
        reviewType: '',
        reviewPeriod: '',
        reviewers: [],
        recurrencePattern: 'None',
        endDate: '',
        occurrences: ''
      });
    }
  };

  const handleViewDetail = (activity: any) => {
    setSelectedActivity(activity);
    setShowDetailView(true);
    setDetailActiveTab('summary');
  };

  const handleFormChange = (field: string, value: string | string[]) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handleLogChange = (field: string, value: string) => {
    setLogData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handleSave = () => {
    // Handle save logic here
    console.log('Saving:', panelType, formData, logData, uploadedFiles);
    setShowSlidePanel(false);
  };

  const getActivityIcon = (type: string) => {
    switch (type) {
      case 'Meeting':
        return <Users className="w-4 h-4 text-blue-600" />;
      case 'Filing':
        return <FileCheck className="w-4 h-4 text-green-600" />;
      case 'Review':
        return <ClipboardCheck className="w-4 h-4 text-purple-600" />;
      default:
        return <Calendar className="w-4 h-4 text-gray-400" />;
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'Completed':
        return <CheckCircle className="w-4 h-4 text-green-600" />;
      case 'Overdue':
        return <XCircle className="w-4 h-4 text-red-600" />;
      case 'Upcoming':
      case 'Scheduled':
        return <Clock className="w-4 h-4 text-yellow-600" />;
      case 'Cancelled':
        return <X className="w-4 h-4 text-gray-400" />;
      default:
        return <Clock className="w-4 h-4 text-gray-400" />;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Completed':
        return 'bg-green-100 text-green-800';
      case 'Overdue':
        return 'bg-red-100 text-red-800';
      case 'Upcoming':
      case 'Scheduled':
        return 'bg-yellow-100 text-yellow-800';
      case 'Cancelled':
        return 'bg-gray-100 text-gray-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'High':
        return 'bg-red-100 text-red-800';
      case 'Medium':
        return 'bg-yellow-100 text-yellow-800';
      case 'Low':
        return 'bg-green-100 text-green-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const filteredActivities = activities.filter(activity => {
    const matchesQuickFilter = quickFilter === 'All' || 
      (quickFilter === 'Meetings' && activity.type === 'Meeting') ||
      (quickFilter === 'Filings' && activity.type === 'Filing') ||
      (quickFilter === 'Reviews' && activity.type === 'Review');
    
    const matchesStatus = filters.status === 'All' || activity.status === filters.status;
    
    const matchesSearch = filters.search === '' || 
      activity.title.toLowerCase().includes(filters.search.toLowerCase()) ||
      activity.description.toLowerCase().includes(filters.search.toLowerCase()) ||
      activity.assignedTo.toLowerCase().includes(filters.search.toLowerCase());
    
    return matchesQuickFilter && matchesStatus && matchesSearch;
  });

  const selectedOccurrences = selectedActivity 
    ? occurrences.filter(occ => occ.activityId === selectedActivity.id)
    : [];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-semibold text-gray-900">Governance & Compliance</h3>
        <div className="relative">
          <button
            onClick={() => handleOpenPanel('create')}
            className="flex items-center space-x-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
          >
            <Plus className="w-4 h-4" />
            <span>New Activity</span>
          </button>
        </div>
      </div>

      {/* Global Filters & Actions Bar */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between space-y-4 lg:space-y-0">
          {/* Quick Filters */}
          <div className="flex flex-wrap gap-2">
            {['All', 'Meetings', 'Filings', 'Reviews'].map((filter) => (
              <button
                key={filter}
                onClick={() => setQuickFilter(filter)}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                  quickFilter === filter
                    ? 'bg-blue-600 text-white'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                {filter}
              </button>
            ))}
          </div>

          {/* Additional Filters */}
          <div className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-4">
            {/* Status Filter */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Status</label>
              <select
                value={filters.status}
                onChange={(e) => setFilters(prev => ({ ...prev, status: e.target.value }))}
                className="px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option>All</option>
                <option>Upcoming</option>
                <option>Overdue</option>
                <option>Completed</option>
              </select>
            </div>

            {/* Date Range Filter */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Date Range</label>
              <select
                value={filters.dateRange}
                onChange={(e) => setFilters(prev => ({ ...prev, dateRange: e.target.value }))}
                className="px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option>Last 30 Days</option>
                <option>Next 90 Days</option>
                <option>Custom Range</option>
              </select>
            </div>

            {/* Search Bar */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Search</label>
              <div className="relative">
                <Search className="w-5 h-5 text-gray-400 absolute left-3 top-1/2 transform -translate-y-1/2" />
                <input
                  type="text"
                  placeholder="Filter by title, description, or user"
                  value={filters.search}
                  onChange={(e) => setFilters(prev => ({ ...prev, search: e.target.value }))}
                  className="pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 w-64"
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Master Activity Table */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Type</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Title / Description</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Due Date</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Status</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Assigned To</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Related Entity/Person</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Priority</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {filteredActivities.map((activity) => (
                <tr key={activity.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4">
                    <div className="flex items-center space-x-2">
                      {getActivityIcon(activity.type)}
                      <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                        activity.type === 'Meeting' ? 'bg-blue-100 text-blue-800' :
                        activity.type === 'Filing' ? 'bg-green-100 text-green-800' :
                        'bg-purple-100 text-purple-800'
                      }`}>
                        {activity.type}
                      </span>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <div
                      className="cursor-pointer"
                      onClick={() => handleViewDetail(activity)}
                    >
                      <p className="font-medium text-blue-600 hover:text-blue-800">{activity.title}</p>
                      <p className="text-sm text-gray-600">{activity.description}</p>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-sm text-gray-900">{activity.dueDate}</td>
                  <td className="px-6 py-4">
                    <div className="flex items-center space-x-2">
                      {getStatusIcon(activity.status)}
                      <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(activity.status)}`}>
                        {activity.status}
                      </span>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-sm text-gray-900">{activity.assignedTo}</td>
                  <td className="px-6 py-4 text-sm text-gray-900">{activity.relatedTo}</td>
                  <td className="px-6 py-4">
                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${getPriorityColor(activity.priority)}`}>
                      {activity.priority}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex space-x-2">
                      <button
                        onClick={() => handleOpenPanel('edit', activity)}
                        className="text-blue-600 hover:text-blue-800 transition-colors"
                        title="Edit"
                      >
                        <Edit className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => handleOpenPanel('log', activity)}
                        className="text-green-600 hover:text-green-800 transition-colors"
                        title="Log Occurrence"
                      >
                        <CheckCircle className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => handleViewDetail(activity)}
                        className="text-gray-600 hover:text-gray-800 transition-colors"
                        title="View History"
                      >
                        <Eye className="w-4 h-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Slide-in Panel */}
      {showSlidePanel && (
        <div className="fixed inset-0 bg-black bg-opacity-50 z-50">
          <div className="absolute right-0 top-0 h-full w-full max-w-3xl bg-white shadow-xl">
            <div className="flex flex-col h-full">
              {/* Header */}
              <div className="flex items-center justify-between p-6 border-b border-gray-200">
                <h3 className="text-lg font-semibold text-gray-900">
                  {panelType === 'create' ? 'Create New Activity' :
                   panelType === 'edit' ? 'Edit Activity' :
                   'Log Occurrence'}
                </h3>
                <button
                  onClick={() => setShowSlidePanel(false)}
                  className="p-2 text-gray-400 hover:text-gray-600"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Content */}
              <div className="flex-1 overflow-auto p-6">
                {/* Log Occurrence Panel */}
                {panelType === 'log' && (
                  <div className="space-y-6">
                    <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                      <h4 className="font-medium text-blue-800 mb-2">Log Occurrence</h4>
                      <p className="text-sm text-blue-700">
                        Record the outcome for: {selectedActivity?.title}
                      </p>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Actual Date</label>
                        <input
                          type="date"
                          value={logData.actualDate}
                          onChange={(e) => handleLogChange('actualDate', e.target.value)}
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Status</label>
                        <select
                          value={logData.status}
                          onChange={(e) => handleLogChange('status', e.target.value)}
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                        >
                          <option value="">Select status</option>
                          <option value="Completed">Completed</option>
                          <option value="Cancelled">Cancelled</option>
                          <option value="No Quorum">No Quorum</option>
                          <option value="Postponed">Postponed</option>
                        </select>
                      </div>
                    </div>

                    {/* Type-specific fields */}
                    {selectedActivity?.type === 'Filing' && (
                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">Date Filed</label>
                          <input
                            type="date"
                            value={logData.dateFiled}
                            onChange={(e) => handleLogChange('dateFiled', e.target.value)}
                            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                          />
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">Filing Reference Number</label>
                          <input
                            type="text"
                            value={logData.filingReference}
                            onChange={(e) => handleLogChange('filingReference', e.target.value)}
                            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                            placeholder="e.g., AR2024-001"
                          />
                        </div>
                      </div>
                    )}

                    {selectedActivity?.type === 'Review' && (
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Findings</label>
                        <select
                          value={logData.findings}
                          onChange={(e) => handleLogChange('findings', e.target.value)}
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                        >
                          <option value="">Select findings</option>
                          <option value="No issues found">No issues found</option>
                          <option value="Minor issues identified">Minor issues identified</option>
                          <option value="Action items created">Action items created</option>
                          <option value="Major concerns raised">Major concerns raised</option>
                        </select>
                      </div>
                    )}

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Outcome Notes</label>
                      <textarea
                        value={logData.outcomeNotes}
                        onChange={(e) => handleLogChange('outcomeNotes', e.target.value)}
                        rows={4}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                        placeholder="Describe what happened, decisions made, action items..."
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Next Occurrence Date</label>
                      <input
                        type="date"
                        value={logData.nextOccurrenceDate}
                        onChange={(e) => handleLogChange('nextOccurrenceDate', e.target.value)}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                      />
                      <p className="text-xs text-gray-500 mt-1">
                        Leave blank to use automatic recurrence schedule
                      </p>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Upload Supporting Documents</label>
                      <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center">
                        <Upload className="w-8 h-8 text-gray-400 mx-auto mb-2" />
                        <p className="text-gray-600">
                          {selectedActivity?.type === 'Meeting' ? 'Upload minutes, resolutions, presentations' :
                           selectedActivity?.type === 'Filing' ? 'Upload proof of filing, receipts, certificates' :
                           'Upload review reports, findings, recommendations'}
                        </p>
                        <p className="text-sm text-gray-500 mt-1">PDF, DOC, DOCX up to 10MB</p>
                      </div>
                    </div>
                  </div>
                )}

                {/* Create/Edit Activity Form */}
                {(panelType === 'create' || panelType === 'edit') && (
                  <div className="space-y-6">
                    {/* Section 1: Common Fields */}
                    <div>
                      <h4 className="text-md font-semibold text-gray-900 mb-4">Section 1: Common Fields</h4>
                      <div className="space-y-4">
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">Activity Type</label>
                          <div className="flex space-x-4">
                            {['Meeting', 'Filing', 'Review'].map((type) => (
                              <label key={type} className="flex items-center">
                                <input
                                  type="radio"
                                  name="activityType"
                                  value={type}
                                  checked={formData.activityType === type}
                                  onChange={(e) => handleFormChange('activityType', e.target.value)}
                                  className="w-4 h-4 text-blue-600 border-gray-300 focus:ring-blue-500"
                                />
                                <span className="ml-2 text-sm text-gray-700">{type}</span>
                              </label>
                            ))}
                          </div>
                        </div>

                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">Title</label>
                          <input
                            type="text"
                            value={formData.title}
                            onChange={(e) => handleFormChange('title', e.target.value)}
                            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                            placeholder="e.g., Q4 Board Meeting, Annual Return 2024"
                          />
                        </div>

                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">Description</label>
                          <textarea
                            value={formData.description}
                            onChange={(e) => handleFormChange('description', e.target.value)}
                            rows={3}
                            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                            placeholder="Brief description of the activity..."
                          />
                        </div>

                        <div className="grid grid-cols-2 gap-4">
                          <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">Assigned To</label>
                            <select
                              value={formData.assignedTo}
                              onChange={(e) => handleFormChange('assignedTo', e.target.value)}
                              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                            >
                              <option value="">Select assignee</option>
                              <option value="John Smith">John Smith</option>
                              <option value="Sarah Chen">Sarah Chen</option>
                              <option value="Mike Johnson">Mike Johnson</option>
                              <option value="Lisa Wong">Lisa Wong</option>
                            </select>
                          </div>
                          <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">Priority</label>
                            <select
                              value={formData.priority}
                              onChange={(e) => handleFormChange('priority', e.target.value)}
                              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                            >
                              <option value="Low">Low</option>
                              <option value="Medium">Medium</option>
                              <option value="High">High</option>
                            </select>
                          </div>
                        </div>

                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">Related To</label>
                          <select
                            value={formData.relatedTo}
                            onChange={(e) => handleFormChange('relatedTo', e.target.value)}
                            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                          >
                            <option value="">Select related entity/person</option>
                            <option value="TechCorp Holdings Ltd">TechCorp Holdings Ltd</option>
                            <option value="Board of Directors">Board of Directors</option>
                            <option value="John Anderson (BO)">John Anderson (BO)</option>
                            <option value="Sarah Chen (Director)">Sarah Chen (Director)</option>
                            <option value="Shareholders">Shareholders</option>
                          </select>
                        </div>
                      </div>
                    </div>

                    {/* Section 2: Type-Specific Fields */}
                    {formData.activityType && (
                      <div>
                        <h4 className="text-md font-semibold text-gray-900 mb-4">
                          Section 2: {formData.activityType}-Specific Fields
                        </h4>
                        <div className="space-y-4">
                          {formData.activityType === 'Meeting' && (
                            <>
                              <div>
                                <label className="block text-sm font-medium text-gray-700 mb-2">Meeting Type</label>
                                <select
                                  value={formData.meetingType}
                                  onChange={(e) => handleFormChange('meetingType', e.target.value)}
                                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                                >
                                  <option value="">Select meeting type</option>
                                  <option value="Board">Board</option>
                                  <option value="AGM">AGM</option>
                                  <option value="EGM">EGM</option>
                                  <option value="Committee">Committee</option>
                                </select>
                              </div>

                              <div className="grid grid-cols-2 gap-4">
                                <div>
                                  <label className="block text-sm font-medium text-gray-700 mb-2">Period From</label>
                                  <input
                                    type="date"
                                    value={formData.periodFrom}
                                    onChange={(e) => handleFormChange('periodFrom', e.target.value)}
                                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                                  />
                                </div>
                                <div>
                                  <label className="block text-sm font-medium text-gray-700 mb-2">Period To</label>
                                  <input
                                    type="date"
                                    value={formData.periodTo}
                                    onChange={(e) => handleFormChange('periodTo', e.target.value)}
                                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                                  />
                                </div>
                              </div>

                              <div>
                                <label className="block text-sm font-medium text-gray-700 mb-2">Date & Time</label>
                                <input
                                  type="datetime-local"
                                  value={formData.dateTime}
                                  onChange={(e) => handleFormChange('dateTime', e.target.value)}
                                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                                />
                              </div>

                              <div>
                                <label className="block text-sm font-medium text-gray-700 mb-2">Location</label>
                                <div className="flex space-x-4">
                                  <label className="flex items-center">
                                    <input
                                      type="radio"
                                      name="locationType"
                                      value="Physical"
                                      checked={formData.location !== 'Virtual'}
                                      onChange={() => handleFormChange('location', 'Physical')}
                                      className="w-4 h-4 text-blue-600 border-gray-300 focus:ring-blue-500"
                                    />
                                    <span className="ml-2 text-sm text-gray-700">Physical</span>
                                  </label>
                                  <label className="flex items-center">
                                    <input
                                      type="radio"
                                      name="locationType"
                                      value="Virtual"
                                      checked={formData.location === 'Virtual'}
                                      onChange={() => handleFormChange('location', 'Virtual')}
                                      className="w-4 h-4 text-blue-600 border-gray-300 focus:ring-blue-500"
                                    />
                                    <span className="ml-2 text-sm text-gray-700">Virtual</span>
                                  </label>
                                </div>
                                {formData.location !== 'Virtual' && (
                                  <input
                                    type="text"
                                    value={formData.location}
                                    onChange={(e) => handleFormChange('location', e.target.value)}
                                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 mt-2"
                                    placeholder="Enter meeting location"
                                  />
                                )}
                              </div>

                              <div>
                                <label className="block text-sm font-medium text-gray-700 mb-2">Agenda Items</label>
                                <textarea
                                  value={formData.agendaItems}
                                  onChange={(e) => handleFormChange('agendaItems', e.target.value)}
                                  rows={4}
                                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                                  placeholder="List agenda items or paste agenda template..."
                                />
                              </div>
                            </>
                          )}

                          {formData.activityType === 'Filing' && (
                            <>
                              <div>
                                <label className="block text-sm font-medium text-gray-700 mb-2">Filing Type</label>
                                <select
                                  value={formData.filingType}
                                  onChange={(e) => handleFormChange('filingType', e.target.value)}
                                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                                >
                                  <option value="">Select filing type</option>
                                  <option value="Annual Return">Annual Return</option>
                                  <option value="Tax Return">Tax Return</option>
                                  <option value="Change of Address">Change of Address</option>
                                  <option value="Change of Directors">Change of Directors</option>
                                  <option value="Financial Statements">Financial Statements</option>
                                </select>
                              </div>

                              <div>
                                <label className="block text-sm font-medium text-gray-700 mb-2">Authority</label>
                                <select
                                  value={formData.authority}
                                  onChange={(e) => handleFormChange('authority', e.target.value)}
                                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                                >
                                  <option value="">Select authority</option>
                                  <option value="ACRA Singapore">ACRA Singapore</option>
                                  <option value="Companies House UK">Companies House UK</option>
                                  <option value="IRS USA">IRS USA</option>
                                  <option value="BVI Registry">BVI Registry</option>
                                  <option value="Cayman Registry">Cayman Registry</option>
                                </select>
                              </div>

                              <div className="grid grid-cols-2 gap-4">
                                <div>
                                  <label className="block text-sm font-medium text-gray-700 mb-2">Period From</label>
                                  <input
                                    type="date"
                                    value={formData.periodFrom}
                                    onChange={(e) => handleFormChange('periodFrom', e.target.value)}
                                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                                  />
                                </div>
                                <div>
                                  <label className="block text-sm font-medium text-gray-700 mb-2">Period To</label>
                                  <input
                                    type="date"
                                    value={formData.periodTo}
                                    onChange={(e) => handleFormChange('periodTo', e.target.value)}
                                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                                  />
                                </div>
                              </div>

                              <div>
                                <label className="block text-sm font-medium text-gray-700 mb-2">Due Date</label>
                                <input
                                  type="date"
                                  value={formData.dueDate}
                                  onChange={(e) => handleFormChange('dueDate', e.target.value)}
                                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                                />
                              </div>
                            </>
                          )}

                          {formData.activityType === 'Review' && (
                            <>
                              <div>
                                <label className="block text-sm font-medium text-gray-700 mb-2">Review Type</label>
                                <select
                                  value={formData.reviewType}
                                  onChange={(e) => handleFormChange('reviewType', e.target.value)}
                                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                                >
                                  <option value="">Select review type</option>
                                  <option value="KYC/AML">KYC/AML</option>
                                  <option value="Risk">Risk</option>
                                  <option value="Policy">Policy</option>
                                  <option value="Contract">Contract</option>
                                  <option value="Compliance">Compliance</option>
                                </select>
                              </div>

                              <div>
                                <label className="block text-sm font-medium text-gray-700 mb-2">Review Period</label>
                                <input
                                  type="text"
                                  value={formData.reviewPeriod}
                                  onChange={(e) => handleFormChange('reviewPeriod', e.target.value)}
                                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                                  placeholder="e.g., Q4 2024, Annual 2024"
                                />
                              </div>

                              <div className="grid grid-cols-2 gap-4">
                                <div>
                                  <label className="block text-sm font-medium text-gray-700 mb-2">Period From</label>
                                  <input
                                    type="date"
                                    value={formData.periodFrom}
                                    onChange={(e) => handleFormChange('periodFrom', e.target.value)}
                                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                                  />
                                </div>
                                <div>
                                  <label className="block text-sm font-medium text-gray-700 mb-2">Period To</label>
                                  <input
                                    type="date"
                                    value={formData.periodTo}
                                    onChange={(e) => handleFormChange('periodTo', e.target.value)}
                                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                                  />
                                </div>
                              </div>

                              <div>
                                <label className="block text-sm font-medium text-gray-700 mb-2">Due Date</label>
                                <input
                                  type="date"
                                  value={formData.dueDate}
                                  onChange={(e) => handleFormChange('dueDate', e.target.value)}
                                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                                />
                              </div>
                            </>
                          )}
                        </div>
                      </div>
                    )}

                    {/* Section 3: Recurrence */}
                    <div>
                      <h4 className="text-md font-semibold text-gray-900 mb-4">Section 3: Recurrence</h4>
                      <div className="space-y-4">
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">Recurrence Pattern</label>
                          <select
                            value={formData.recurrencePattern}
                            onChange={(e) => handleFormChange('recurrencePattern', e.target.value)}
                            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                          >
                            <option value="None">None</option>
                            <option value="Daily">Daily</option>
                            <option value="Weekly">Weekly</option>
                            <option value="Monthly">Monthly</option>
                            <option value="Quarterly">Quarterly</option>
                            <option value="Annually">Annually</option>
                          </select>
                        </div>

                        {formData.recurrencePattern !== 'None' && (
                          <div className="grid grid-cols-2 gap-4">
                            <div>
                              <label className="block text-sm font-medium text-gray-700 mb-2">End Date</label>
                              <input
                                type="date"
                                value={formData.endDate}
                                onChange={(e) => handleFormChange('endDate', e.target.value)}
                                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                              />
                            </div>
                            <div>
                              <label className="block text-sm font-medium text-gray-700 mb-2">Number of Occurrences</label>
                              <input
                                type="number"
                                value={formData.occurrences}
                                onChange={(e) => handleFormChange('occurrences', e.target.value)}
                                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                                placeholder="Leave blank for indefinite"
                              />
                            </div>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                )}
              </div>

              {/* Footer */}
              <div className="border-t border-gray-200 p-6">
                <div className="flex justify-end space-x-3">
                  <button
                    onClick={() => setShowSlidePanel(false)}
                    className="px-4 py-2 text-gray-600 border border-gray-300 rounded-lg hover:bg-gray-50"
                  >
                    Cancel
                  </button>
                  <button
                    onClick={handleSave}
                    className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
                  >
                    {panelType === 'create' ? 'Create Activity' :
                     panelType === 'edit' ? 'Save Changes' :
                     'Log Occurrence'}
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Detail View Modal */}
      {showDetailView && selectedActivity && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg shadow-xl max-w-6xl w-full mx-4 max-h-[90vh] overflow-hidden">
            <div className="flex items-center justify-between p-6 border-b border-gray-200">
              <h3 className="text-lg font-semibold text-gray-900">
                {selectedActivity.title} - Activity Details
              </h3>
              <div className="flex items-center space-x-3">
                <button
                  onClick={() => handleOpenPanel('log', selectedActivity)}
                  className="flex items-center space-x-2 px-3 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 text-sm"
                >
                  <CheckCircle className="w-4 h-4" />
                  <span>Log Occurrence</span>
                </button>
                <button
                  onClick={() => setShowDetailView(false)}
                  className="p-2 text-gray-400 hover:text-gray-600"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>

            {/* Tabs */}
            <div className="border-b border-gray-200">
              <nav className="flex space-x-8 px-6">
                <button
                  onClick={() => setDetailActiveTab('summary')}
                  className={`py-4 px-1 border-b-2 font-medium text-sm ${
                    detailActiveTab === 'summary'
                      ? 'border-blue-500 text-blue-600'
                      : 'border-transparent text-gray-500 hover:text-gray-700'
                  }`}
                >
                  Summary
                </button>
                <button
                  onClick={() => setDetailActiveTab('occurrences')}
                  className={`py-4 px-1 border-b-2 font-medium text-sm ${
                    detailActiveTab === 'occurrences'
                      ? 'border-blue-500 text-blue-600'
                      : 'border-transparent text-gray-500 hover:text-gray-700'
                  }`}
                >
                  Occurrences ({selectedOccurrences.length})
                </button>
                <button
                  onClick={() => setDetailActiveTab('documents')}
                  className={`py-4 px-1 border-b-2 font-medium text-sm ${
                    detailActiveTab === 'documents'
                      ? 'border-blue-500 text-blue-600'
                      : 'border-transparent text-gray-500 hover:text-gray-700'
                  }`}
                >
                  Documents
                </button>
              </nav>
            </div>

            {/* Tab Content */}
            <div className="p-6 max-h-96 overflow-auto">
              {detailActiveTab === 'summary' ? (
                <div className="space-y-6">
                  <div className="grid grid-cols-2 gap-6">
                    <div>
                      <h4 className="font-medium text-gray-900 mb-3">Basic Information</h4>
                      <div className="space-y-2 text-sm">
                        <div><span className="font-medium">Type:</span> {selectedActivity.type}</div>
                        <div><span className="font-medium">Title:</span> {selectedActivity.title}</div>
                        <div><span className="font-medium">Description:</span> {selectedActivity.description}</div>
                        <div><span className="font-medium">Due Date:</span> {selectedActivity.dueDate}</div>
                        <div><span className="font-medium">Status:</span> {selectedActivity.status}</div>
                        <div><span className="font-medium">Priority:</span> {selectedActivity.priority}</div>
                      </div>
                    </div>
                    <div>
                      <h4 className="font-medium text-gray-900 mb-3">Assignment & Relations</h4>
                      <div className="space-y-2 text-sm">
                        <div><span className="font-medium">Assigned To:</span> {selectedActivity.assignedTo}</div>
                        <div><span className="font-medium">Related To:</span> {selectedActivity.relatedTo}</div>
                        {selectedActivity.meetingType && (
                          <div><span className="font-medium">Meeting Type:</span> {selectedActivity.meetingType}</div>
                        )}
                        {selectedActivity.filingType && (
                          <div><span className="font-medium">Filing Type:</span> {selectedActivity.filingType}</div>
                        )}
                        {selectedActivity.reviewType && (
                          <div><span className="font-medium">Review Type:</span> {selectedActivity.reviewType}</div>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              ) : detailActiveTab === 'occurrences' ? (
                <div className="space-y-4">
                  {selectedOccurrences.map((occurrence) => (
                    <div key={occurrence.id} className="border border-gray-200 rounded-lg p-4">
                      <div className="flex items-start justify-between mb-2">
                        <div>
                          <div className="flex items-center space-x-2 mb-1">
                            {getStatusIcon(occurrence.status)}
                            <span className="font-medium text-gray-900">
                              {occurrence.actualDate || occurrence.scheduledDate}
                            </span>
                            <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(occurrence.status)}`}>
                              {occurrence.status}
                            </span>
                          </div>
                          {occurrence.actualDate && occurrence.actualDate !== occurrence.scheduledDate && (
                            <p className="text-sm text-gray-600">
                              Originally scheduled: {occurrence.scheduledDate}
                            </p>
                          )}
                        </div>
                        <button
                          onClick={() => handleOpenPanel('log', selectedActivity)}
                          className="text-blue-600 hover:text-blue-800 text-sm"
                        >
                          Edit
                        </button>
                      </div>
                      {occurrence.outcomeNotes && (
                        <p className="text-sm text-gray-700 mb-3">{occurrence.outcomeNotes}</p>
                      )}
                      {occurrence.documents.length > 0 && (
                        <div>
                          <p className="text-xs font-medium text-gray-500 mb-2">Supporting Documents:</p>
                          <div className="flex flex-wrap gap-2">
                            {occurrence.documents.map((doc, index) => (
                              <div key={index} className="flex items-center space-x-1 text-xs bg-gray-100 px-2 py-1 rounded">
                                <FileText className="w-3 h-3" />
                                <span>{doc}</span>
                              </div>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>
                  ))}
                  {selectedOccurrences.length === 0 && (
                    <div className="text-center py-8 text-gray-500">
                      <Calendar className="w-12 h-12 mx-auto mb-4 text-gray-300" />
                      <p>No occurrences recorded yet</p>
                      <button
                        onClick={() => handleOpenPanel('log', selectedActivity)}
                        className="mt-2 text-blue-600 hover:text-blue-800"
                      >
                        Log first occurrence
                      </button>
                    </div>
                  )}
                </div>
              ) : (
                <div className="text-center py-8 text-gray-500">
                  <FileText className="w-12 h-12 mx-auto mb-4 text-gray-300" />
                  <p>No documents uploaded yet</p>
                  <p className="text-sm">Documents will appear here when occurrences are logged</p>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default EntityDetailPageGovernance;