import React, { useState } from 'react';
import { 
  Plus, 
  Search, 
  Edit, 
  MoreHorizontal, 
  X, 
  ChevronLeft, 
  ChevronRight,
  Upload,
  Download,
  ExternalLink,
  AlertTriangle,
  CheckCircle,
  Building2,
  Globe,
  Calendar,
  FileText
} from 'lucide-react';

interface EntityDetailPageRegistrationProps {
  entityId: string | number;
}

const EntityDetailPageRegistration: React.FC<EntityDetailPageRegistrationProps> = ({ entityId }) => {
  const [activeTab, setActiveTab] = useState('business-registration');
  const [globalFilter, setGlobalFilter] = useState('Active');
  const [searchTerm, setSearchTerm] = useState('');
  const [showSlidePanel, setShowSlidePanel] = useState(false);
  const [panelType, setPanelType] = useState<'new' | 'edit' | 'renew' | 'cessation' | 'annual-return' | null>(null);
  const [slideStep, setSlideStep] = useState(1);
  const [selectedRecord, setSelectedRecord] = useState<any>(null);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [deletingItem, setDeletingItem] = useState<any>(null);
  const [selectedRegistration, setSelectedRegistration] = useState<any>(null);
  const [selectedForms, setSelectedForms] = useState<string[]>([]);

  // Form data states
  const [newRegistrationData, setNewRegistrationData] = useState({
    registrationType: '',
    registrationNumber: '',
    issuingAuthority: '',
    isPrincipal: false,
    issueDate: '',
    expiryDate: '',
    businessAddress: '',
    businessName: '',
    natureOfBusiness: '',
    note: '',
    jurisdiction: '',
    registeredName: '',
    countryOfRegistration: '',
    dateLastAnnualReturn: '',
    dateNextAnnualReturn: '',
    dateDueAnnualReturn: '',
    dateLastAccounts: '',
    dateNextAccounts: '',
    taxFile: ''
  });

  const [renewalData, setRenewalData] = useState({
    newExpiryDate: '',
    renewalFee: '',
    note: ''
  });

  const [cessationData, setCessationData] = useState({
    cessationDate: '',
    reason: '',
    note: ''
  });

  // Mock data for business registrations
  const businessRegistrations = [
    {
      id: 1,
      registrationType: 'Certificate of Incorporation',
      registrationNumber: '202012345',
      isPrincipal: true,
      issuingAuthority: 'ACRA Singapore',
      issueDate: '15/03/2020',
      expiryDate: 'N/A',
      businessAddress: '123 Marina Bay Street, Singapore 018936',
      businessName: 'TechCorp Holdings Ltd',
      natureOfBusiness: 'Technology Services',
      note: 'Primary incorporation certificate',
      status: 'Active'
    },
    {
      id: 2,
      registrationType: 'Business License',
      registrationNumber: 'BL-2020-5678',
      isPrincipal: false,
      issuingAuthority: 'Singapore Business Federation',
      issueDate: '20/03/2020',
      expiryDate: '20/03/2025',
      businessAddress: '123 Marina Bay Street, Singapore 018936',
      businessName: 'TechCorp Holdings Ltd',
      natureOfBusiness: 'Software Development',
      note: 'General business license',
      status: 'Active'
    },
    {
      id: 3,
      registrationType: 'GST Registration',
      registrationNumber: 'GST-200912345M',
      isPrincipal: false,
      issuingAuthority: 'Inland Revenue Authority of Singapore',
      issueDate: '01/04/2020',
      expiryDate: 'N/A',
      businessAddress: '123 Marina Bay Street, Singapore 018936',
      businessName: 'TechCorp Holdings Ltd',
      natureOfBusiness: 'Technology Services',
      note: 'Tax registration for GST purposes',
      status: 'Active'
    }
  ];

  // Mock data for foreign registrations
  const foreignRegistrations = [
    {
      id: 1,
      jurisdiction: 'California, USA',
      registrationType: 'Foreign Registration',
      registrationNumber: 'C4567890',
      registeredName: 'TechCorp Holdings Ltd',
      issueDate: '10/06/2021',
      expiryDate: '10/06/2026',
      countryOfRegistration: 'United States',
      dateLastAnnualReturn: '10/06/2023',
      dateNextAnnualReturn: '10/06/2024',
      dateDueAnnualReturn: '10/06/2024',
      dateLastAccounts: '31/12/2022',
      dateNextAccounts: '31/12/2023',
      taxFile: 'EIN-12-3456789',
      note: 'California foreign qualification',
      status: 'Active'
    },
    {
      id: 2,
      jurisdiction: 'Hong Kong',
      registrationType: 'Branch Office',
      registrationNumber: 'BR-2021-001234',
      registeredName: 'TechCorp Holdings Ltd (Hong Kong Branch)',
      issueDate: '15/09/2021',
      expiryDate: 'N/A',
      countryOfRegistration: 'Hong Kong',
      dateLastAnnualReturn: '15/09/2023',
      dateNextAnnualReturn: '15/09/2024',
      dateDueAnnualReturn: '15/09/2024',
      dateLastAccounts: '31/12/2022',
      dateNextAccounts: '31/12/2023',
      taxFile: 'HK-TAX-567890',
      note: 'Hong Kong branch registration',
      status: 'Active'
    }
  ];

  const handleOpenPanel = (type: 'new' | 'edit' | 'renew' | 'cessation' | 'annual-return', item?: any) => {
    setPanelType(type);
    setSelectedRegistration(item || null);
    setSelectedRecord(item || null);
    setShowSlidePanel(true);
    setSlideStep(1);
    setSelectedForms([]);
    
    // Reset form data
    setNewRegistrationData({
      registrationType: '',
      registrationNumber: '',
      issuingAuthority: '',
      isPrincipal: false,
      issueDate: '',
      expiryDate: '',
      businessAddress: '',
      businessName: '',
      natureOfBusiness: '',
      note: '',
      jurisdiction: '',
      registeredName: '',
      countryOfRegistration: '',
      dateLastAnnualReturn: '',
      dateNextAnnualReturn: '',
      dateDueAnnualReturn: '',
      dateLastAccounts: '',
      dateNextAccounts: '',
      taxFile: ''
    });
    
    if (type === 'edit' && item) {
      setNewRegistrationData({
        registrationType: item.registrationType || '',
        registrationNumber: item.registrationNumber || '',
        issuingAuthority: item.issuingAuthority || '',
        isPrincipal: item.isPrincipal || false,
        issueDate: item.issueDate || '',
        expiryDate: item.expiryDate || '',
        businessAddress: item.businessAddress || '',
        businessName: item.businessName || item.registeredName || '',
        natureOfBusiness: item.natureOfBusiness || '',
        note: item.note || '',
        jurisdiction: item.jurisdiction || '',
        registeredName: item.registeredName || '',
        countryOfRegistration: item.countryOfRegistration || '',
        dateLastAnnualReturn: item.dateLastAnnualReturn || '',
        dateNextAnnualReturn: item.dateNextAnnualReturn || '',
        dateDueAnnualReturn: item.dateDueAnnualReturn || '',
        dateLastAccounts: item.dateLastAccounts || '',
        dateNextAccounts: item.dateNextAccounts || '',
        taxFile: item.taxFile || ''
      });
    }
  };

  const handleDelete = (item: any) => {
    setDeletingItem(item);
    setShowDeleteModal(true);
  };

  const confirmDelete = () => {
    console.log('Deleting registration:', deletingItem);
    setShowDeleteModal(false);
    setDeletingItem(null);
  };

  const handleFormToggle = (formId: string) => {
    setSelectedForms(prev => 
      prev.includes(formId) 
        ? prev.filter(id => id !== formId)
        : [...prev, formId]
    );
  };

  const handleNextStep = () => {
    if (panelType === 'edit') {
      handleFinalAction();
    } else {
      setSlideStep(slideStep + 1);
    }
  };

  const handleFinalAction = () => {
    console.log('Final action:', panelType);
    console.log('Data:', newRegistrationData);
    console.log('Selected forms:', selectedForms);
    setShowSlidePanel(false);
  };

  const filteredBusinessRegistrations = businessRegistrations.filter(reg => {
    const matchesSearch = reg.registrationType.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         reg.registrationNumber.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesFilter = globalFilter === 'All' || 
      (globalFilter === 'Active' && reg.status === 'Active') ||
      (globalFilter === 'Past' && reg.status !== 'Active');
    return matchesSearch && matchesFilter;
  });

  const filteredForeignRegistrations = foreignRegistrations.filter(reg => {
    const matchesSearch = reg.jurisdiction.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         reg.registrationNumber.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesFilter = globalFilter === 'All' || 
      (globalFilter === 'Active' && reg.status === 'Active') ||
      (globalFilter === 'Past' && reg.status !== 'Active');
    return matchesSearch && matchesFilter;
  });

  const getStatusColor = (status: string) => {
    switch (status.toLowerCase()) {
      case 'active':
        return 'bg-green-100 text-green-800';
      case 'expired':
        return 'bg-red-100 text-red-800';
      case 'ceased':
      case 'withdrawn':
        return 'bg-gray-100 text-gray-800';
      default:
        return 'bg-yellow-100 text-yellow-800';
    }
  };

  const renderBusinessRegistrationTable = () => (
    <div className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Registration Type</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Registration Number</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Is Principal</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Issuing Authority</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Issue Date</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Expiry Date</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Business Name</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Status</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200">
            {filteredBusinessRegistrations.map((registration) => (
              <tr key={registration.id} className="hover:bg-gray-50">
                <td className="px-6 py-4 text-sm font-medium text-gray-900">{registration.registrationType}</td>
                <td className="px-6 py-4 text-sm text-gray-900">{registration.registrationNumber}</td>
                <td className="px-6 py-4 text-sm text-gray-900">
                  {registration.isPrincipal ? (
                    <CheckCircle className="w-4 h-4 text-green-600" />
                  ) : (
                    <span className="text-gray-400">-</span>
                  )}
                </td>
                <td className="px-6 py-4 text-sm text-gray-900">{registration.issuingAuthority}</td>
                <td className="px-6 py-4 text-sm text-gray-900">{registration.issueDate}</td>
                <td className="px-6 py-4 text-sm text-gray-900">{registration.expiryDate}</td>
                <td className="px-6 py-4 text-sm text-gray-900">{registration.businessName}</td>
                <td className="px-6 py-4">
                  <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(registration.status)}`}>
                    {registration.status}
                  </span>
                </td>
                <td className="px-6 py-4 text-sm">
                  <div className="flex space-x-2">
                    <button
                      onClick={() => handleOpenPanel('edit', registration)}
                      className="text-blue-600 hover:text-blue-800"
                      title="Edit"
                    >
                      <Edit className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => handleOpenPanel('renew', registration)}
                      className="text-green-600 hover:text-green-800"
                      title="Renew"
                    >
                      <Calendar className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => handleOpenPanel('cessation', registration)}
                      className="text-orange-600 hover:text-orange-800"
                      title="Cessation"
                    >
                      <AlertTriangle className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => handleDelete(registration)}
                      className="text-red-600 hover:text-red-800"
                      title="Delete"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );

  const renderForeignRegistrationTable = () => (
    <div className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Jurisdiction</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Registration Type</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Registration Number</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Registered Name</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Issue Date</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Next Annual Return</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Status</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200">
            {filteredForeignRegistrations.map((registration) => (
              <tr key={registration.id} className="hover:bg-gray-50">
                <td className="px-6 py-4 text-sm font-medium text-gray-900">{registration.jurisdiction}</td>
                <td className="px-6 py-4 text-sm text-gray-900">{registration.registrationType}</td>
                <td className="px-6 py-4 text-sm text-gray-900">{registration.registrationNumber}</td>
                <td className="px-6 py-4 text-sm text-gray-900">{registration.registeredName}</td>
                <td className="px-6 py-4 text-sm text-gray-900">{registration.issueDate}</td>
                <td className="px-6 py-4 text-sm text-gray-900">{registration.dateNextAnnualReturn}</td>
                <td className="px-6 py-4">
                  <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(registration.status)}`}>
                    {registration.status}
                  </span>
                </td>
                <td className="px-6 py-4 text-sm">
                  <div className="flex space-x-2">
                    <button
                      onClick={() => handleOpenPanel('edit', registration)}
                      className="text-blue-600 hover:text-blue-800"
                      title="Edit"
                    >
                      <Edit className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => handleOpenPanel('annual-return', registration)}
                      className="text-purple-600 hover:text-purple-800"
                      title="Annual Return"
                    >
                      <FileText className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => handleOpenPanel('cessation', registration)}
                      className="text-orange-600 hover:text-orange-800"
                      title="Cessation"
                    >
                      <AlertTriangle className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => handleDelete(registration)}
                      className="text-red-600 hover:text-red-800"
                      title="Delete"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );

  const renderSlidePanel = () => {
    if (!showSlidePanel) return null;

    const getPanelTitle = () => {
      switch (panelType) {
        case 'new': return `New ${activeTab === 'business-registration' ? 'Business' : 'Foreign'} Registration`;
        case 'edit': return `Edit ${activeTab === 'business-registration' ? 'Business' : 'Foreign'} Registration`;
        case 'renew': return 'Renew Registration';
        case 'cessation': return 'Registration Cessation';
        case 'annual-return': return 'Annual Return';
        default: return 'Registration';
      }
    };

    const getStepTitle = () => {
      if (panelType === 'edit') return 'Edit Details';
      switch (slideStep) {
        case 1: return panelType === 'new' ? 'Registration Details' : 
                      panelType === 'renew' ? 'Renewal Details' :
                      panelType === 'cessation' ? 'Cessation Details' :
                      'Annual Return Details';
        case 2: return 'Generate Required Forms';
        case 3: return 'Upload Documents';
        default: return 'Step ' + slideStep;
      }
    };

    return (
      <div className="fixed inset-0 bg-black bg-opacity-50 z-50">
        <div className="absolute right-0 top-0 h-full w-full max-w-2xl bg-white shadow-xl">
          <div className="flex flex-col h-full">
            {/* Header */}
            <div className="flex items-center justify-between p-6 border-b border-gray-200">
              <div>
                <h3 className="text-lg font-semibold text-gray-900">{getPanelTitle()}</h3>
                <p className="text-sm text-gray-600 mt-1">{getStepTitle()}</p>
              </div>
              <button
                onClick={() => setShowSlidePanel(false)}
                className="p-2 text-gray-400 hover:text-gray-600"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Content */}
            <div className="flex-1 overflow-auto p-6">
              {/* Step 1: Details Form */}
              {slideStep === 1 && (
                <div className="space-y-4">
                  {/* Renew Form */}
                  {panelType === 'renew' && (
                    <>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Renewal Date</label>
                        <input
                          type="date"
                          value={renewalData.newExpiryDate}
                          onChange={(e) => setRenewalData(prev => ({ ...prev, newExpiryDate: e.target.value }))}
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Note</label>
                        <textarea
                          value={renewalData.note}
                          onChange={(e) => setRenewalData(prev => ({ ...prev, note: e.target.value }))}
                          rows={3}
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                        />
                      </div>
                    </>
                  )}

                  {/* Cessation Form */}
                  {panelType === 'cessation' && (
                    <>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Cessation Date</label>
                        <input
                          type="date"
                          value={cessationData.cessationDate}
                          onChange={(e) => setCessationData(prev => ({ ...prev, cessationDate: e.target.value }))}
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Note</label>
                        <textarea
                          value={cessationData.note}
                          onChange={(e) => setCessationData(prev => ({ ...prev, note: e.target.value }))}
                          rows={3}
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                        />
                      </div>
                    </>
                  )}

                  {/* New/Edit Registration Forms */}
                  {(panelType === 'new' || panelType === 'edit' || panelType === 'annual-return') &&
                  (activeTab === 'business-registration' ? (
                    <>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Registration Type</label>
                        <select
                          value={newRegistrationData.registrationType}
                          onChange={(e) => setNewRegistrationData(prev => ({ ...prev, registrationType: e.target.value }))}
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                        >
                          <option value="">Select registration type</option>
                          <option value="Certificate of Incorporation">Certificate of Incorporation</option>
                          <option value="Business License">Business License</option>
                          <option value="GST Registration">GST Registration</option>
                          <option value="Tax Registration">Tax Registration</option>
                        </select>
                      </div>
                      
                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">Registration Number</label>
                          <input
                            type="text"
                            value={newRegistrationData.registrationNumber}
                            onChange={(e) => setNewRegistrationData(prev => ({ ...prev, registrationNumber: e.target.value }))}
                            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                          />
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">Issuing Authority</label>
                          <input
                            type="text"
                            value={newRegistrationData.issuingAuthority}
                            onChange={(e) => setNewRegistrationData(prev => ({ ...prev, issuingAuthority: e.target.value }))}
                            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                          />
                        </div>
                      </div>

                      <div className="flex items-center space-x-3">
                        <input
                          type="checkbox"
                          id="isPrincipal"
                          checked={newRegistrationData.isPrincipal}
                          onChange={(e) => setNewRegistrationData(prev => ({ ...prev, isPrincipal: e.target.checked }))}
                          className="w-4 h-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
                        />
                        <label htmlFor="isPrincipal" className="text-sm font-medium text-gray-900">
                          Is Principal Registration
                        </label>
                      </div>

                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">Issue Date</label>
                          <input
                            type="date"
                            value={newRegistrationData.issueDate}
                            onChange={(e) => setNewRegistrationData(prev => ({ ...prev, issueDate: e.target.value }))}
                            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                          />
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">Expiry Date</label>
                          <input
                            type="date"
                            value={newRegistrationData.expiryDate}
                            onChange={(e) => setNewRegistrationData(prev => ({ ...prev, expiryDate: e.target.value }))}
                            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                          />
                        </div>
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Business Address</label>
                        <textarea
                          value={newRegistrationData.businessAddress}
                          onChange={(e) => setNewRegistrationData(prev => ({ ...prev, businessAddress: e.target.value }))}
                          rows={3}
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                        />
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Business Name</label>
                        <input
                          type="text"
                          value={newRegistrationData.businessName}
                          onChange={(e) => setNewRegistrationData(prev => ({ ...prev, businessName: e.target.value }))}
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                        />
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Nature of Business</label>
                        <input
                          type="text"
                          value={newRegistrationData.natureOfBusiness}
                          onChange={(e) => setNewRegistrationData(prev => ({ ...prev, natureOfBusiness: e.target.value }))}
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                        />
                      </div>
                    </>
                  ) : (
                    <>
                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">Jurisdiction</label>
                          <select
                            value={newRegistrationData.jurisdiction}
                            onChange={(e) => setNewRegistrationData(prev => ({ ...prev, jurisdiction: e.target.value }))}
                            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                          >
                            <option value="">Select jurisdiction</option>
                            <option value="California, USA">California, USA</option>
                            <option value="New York, USA">New York, USA</option>
                            <option value="Hong Kong">Hong Kong</option>
                            <option value="United Kingdom">United Kingdom</option>
                          </select>
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">Registration Type</label>
                          <select
                            value={newRegistrationData.registrationType}
                            onChange={(e) => setNewRegistrationData(prev => ({ ...prev, registrationType: e.target.value }))}
                            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                          >
                            <option value="">Select registration type</option>
                            <option value="Foreign Registration">Foreign Registration</option>
                            <option value="Branch Office">Branch Office</option>
                            <option value="Representative Office">Representative Office</option>
                          </select>
                        </div>
                      </div>

                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">Registration Number</label>
                          <input
                            type="text"
                            value={newRegistrationData.registrationNumber}
                            onChange={(e) => setNewRegistrationData(prev => ({ ...prev, registrationNumber: e.target.value }))}
                            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                          />
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">Registered Name</label>
                          <input
                            type="text"
                            value={newRegistrationData.registeredName}
                            onChange={(e) => setNewRegistrationData(prev => ({ ...prev, registeredName: e.target.value }))}
                            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                          />
                        </div>
                      </div>

                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">Issue Date</label>
                          <input
                            type="date"
                            value={newRegistrationData.issueDate}
                            onChange={(e) => setNewRegistrationData(prev => ({ ...prev, issueDate: e.target.value }))}
                            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                          />
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">Expiry Date</label>
                          <input
                            type="date"
                            value={newRegistrationData.expiryDate}
                            onChange={(e) => setNewRegistrationData(prev => ({ ...prev, expiryDate: e.target.value }))}
                            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                          />
                        </div>
                      </div>

                      {panelType === 'annual-return' && (
                        <>
                          <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">Date Next Annual Return</label>
                            <input
                              type="date"
                              value={selectedRegistration?.dateNextAnnualReturn || ''}
                              readOnly
                              className="w-full px-3 py-2 border border-gray-300 rounded-lg bg-gray-50 focus:outline-none"
                            />
                            <p className="text-sm text-gray-500 mt-1">Retrieved from registration record</p>
                          </div>
                          <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">Note</label>
                            <textarea
                              value={newRegistrationData.note}
                              onChange={(e) => setNewRegistrationData(prev => ({ ...prev, note: e.target.value }))}
                              rows={3}
                              placeholder="Additional notes for annual return filing..."
                              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                            />
                          </div>
                        </>
                      )}

                      {panelType !== 'annual-return' && (
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">Tax File</label>
                          <input
                            type="text"
                            value={newRegistrationData.taxFile}
                            onChange={(e) => setNewRegistrationData(prev => ({ ...prev, taxFile: e.target.value }))}
                            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                          />
                        </div>
                      )}
                    </>
                  ))}

                  {panelType !== 'annual-return' && (
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Note</label>
                      <input
                        type="text"
                        value={selectedRecord?.dateNextAnnualReturn || ''}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg bg-gray-100 text-gray-500 cursor-not-allowed"
                      />
                    </div>
                  )}
                </div>
              )}

              {/* Step 2: Form Generation */}
              {slideStep === 2 && (
                <div className="space-y-4">
                  <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                    <h4 className="font-medium text-blue-800 mb-2">Generate Required Forms</h4>
                    <p className="text-sm text-blue-700">
                      The following forms may be required for this registration action.
                    </p>
                  </div>

                  <div className="space-y-3">
                    {panelType === 'new' && (
                      <>
                        <div className="flex items-center space-x-3">
                          <input
                            type="checkbox"
                            id="form-application"
                            checked={selectedForms.includes('application')}
                            onChange={() => handleFormToggle('application')}
                            className="w-4 h-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
                          />
                          <label htmlFor="form-application" className="text-sm font-medium text-gray-900">
                            Registration Application Form
                          </label>
                        </div>
                        <div className="flex items-center space-x-3">
                          <input
                            type="checkbox"
                            id="form-tax"
                            checked={selectedForms.includes('tax')}
                            onChange={() => handleFormToggle('tax')}
                            className="w-4 h-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
                          />
                          <label htmlFor="form-tax" className="text-sm font-medium text-gray-900">
                            Tax Registration Form
                          </label>
                        </div>
                      </>
                    )}
                    
                    {panelType === 'renew' && (
                      <>
                        <div className="flex items-center space-x-3">
                          <input
                            type="checkbox"
                            id="form-renewal"
                            checked={selectedForms.includes('renewal')}
                            onChange={() => handleFormToggle('renewal')}
                            className="w-4 h-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
                          />
                          <label htmlFor="form-renewal" className="text-sm font-medium text-gray-900">
                            Renewal Application
                          </label>
                        </div>
                        <div className="flex items-center space-x-3">
                          <input
                            type="checkbox"
                            id="form-fee"
                            checked={selectedForms.includes('fee')}
                            onChange={() => handleFormToggle('fee')}
                            className="w-4 h-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
                          />
                          <label htmlFor="form-fee" className="text-sm font-medium text-gray-900">
                            Fee Submission Form
                          </label>
                        </div>
                      </>
                    )}

                    {panelType === 'cessation' && (
                      <>
                        <div className="flex items-center space-x-3">
                          <input
                            type="checkbox"
                            id="form-cessation"
                            checked={selectedForms.includes('cessation')}
                            onChange={() => handleFormToggle('cessation')}
                            className="w-4 h-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
                          />
                          <label htmlFor="form-cessation" className="text-sm font-medium text-gray-900">
                            {activeTab === 'foreign-registration' ? 'Application for Withdrawal' : 'Striking Off Application'}
                          </label>
                        </div>
                        <div className="flex items-center space-x-3">
                          <input
                            type="checkbox"
                            id="form-final-tax"
                            checked={selectedForms.includes('final-tax')}
                            onChange={() => handleFormToggle('final-tax')}
                            className="w-4 h-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
                          />
                          <label htmlFor="form-final-tax" className="text-sm font-medium text-gray-900">
                            Final Tax Return
                          </label>
                        </div>
                      </>
                    )}

                    {panelType === 'annual-return' && (
                      <>
                        <div className="flex items-center space-x-3">
                          <input
                            type="checkbox"
                            id="form-annual-return"
                            checked={selectedForms.includes('annual-return')}
                            onChange={() => handleFormToggle('annual-return')}
                            className="w-4 h-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
                          />
                          <label htmlFor="form-annual-return" className="text-sm font-medium text-gray-900">
                            Annual Return Form
                          </label>
                        </div>
                        <div className="flex items-center space-x-3">
                          <input
                            type="checkbox"
                            id="form-financials"
                            checked={selectedForms.includes('financials')}
                            onChange={() => handleFormToggle('financials')}
                            className="w-4 h-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
                          />
                          <label htmlFor="form-financials" className="text-sm font-medium text-gray-900">
                            Financial Statements
                          </label>
                        </div>
                      </>
                    )}
                  </div>
                </div>
              )}

              {/* Step 3: Upload Documents */}
              {slideStep === 3 && (
                <div className="space-y-4">
                  <h4 className="font-medium text-gray-900">Upload Supporting Documents</h4>
                  <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center">
                    <Upload className="w-8 h-8 text-gray-400 mx-auto mb-2" />
                    <p className="text-gray-600">Drag and drop files here, or click to browse</p>
                    <p className="text-sm text-gray-500 mt-1">PDF, DOC, DOCX up to 10MB</p>
                  </div>
                </div>
              )}
            </div>

            {/* Footer */}
            <div className="border-t border-gray-200 p-6">
              <div className="flex justify-between">
                {slideStep > 1 && panelType !== 'edit' && (
                  <button
                    onClick={() => setSlideStep(slideStep - 1)}
                    className="flex items-center space-x-2 px-4 py-2 text-gray-600 border border-gray-300 rounded-lg hover:bg-gray-50"
                  >
                    <ChevronLeft className="w-4 h-4" />
                    <span>Back</span>
                  </button>
                )}
                <div className="ml-auto">
                  {panelType === 'edit' ? (
                    <button
                      onClick={handleFinalAction}
                      className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
                    >
                      Save Changes
                    </button>
                  ) : panelType === 'renew' ? (
                    <button
                      onClick={handleFinalAction}
                      className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700"
                    >
                      Save Changes
                    </button>
                  ) : panelType === 'cessation' ? (
                    <button
                      onClick={handleFinalAction}
                      className="px-4 py-2 bg-orange-600 text-white rounded-lg hover:bg-orange-700"
                    >
                      Save Changes
                    </button>
                  ) : slideStep === 1 ? (
                    <button
                      onClick={handleNextStep}
                      className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
                    >
                      Generate Forms
                    </button>
                  ) : slideStep === 2 ? (
                    <button
                      onClick={handleNextStep}
                      className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
                    >
                      Upload Documents
                    </button>
                  ) : (
                    <button
                      onClick={handleFinalAction}
                      className={`px-4 py-2 text-white rounded-lg transition-colors ${
                        panelType === 'annual-return' ? 'bg-purple-600 hover:bg-purple-700' : 'bg-blue-600 hover:bg-blue-700'
                      }`}
                    >
                      {panelType === 'new' ? 'Save & Generate Forms' :
                       panelType === 'renew' ? 'Renew & Generate Forms' :
                       panelType === 'cessation' ? 'Cease & Generate Forms' :
                       panelType === 'annual-return' ? 'Generate Return Forms' :
                       'Save Changes'}
                    </button>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className="space-y-6">
      {/* Tab Navigation */}
      <div className="border-b border-gray-200">
        <nav className="flex space-x-8">
          <button
            onClick={() => setActiveTab('business-registration')}
            className={`py-2 px-1 border-b-2 font-medium text-sm flex items-center space-x-2 ${
              activeTab === 'business-registration'
                ? 'border-blue-500 text-blue-600'
                : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
            }`}
          >
            <Building2 className="w-4 h-4" />
            <span>Business Registration</span>
          </button>
          <button
            onClick={() => setActiveTab('foreign-registration')}
            className={`py-2 px-1 border-b-2 font-medium text-sm flex items-center space-x-2 ${
              activeTab === 'foreign-registration'
                ? 'border-blue-500 text-blue-600'
                : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
            }`}
          >
            <Globe className="w-4 h-4" />
            <span>Foreign Registration</span>
          </button>
        </nav>
      </div>

      {/* Global Controls */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between space-y-4 sm:space-y-0">
        <div className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Show:</label>
            <select
              value={globalFilter}
              onChange={(e) => setGlobalFilter(e.target.value)}
              className="px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option>Active</option>
              <option>Past</option>
              <option>All</option>
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Search:</label>
            <div className="relative">
              <Search className="w-5 h-5 text-gray-400 absolute left-3 top-1/2 transform -translate-y-1/2" />
              <input
                type="text"
                placeholder="Filter by name, number, or jurisdiction"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex space-x-2">
          <button
            onClick={() => handleOpenPanel('new')}
            className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors flex items-center space-x-2"
          >
            <Plus className="w-4 h-4" />
            <span>New Registration</span>
          </button>
        </div>
      </div>

      {/* Data Tables */}
      {activeTab === 'business-registration' ? renderBusinessRegistrationTable() : renderForeignRegistrationTable()}

      {/* Slide Panel */}
      {renderSlidePanel()}

      {/* Delete Confirmation Modal */}
      {showDeleteModal && deletingItem && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg shadow-xl max-w-md w-full mx-4">
            <div className="p-6">
              <div className="flex items-center mb-4">
                <AlertTriangle className="w-6 h-6 text-red-600 mr-3" />
                <h3 className="text-lg font-semibold text-gray-900">Confirm Deletion</h3>
              </div>
              <p className="text-gray-600 mb-6">
                Are you sure you want to permanently delete this registration record? This action cannot be undone and will not generate any compliance filings. Use only to remove an erroneous entry.
              </p>
              <div className="flex space-x-3">
                <button
                  onClick={confirmDelete}
                  className="flex-1 px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700"
                >
                  Delete Permanently
                </button>
                <button
                  onClick={() => setShowDeleteModal(false)}
                  className="flex-1 px-4 py-2 bg-gray-300 text-gray-700 rounded-lg hover:bg-gray-400"
                >
                  Cancel
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default EntityDetailPageRegistration;