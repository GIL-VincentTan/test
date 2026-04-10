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
  User,
  Shield,
  AlertTriangle,
  Download,
  MessageSquare
} from 'lucide-react';

interface EntityDetailPageOwnersControllersProps {
  entityId: string | number;
}

const EntityDetailPageOwnersControllers: React.FC<EntityDetailPageOwnersControllersProps> = ({ entityId }) => {
  const [filters, setFilters] = useState({
    type: 'All',
    status: 'All',
    verification: 'All',
    search: ''
  });
  const [showSlidePanel, setShowSlidePanel] = useState(false);
  const [panelType, setPanelType] = useState<'add' | 'edit' | 'confirm' | 'action' | null>(null);
  const [slideStep, setSlideStep] = useState(1);
  const [selectedRecord, setSelectedRecord] = useState<any>(null);
  const [showDetailView, setShowDetailView] = useState(false);
  const [detailActiveTab, setDetailActiveTab] = useState('summary');
  const [formData, setFormData] = useState({
    registerJurisdiction: '',
    type: '',
    fullName: '',
    registrableType: '',
    dateOfBirth: '',
    nationality: '',
    countryOfResidence: '',
    idNumber: '',
    issuingCountry: '',
    natureOfControl: '',
    percentageInterest: '',
    position: '',
    dateAppointed: '',
    dateCommenced: '',
    dateCeased: '',
    status: 'Active'
  });
  const [actionData, setActionData] = useState({
    actionType: '',
    actionDate: '',
    notes: '',
    sendReminder: false
  });
  const [uploadedFiles, setUploadedFiles] = useState<string[]>([]);

  // Mock data for owners and controllers
  const ownersControllers = [
    {
      id: 1,
      name: 'John Anderson',
      type: 'BO',
      natureOfControl: '>25% Shareholder',
      countryOfResidence: 'Singapore',
      dateCommenced: '15/03/2020',
      dateCeased: '',
      verificationStatus: 'Verified',
      lastConfirmed: '15/03/2024',
      status: 'Active'
    },
    {
      id: 2,
      name: 'Sarah Chen',
      type: 'Controller',
      natureOfControl: 'Managing Director',
      countryOfResidence: 'Singapore',
      dateCommenced: '15/03/2020',
      dateCeased: '',
      verificationStatus: 'Pending',
      lastConfirmed: '15/03/2023',
      status: 'Active'
    },
    {
      id: 3,
      name: 'Michael Wong',
      type: 'BO',
      natureOfControl: 'Control via Trust',
      countryOfResidence: 'Malaysia',
      dateCommenced: '01/06/2021',
      dateCeased: '',
      verificationStatus: 'Expired',
      lastConfirmed: '01/06/2022',
      status: 'Active'
    },
    {
      id: 4,
      name: 'Lisa Thompson',
      type: 'Controller',
      natureOfControl: 'Senior Managing Official',
      countryOfResidence: 'United Kingdom',
      dateCommenced: '10/01/2019',
      dateCeased: '30/09/2023',
      verificationStatus: 'Verified',
      lastConfirmed: '30/09/2023',
      status: 'Former'
    }
  ];

  // Mock data for action history
  const actionHistory = [
    {
      id: 1,
      actionType: 'Confirm Particulars',
      actionDate: '15/03/2024',
      performedBy: 'John Smith',
      notes: 'Annual confirmation completed',
      documents: ['Signed Confirmation Form.pdf', 'Updated Passport Copy.pdf']
    },
    {
      id: 2,
      actionType: 'Update Details',
      actionDate: '22/11/2023',
      performedBy: 'Sarah Chen',
      notes: 'Updated country of residence',
      documents: ['Proof of Address.pdf']
    },
    {
      id: 3,
      actionType: 'Record Exemption',
      actionDate: '15/03/2023',
      performedBy: 'Mike Johnson',
      notes: 'Temporary exemption granted',
      documents: ['Exemption Letter.pdf']
    }
  ];

  const handleOpenPanel = (type: 'add' | 'edit' | 'confirm' | 'action', record?: any) => {
    setPanelType(type);
    setSelectedRecord(record || null);
    setShowSlidePanel(true);
    setSlideStep(1);
    setUploadedFiles([]);
    
    if (type === 'edit' && record) {
      setFormData({
        registerJurisdiction: '',
        type: record.type === 'BO' ? 'Beneficial Ownership' : 'Controlling Person',
        fullName: record.name,
        registrableType: '',
        dateOfBirth: '',
        nationality: '',
        countryOfResidence: record.countryOfResidence,
        idNumber: '',
        issuingCountry: '',
        natureOfControl: record.natureOfControl,
        percentageInterest: '',
        position: record.type === 'Controller' ? record.natureOfControl : '',
        dateAppointed: record.dateCommenced,
        dateCommenced: record.dateCommenced,
        dateCeased: record.dateCeased,
        status: record.status
      });
    } else if (type === 'confirm' && record) {
      setActionData({
        actionType: 'Confirm Particulars',
        actionDate: new Date().toISOString().split('T')[0],
        notes: '',
        sendReminder: false
      });
    } else {
      setFormData({
        registerJurisdiction: '',
        type: '',
        fullName: '',
        registrableType: '',
        dateOfBirth: '',
        nationality: '',
        countryOfResidence: '',
        idNumber: '',
        issuingCountry: '',
        natureOfControl: '',
        percentageInterest: '',
        position: '',
        dateAppointed: '',
        dateCommenced: new Date().toISOString().split('T')[0],
        dateCeased: '',
        status: 'Active'
      });
      setActionData({
        actionType: '',
        actionDate: new Date().toISOString().split('T')[0],
        notes: '',
        sendReminder: false
      });
    }
  };

  const handleViewHistory = (record: any) => {
    setSelectedRecord(record);
    setShowDetailView(true);
    setDetailActiveTab('summary');
  };

  const getRegistrableTypeOptions = (jurisdiction: string) => {
    switch (jurisdiction) {
      case 'British Virgin Islands':
        return [
          'Controlling Person',
          'Exempt Person',
          'Licensee or Foreign Regulated',
          'Sovereign State or Subsidiary',
          'Listed on Recognised Exchange'
        ];
      case 'Cayman Islands':
        return [
          'Individual Beneficial Owner',
          'Reportable Legal Entity',
          'Deemed Beneficial Owner (section 224(2))',
          'Trustee',
          'Senior Managing Officer'
        ];
      case 'Hong Kong':
        return [
          'Registrable Person (Natural Person)',
          'Registrable Person (Specific Entity)',
          'Registrable Legal Entity'
        ];
      default:
        return [];
    }
  };

  const handleFormChange = (field: string, value: string) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
    
    // Reset registrable type when jurisdiction changes
    if (field === 'registerJurisdiction') {
      setFormData(prev => ({
        ...prev,
        registerJurisdiction: value,
        registrableType: ''
      }));
    }
  };

  const handleActionChange = (field: string, value: string | boolean) => {
    setActionData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handleFileUpload = (fileName: string) => {
    setUploadedFiles(prev => [...prev, fileName]);
  };

  const handleSave = () => {
    // Handle save logic here
    console.log('Saving:', panelType, formData, actionData, uploadedFiles);
    setShowSlidePanel(false);
  };

  const getVerificationIcon = (status: string) => {
    switch (status) {
      case 'Verified':
        return <CheckCircle className="w-4 h-4 text-green-600" />;
      case 'Pending':
        return <Clock className="w-4 h-4 text-yellow-600" />;
      case 'Expired':
        return <XCircle className="w-4 h-4 text-red-600" />;
      default:
        return <Clock className="w-4 h-4 text-gray-400" />;
    }
  };

  const getTypeColor = (type: string) => {
    return type === 'BO' 
      ? 'bg-blue-100 text-blue-800' 
      : 'bg-purple-100 text-purple-800';
  };

  const getStatusColor = (status: string) => {
    return status === 'Active' 
      ? 'bg-green-100 text-green-800' 
      : 'bg-gray-100 text-gray-800';
  };

  const filteredRecords = ownersControllers.filter(record => {
    const matchesType = filters.type === 'All' || 
      (filters.type === 'BO Only' && record.type === 'BO') ||
      (filters.type === 'Controlling Person Only' && record.type === 'Controller');
    
    const matchesStatus = filters.status === 'All' || record.status === filters.status;
    
    const matchesVerification = filters.verification === 'All' || record.verificationStatus === filters.verification;
    
    const matchesSearch = filters.search === '' || 
      record.name.toLowerCase().includes(filters.search.toLowerCase()) ||
      record.countryOfResidence.toLowerCase().includes(filters.search.toLowerCase()) ||
      record.natureOfControl.toLowerCase().includes(filters.search.toLowerCase());
    
    return matchesType && matchesStatus && matchesVerification && matchesSearch;
  });

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-semibold text-gray-900">Owners & Controllers</h3>
        <button
          onClick={() => handleOpenPanel('add')}
          className="flex items-center space-x-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
        >
          <Plus className="w-4 h-4" />
          <span>Add Ownership/Controller</span>
        </button>
      </div>

      {/* Global Filters & Actions Bar */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between space-y-4 lg:space-y-0">
          <div className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-4 flex-1">
            {/* Type Filter */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Type</label>
              <select
                value={filters.type}
                onChange={(e) => setFilters(prev => ({ ...prev, type: e.target.value }))}
                className="px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option>All</option>
                <option>BO Only</option>
                <option>Controlling Person Only</option>
              </select>
            </div>

            {/* Status Filter */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Status</label>
              <select
                value={filters.status}
                onChange={(e) => setFilters(prev => ({ ...prev, status: e.target.value }))}
                className="px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option>All</option>
                <option>Active</option>
                <option>Former</option>
              </select>
            </div>

            {/* Verification Filter */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Verification</label>
              <select
                value={filters.verification}
                onChange={(e) => setFilters(prev => ({ ...prev, verification: e.target.value }))}
                className="px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option>All</option>
                <option>Verified</option>
                <option>Pending</option>
                <option>Expired</option>
              </select>
            </div>

            {/* Search Bar */}
            <div className="flex-1 max-w-md">
              <label className="block text-sm font-medium text-gray-700 mb-1">Search</label>
              <div className="relative">
                <Search className="w-5 h-5 text-gray-400 absolute left-3 top-1/2 transform -translate-y-1/2" />
                <input
                  type="text"
                  placeholder="Filter by name, country, or role"
                  value={filters.search}
                  onChange={(e) => setFilters(prev => ({ ...prev, search: e.target.value }))}
                  className="pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 w-full"
                />
              </div>
            </div>
          </div>

          <div className="flex space-x-2">
            <button className="px-4 py-2 text-gray-600 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors">
              Reset
            </button>
            <button className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors">
              Export
            </button>
          </div>
        </div>
      </div>

      {/* Main Table */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Name</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Type</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Nature of Control / Role</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Country of Residence</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Date Commenced</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Date Ceased</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Verification Status</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Last Confirmed</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {filteredRecords.map((record) => (
                <tr key={record.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4 text-sm font-medium text-gray-900">{record.name}</td>
                  <td className="px-6 py-4">
                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${getTypeColor(record.type)}`}>
                      {record.type}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-sm text-gray-900">{record.natureOfControl}</td>
                  <td className="px-6 py-4 text-sm text-gray-900">{record.countryOfResidence}</td>
                  <td className="px-6 py-4 text-sm text-gray-900">{record.dateCommenced}</td>
                  <td className="px-6 py-4 text-sm text-gray-900">{record.dateCeased || '-'}</td>
                  <td className="px-6 py-4">
                    <div className="flex items-center space-x-2">
                      {getVerificationIcon(record.verificationStatus)}
                      <span className="text-sm text-gray-900">{record.verificationStatus}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-sm text-gray-900">{record.lastConfirmed}</td>
                  <td className="px-6 py-4">
                    <div className="flex space-x-2">
                      <button
                        onClick={() => handleOpenPanel('edit', record)}
                        className="text-blue-600 hover:text-blue-800 transition-colors"
                        title="Edit"
                      >
                        <Edit className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => handleOpenPanel('confirm', record)}
                        className="text-green-600 hover:text-green-800 transition-colors"
                        title="Confirm"
                      >
                        <CheckCircle className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => handleViewHistory(record)}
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
          <div className="absolute right-0 top-0 h-full w-full max-w-2xl bg-white shadow-xl">
            <div className="flex flex-col h-full">
              {/* Header */}
              <div className="flex items-center justify-between p-6 border-b border-gray-200">
                <h3 className="text-lg font-semibold text-gray-900">
                  {panelType === 'add' ? 'Add Ownership/Controller' :
                   panelType === 'edit' ? 'Edit Ownership/Controller' :
                   panelType === 'confirm' ? 'Quick Confirm' :
                   'New Action'}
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
                {/* Quick Confirm Panel */}
                {panelType === 'confirm' && (
                  <div className="space-y-4">
                    <div className="bg-green-50 border border-green-200 rounded-lg p-4">
                      <h4 className="font-medium text-green-800 mb-2">Quick Confirmation</h4>
                      <p className="text-sm text-green-700">
                        Confirm the particulars for {selectedRecord?.name}
                      </p>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Action Type</label>
                      <input
                        type="text"
                        value="Confirm Particulars"
                        disabled
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg bg-gray-50"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Action Date</label>
                      <input
                        type="date"
                        value={actionData.actionDate}
                        onChange={(e) => handleActionChange('actionDate', e.target.value)}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Upload Signed Confirmation Form</label>
                      <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center">
                        <Upload className="w-8 h-8 text-gray-400 mx-auto mb-2" />
                        <p className="text-gray-600">Drag and drop files here, or click to browse</p>
                        <p className="text-sm text-gray-500 mt-1">PDF, DOC, DOCX up to 10MB</p>
                      </div>
                    </div>

                    <div className="flex items-center space-x-2">
                      <input
                        type="checkbox"
                        id="send-reminder"
                        checked={actionData.sendReminder}
                        onChange={(e) => handleActionChange('sendReminder', e.target.checked)}
                        className="w-4 h-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
                      />
                      <label htmlFor="send-reminder" className="text-sm text-gray-700">
                        Send automatic reminder for next confirmation in 1 year
                      </label>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Notes (Optional)</label>
                      <textarea
                        value={actionData.notes}
                        onChange={(e) => handleActionChange('notes', e.target.value)}
                        rows={3}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                        placeholder="Additional notes about this confirmation..."
                      />
                    </div>
                  </div>
                )}

                {/* New Action Panel */}
                {panelType === 'action' && (
                  <div className="space-y-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Action Type</label>
                      <select
                        value={actionData.actionType}
                        onChange={(e) => handleActionChange('actionType', e.target.value)}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                      >
                        <option value="">Select action type</option>
                        <option value="Confirm Particulars">Confirm Particulars</option>
                        <option value="Record Exemption">Record Exemption</option>
                        <option value="Update Details">Update Details</option>
                        <option value="Reverify">Reverify</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Action Date</label>
                      <input
                        type="date"
                        value={actionData.actionDate}
                        onChange={(e) => handleActionChange('actionDate', e.target.value)}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Notes</label>
                      <textarea
                        value={actionData.notes}
                        onChange={(e) => handleActionChange('notes', e.target.value)}
                        rows={4}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                        placeholder="Describe the action taken..."
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Upload Supporting Documents</label>
                      <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center">
                        <Upload className="w-8 h-8 text-gray-400 mx-auto mb-2" />
                        <p className="text-gray-600">Drag and drop files here, or click to browse</p>
                        <p className="text-sm text-gray-500 mt-1">PDF, DOC, DOCX up to 10MB</p>
                      </div>
                    </div>
                  </div>
                )}

                {/* Add/Edit Form */}
                {(panelType === 'add' || panelType === 'edit') && (
                  <div className="space-y-6">
                    {/* Section 1: Type & Basic Info */}
                    <div>
                      <h4 className="text-md font-semibold text-gray-900 mb-4">Type & Basic Information</h4>
                      <div className="space-y-4">
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">Register Jurisdiction</label>
                          <select
                            value={formData.registerJurisdiction}
                            onChange={(e) => handleFormChange('registerJurisdiction', e.target.value)}
                            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                          >
                            <option value="">Select jurisdiction</option>
                            <option value="British Virgin Islands">British Virgin Islands</option>
                            <option value="Cayman Islands">Cayman Islands</option>
                            <option value="Hong Kong">Hong Kong</option>
                          </select>
                        </div>

                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">Type</label>
                          <select
                            value={formData.type}
                            onChange={(e) => handleFormChange('type', e.target.value)}
                            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                          >
                            <option value="">Select type</option>
                            <option value="Beneficial Ownership">Beneficial Ownership</option>
                            <option value="Controlling Person">Controlling Person</option>
                          </select>
                        </div>

                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">Full Legal Name</label>
                          <input
                            type="text"
                            value={formData.fullName}
                            onChange={(e) => handleFormChange('fullName', e.target.value)}
                            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                          />
                        </div>

                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">Registrable Type</label>
                          <select
                            value={formData.registrableType}
                            onChange={(e) => handleFormChange('registrableType', e.target.value)}
                            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                            disabled={!formData.registerJurisdiction}
                          >
                            <option value="">Select registrable type</option>
                            {getRegistrableTypeOptions(formData.registerJurisdiction).map((option) => (
                              <option key={option} value={option}>{option}</option>
                            ))}
                          </select>
                          {!formData.registerJurisdiction && (
                            <p className="text-xs text-gray-500 mt-1">Please select a register jurisdiction first</p>
                          )}
                        </div>

                        <div className="grid grid-cols-2 gap-4">
                          <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">Date of Birth</label>
                            <input
                              type="date"
                              value={formData.dateOfBirth}
                              onChange={(e) => handleFormChange('dateOfBirth', e.target.value)}
                              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                            />
                          </div>
                          <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">Nationality</label>
                            <input
                              type="text"
                              value={formData.nationality}
                              onChange={(e) => handleFormChange('nationality', e.target.value)}
                              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                            />
                          </div>
                        </div>

                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">Country of Residence</label>
                          <input
                            type="text"
                            value={formData.countryOfResidence}
                            onChange={(e) => handleFormChange('countryOfResidence', e.target.value)}
                            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                          />
                        </div>

                        <div className="grid grid-cols-2 gap-4">
                          <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">ID Number</label>
                            <input
                              type="text"
                              value={formData.idNumber}
                              onChange={(e) => handleFormChange('idNumber', e.target.value)}
                              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                            />
                          </div>
                          <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">Issuing Country</label>
                            <input
                              type="text"
                              value={formData.issuingCountry}
                              onChange={(e) => handleFormChange('issuingCountry', e.target.value)}
                              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                            />
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Section 2: Role & Control Details */}
                    <div>
                      <h4 className="text-md font-semibold text-gray-900 mb-4">Role & Control Details</h4>
                      <div className="space-y-4">
                        {formData.type === 'Beneficial Ownership' ? (
                          <>
                            <div>
                              <label className="block text-sm font-medium text-gray-700 mb-2">Nature of Control</label>
                              <select
                                value={formData.natureOfControl}
                                onChange={(e) => handleFormChange('natureOfControl', e.target.value)}
                                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                              >
                                <option value="">Select nature of control</option>
                                <option value=">25% Shares">&gt;25% Shares</option>
                                <option value="Voting Rights">Voting Rights</option>
                                <option value="Control via Trust">Control via Trust</option>
                                <option value="Right to Appoint/Remove Directors">Right to Appoint/Remove Directors</option>
                              </select>
                            </div>
                            <div>
                              <label className="block text-sm font-medium text-gray-700 mb-2">Percentage of Interest (Optional)</label>
                              <input
                                type="number"
                                value={formData.percentageInterest}
                                onChange={(e) => handleFormChange('percentageInterest', e.target.value)}
                                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                                placeholder="e.g., 30"
                              />
                            </div>
                          </>
                        ) : formData.type === 'Controlling Person' ? (
                          <>
                            <div>
                              <label className="block text-sm font-medium text-gray-700 mb-2">Position/Role</label>
                              <select
                                value={formData.position}
                                onChange={(e) => handleFormChange('position', e.target.value)}
                                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                              >
                                <option value="">Select position</option>
                                <option value="Director">Director</option>
                                <option value="CEO">CEO</option>
                                <option value="Managing Director">Managing Director</option>
                                <option value="Trustee">Trustee</option>
                                <option value="Senior Managing Official">Senior Managing Official</option>
                              </select>
                            </div>
                            <div>
                              <label className="block text-sm font-medium text-gray-700 mb-2">Date Appointed</label>
                              <input
                                type="date"
                                value={formData.dateAppointed}
                                onChange={(e) => handleFormChange('dateAppointed', e.target.value)}
                                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                              />
                            </div>
                          </>
                        ) : null}
                      </div>
                    </div>

                    {/* Section 3: Dates & Status */}
                    <div>
                      <h4 className="text-md font-semibold text-gray-900 mb-4">Dates & Status</h4>
                      <div className="space-y-4">
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">Date Commenced</label>
                          <input
                            type="date"
                            value={formData.dateCommenced}
                            onChange={(e) => handleFormChange('dateCommenced', e.target.value)}
                            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                          />
                        </div>

                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">Date Ceased (Optional)</label>
                          <input
                            type="date"
                            value={formData.dateCeased}
                            onChange={(e) => handleFormChange('dateCeased', e.target.value)}
                            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                          />
                        </div>

                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">Status</label>
                          <select
                            value={formData.status}
                            onChange={(e) => handleFormChange('status', e.target.value)}
                            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                          >
                            <option value="Active">Active</option>
                            <option value="Former">Former</option>
                          </select>
                        </div>
                      </div>
                    </div>

                    {/* Section 4: Supporting Documents */}
                    <div>
                      <h4 className="text-md font-semibold text-gray-900 mb-4">Supporting Documents</h4>
                      <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center">
                        <Upload className="w-8 h-8 text-gray-400 mx-auto mb-2" />
                        <p className="text-gray-600">Upload initial documents</p>
                        <p className="text-sm text-gray-500 mt-1">Passport, Proof of Address, Share Certificate, etc.</p>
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
                    {panelType === 'confirm' ? 'Log Confirmation' : 'Save'}
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Detail View Modal */}
      {showDetailView && selectedRecord && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg shadow-xl max-w-4xl w-full mx-4 max-h-[90vh] overflow-hidden">
            <div className="flex items-center justify-between p-6 border-b border-gray-200">
              <h3 className="text-lg font-semibold text-gray-900">
                {selectedRecord.name} - Detail View
              </h3>
              <div className="flex items-center space-x-3">
                <button
                  onClick={() => handleOpenPanel('action', selectedRecord)}
                  className="flex items-center space-x-2 px-3 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 text-sm"
                >
                  <Plus className="w-4 h-4" />
                  <span>New Action</span>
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
                  onClick={() => setDetailActiveTab('history')}
                  className={`py-4 px-1 border-b-2 font-medium text-sm ${
                    detailActiveTab === 'history'
                      ? 'border-blue-500 text-blue-600'
                      : 'border-transparent text-gray-500 hover:text-gray-700'
                  }`}
                >
                  History & Documents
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
                        <div><span className="font-medium">Name:</span> {selectedRecord.name}</div>
                        <div><span className="font-medium">Type:</span> {selectedRecord.type}</div>
                        <div><span className="font-medium">Country:</span> {selectedRecord.countryOfResidence}</div>
                        <div><span className="font-medium">Status:</span> {selectedRecord.status}</div>
                      </div>
                    </div>
                    <div>
                      <h4 className="font-medium text-gray-900 mb-3">Control Details</h4>
                      <div className="space-y-2 text-sm">
                        <div><span className="font-medium">Nature of Control:</span> {selectedRecord.natureOfControl}</div>
                        <div><span className="font-medium">Date Commenced:</span> {selectedRecord.dateCommenced}</div>
                        <div><span className="font-medium">Date Ceased:</span> {selectedRecord.dateCeased || 'N/A'}</div>
                      </div>
                    </div>
                  </div>
                  <div>
                    <h4 className="font-medium text-gray-900 mb-3">Verification Status</h4>
                    <div className="flex items-center space-x-4">
                      <div className="flex items-center space-x-2">
                        {getVerificationIcon(selectedRecord.verificationStatus)}
                        <span className="text-sm">{selectedRecord.verificationStatus}</span>
                      </div>
                      <div className="text-sm text-gray-600">
                        Last Confirmed: {selectedRecord.lastConfirmed}
                      </div>
                    </div>
                  </div>
                </div>
              ) : (
                <div className="space-y-4">
                  {actionHistory.map((action) => (
                    <div key={action.id} className="border border-gray-200 rounded-lg p-4">
                      <div className="flex items-start justify-between mb-2">
                        <div>
                          <h5 className="font-medium text-gray-900">{action.actionType}</h5>
                          <p className="text-sm text-gray-600">
                            {action.actionDate} • Performed by {action.performedBy}
                          </p>
                        </div>
                        <MessageSquare className="w-4 h-4 text-gray-400" />
                      </div>
                      <p className="text-sm text-gray-700 mb-3">{action.notes}</p>
                      {action.documents.length > 0 && (
                        <div>
                          <p className="text-xs font-medium text-gray-500 mb-2">Supporting Documents:</p>
                          <div className="flex flex-wrap gap-2">
                            {action.documents.map((doc, index) => (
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
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default EntityDetailPageOwnersControllers;