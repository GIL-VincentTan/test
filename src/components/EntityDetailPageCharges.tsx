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
  DollarSign,
  Shield,
  AlertTriangle,
  Download,
  Building2,
  User,
  Link
} from 'lucide-react';

interface EntityDetailPageChargesProps {
  entityId: string | number;
}

const EntityDetailPageCharges: React.FC<EntityDetailPageChargesProps> = ({ entityId }) => {
  const [filters, setFilters] = useState({
    status: 'All',
    type: 'All',
    search: ''
  });
  const [showSlidePanel, setShowSlidePanel] = useState(false);
  const [panelType, setPanelType] = useState<'add' | 'edit' | 'satisfy' | 'documents' | null>(null);
  const [slideStep, setSlideStep] = useState(1);
  const [selectedCharge, setSelectedCharge] = useState<any>(null);
  const [showDocumentViewer, setShowDocumentViewer] = useState(false);
  const [formData, setFormData] = useState({
    instrumentType: '',
    referenceNumber: '',
    instrumentDate: '',
    registrationDate: '',
    registrationNumber: '',
    chargee: '',
    totalSecuredAmount: '',
    currency: 'USD',
    interestRate: '',
    maturityDate: '',
    propertyDescription: '',
    linkedAssets: [] as string[],
    termsConditions: '',
    chargor: '',
    status: 'Active'
  });
  const [satisfactionData, setSatisfactionData] = useState({
    satisfactionDate: '',
    satisfactionType: '',
    satisfactionAmount: '',
    notes: ''
  });
  const [uploadedFiles, setUploadedFiles] = useState<string[]>([]);
  const [selectedForms, setSelectedForms] = useState<string[]>([]);
  const [searchChargeeResults, setSearchChargeeResults] = useState('');
  const [showCreateChargee, setShowCreateChargee] = useState(false);

  // Mock data for charges
  const charges = [
    {
      id: 1,
      instrumentType: 'Debenture',
      referenceNumber: 'DEB-2024-001',
      chargee: 'DBS Bank Ltd',
      totalSecuredAmount: '5,000,000',
      currency: 'SGD',
      instrumentDate: '15/03/2024',
      registrationDate: '18/03/2024',
      registrationNumber: 'REG-2024-001',
      propertyDescription: 'All present and future assets and undertaking of the Company',
      status: 'Active',
      maturityDate: '15/03/2027',
      interestRate: '4.5%'
    },
    {
      id: 2,
      instrumentType: 'Fixed Charge',
      referenceNumber: 'FC-2023-005',
      chargee: 'OCBC Bank',
      totalSecuredAmount: '2,500,000',
      currency: 'SGD',
      instrumentDate: '22/08/2023',
      registrationDate: '25/08/2023',
      registrationNumber: 'REG-2023-045',
      propertyDescription: 'Office premises at 123 Marina Bay Street, Singapore',
      status: 'Active',
      maturityDate: '22/08/2026',
      interestRate: '3.8%'
    },
    {
      id: 3,
      instrumentType: 'Mortgage',
      referenceNumber: 'MTG-2022-012',
      chargee: 'UOB Bank Ltd',
      totalSecuredAmount: '1,800,000',
      currency: 'SGD',
      instrumentDate: '10/11/2022',
      registrationDate: '15/11/2022',
      registrationNumber: 'REG-2022-089',
      propertyDescription: 'Industrial property at Jurong Industrial Estate',
      status: 'Satisfied',
      maturityDate: '10/11/2025',
      interestRate: '4.2%'
    }
  ];

  // Mock data for global chargees
  const globalChargees = [
    { id: 1, name: 'DBS Bank Ltd', type: 'Bank' },
    { id: 2, name: 'OCBC Bank', type: 'Bank' },
    { id: 3, name: 'UOB Bank Ltd', type: 'Bank' },
    { id: 4, name: 'Standard Chartered Bank', type: 'Bank' },
    { id: 5, name: 'Maybank Singapore', type: 'Bank' },
    { id: 6, name: 'Investment Partners Pte Ltd', type: 'Investment Company' },
    { id: 7, name: 'Capital Ventures LLC', type: 'Private Lender' }
  ];

  // Mock data for entity assets
  const entityAssets = [
    { id: 1, name: 'Office Building - Marina Bay', type: 'Real Estate' },
    { id: 2, name: 'Manufacturing Equipment', type: 'Plant & Machinery' },
    { id: 3, name: 'Inventory Stock', type: 'Current Assets' },
    { id: 4, name: 'Accounts Receivable', type: 'Current Assets' },
    { id: 5, name: 'Intellectual Property Portfolio', type: 'Intangible Assets' }
  ];

  // Mock data for charge documents
  const chargeDocuments = [
    { id: 1, name: 'Debenture Instrument DEB-2024-001.pdf', category: 'Charge Instrument', uploadDate: '15/03/2024' },
    { id: 2, name: 'Registration Certificate REG-2024-001.pdf', category: 'Registration', uploadDate: '18/03/2024' },
    { id: 3, name: 'Board Resolution - Charge Creation.pdf', category: 'Corporate Resolution', uploadDate: '14/03/2024' },
    { id: 4, name: 'Legal Opinion - Charge Validity.pdf', category: 'Legal Documentation', uploadDate: '16/03/2024' }
  ];

  const handleOpenPanel = (type: 'add' | 'edit' | 'satisfy' | 'documents', charge?: any) => {
    setPanelType(type);
    setSelectedCharge(charge || null);
    setShowSlidePanel(true);
    setSlideStep(1);
    setUploadedFiles([]);
    setSelectedForms([]);
    setSearchChargeeResults('');
    setShowCreateChargee(false);
    
    if (type === 'edit' && charge) {
      setFormData({
        instrumentType: charge.instrumentType,
        referenceNumber: charge.referenceNumber,
        instrumentDate: charge.instrumentDate,
        registrationDate: charge.registrationDate,
        registrationNumber: charge.registrationNumber,
        chargee: charge.chargee,
        totalSecuredAmount: charge.totalSecuredAmount.replace(/,/g, ''),
        currency: charge.currency,
        interestRate: charge.interestRate?.replace('%', '') || '',
        maturityDate: charge.maturityDate,
        propertyDescription: charge.propertyDescription,
        linkedAssets: [],
        termsConditions: '',
        chargor: 'TechCorp Holdings Ltd',
        status: charge.status
      });
    } else if (type === 'satisfy' && charge) {
      setSatisfactionData({
        satisfactionDate: new Date().toISOString().split('T')[0],
        satisfactionType: '',
        satisfactionAmount: '',
        notes: ''
      });
    } else {
      setFormData({
        instrumentType: '',
        referenceNumber: '',
        instrumentDate: new Date().toISOString().split('T')[0],
        registrationDate: '',
        registrationNumber: '',
        chargee: '',
        totalSecuredAmount: '',
        currency: 'SGD',
        interestRate: '',
        maturityDate: '',
        propertyDescription: '',
        linkedAssets: [],
        termsConditions: '',
        chargor: 'TechCorp Holdings Ltd',
        status: 'Active'
      });
    }
  };

  const handleViewDocuments = (charge: any) => {
    setSelectedCharge(charge);
    setShowDocumentViewer(true);
  };

  const handleFormChange = (field: string, value: string | string[]) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handleSatisfactionChange = (field: string, value: string) => {
    setSatisfactionData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handleAssetToggle = (assetId: string) => {
    setFormData(prev => ({
      ...prev,
      linkedAssets: prev.linkedAssets.includes(assetId)
        ? prev.linkedAssets.filter(id => id !== assetId)
        : [...prev.linkedAssets, assetId]
    }));
  };

  const handleFormToggle = (formId: string) => {
    setSelectedForms(prev => 
      prev.includes(formId) 
        ? prev.filter(id => id !== formId)
        : [...prev, formId]
    );
  };

  const handleSelectChargee = (chargee: any) => {
    setFormData(prev => ({ ...prev, chargee: chargee.name }));
    setSlideStep(2);
  };

  const handleCreateNewChargee = () => {
    setShowCreateChargee(true);
  };

  const handleSaveNewChargee = () => {
    setShowCreateChargee(false);
    setSlideStep(2);
  };

  const handleNextStep = () => {
    setSlideStep(slideStep + 1);
  };

  const handlePrevStep = () => {
    setSlideStep(slideStep - 1);
  };

  const handleSave = () => {
    // Handle save logic here
    console.log('Saving:', panelType, formData, satisfactionData, uploadedFiles, selectedForms);
    setShowSlidePanel(false);
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'Active':
        return <AlertTriangle className="w-4 h-4 text-orange-600" />;
      case 'Satisfied':
        return <CheckCircle className="w-4 h-4 text-green-600" />;
      default:
        return <Clock className="w-4 h-4 text-gray-400" />;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Active':
        return 'bg-orange-100 text-orange-800';
      case 'Satisfied':
        return 'bg-green-100 text-green-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const filteredCharges = charges.filter(charge => {
    const matchesStatus = filters.status === 'All' || 
      (filters.status === 'Active' && charge.status === 'Active') ||
      (filters.status === 'Satisfied/Released' && charge.status === 'Satisfied');
    
    const matchesType = filters.type === 'All' || charge.instrumentType === filters.type;
    
    const matchesSearch = filters.search === '' || 
      charge.chargee.toLowerCase().includes(filters.search.toLowerCase()) ||
      charge.referenceNumber.toLowerCase().includes(filters.search.toLowerCase()) ||
      charge.propertyDescription.toLowerCase().includes(filters.search.toLowerCase());
    
    return matchesStatus && matchesType && matchesSearch;
  });

  const filteredGlobalChargees = globalChargees.filter(chargee =>
    chargee.name.toLowerCase().includes(searchChargeeResults.toLowerCase())
  );

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-semibold text-gray-900">Charges & Encumbrances</h3>
        <button
          onClick={() => handleOpenPanel('add')}
          className="flex items-center space-x-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
        >
          <Plus className="w-4 h-4" />
          <span>Add Charge</span>
        </button>
      </div>

      {/* Global Filters & Actions Bar */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between space-y-4 lg:space-y-0">
          <div className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-4 flex-1">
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
                <option>Satisfied/Released</option>
              </select>
            </div>

            {/* Type Filter */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Type</label>
              <select
                value={filters.type}
                onChange={(e) => setFilters(prev => ({ ...prev, type: e.target.value }))}
                className="px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option>All</option>
                <option>Fixed</option>
                <option>Floating</option>
                <option>Mortgage</option>
                <option>Debenture</option>
                <option>Lien</option>
                <option>Other</option>
              </select>
            </div>

            {/* Search Bar */}
            <div className="flex-1 max-w-md">
              <label className="block text-sm font-medium text-gray-700 mb-1">Search</label>
              <div className="relative">
                <Search className="w-5 h-5 text-gray-400 absolute left-3 top-1/2 transform -translate-y-1/2" />
                <input
                  type="text"
                  placeholder="Filter by chargee, reference, or asset"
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

      {/* Charges Table */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Instrument Type</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Reference Number</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Chargee</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Secured Amount</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Instrument Date</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Registration Date</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Property Description</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Status</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {filteredCharges.map((charge) => (
                <tr key={charge.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4 text-sm font-medium text-gray-900">{charge.instrumentType}</td>
                  <td className="px-6 py-4 text-sm text-blue-600 hover:text-blue-800 cursor-pointer">
                    {charge.referenceNumber}
                  </td>
                  <td className="px-6 py-4 text-sm text-gray-900">{charge.chargee}</td>
                  <td className="px-6 py-4 text-sm text-gray-900">
                    {charge.currency} {charge.totalSecuredAmount}
                  </td>
                  <td className="px-6 py-4 text-sm text-gray-900">{charge.instrumentDate}</td>
                  <td className="px-6 py-4 text-sm text-gray-900">{charge.registrationDate}</td>
                  <td className="px-6 py-4 text-sm text-gray-900 max-w-xs truncate" title={charge.propertyDescription}>
                    {charge.propertyDescription}
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center space-x-2">
                      {getStatusIcon(charge.status)}
                      <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(charge.status)}`}>
                        {charge.status}
                      </span>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex space-x-2">
                      <button
                        onClick={() => handleOpenPanel('edit', charge)}
                        className="text-blue-600 hover:text-blue-800 transition-colors"
                        title="Edit"
                      >
                        <Edit className="w-4 h-4" />
                      </button>
                      {charge.status === 'Active' && (
                        <button
                          onClick={() => handleOpenPanel('satisfy', charge)}
                          className="text-green-600 hover:text-green-800 transition-colors"
                          title="Satisfy"
                        >
                          <CheckCircle className="w-4 h-4" />
                        </button>
                      )}
                      <button
                        onClick={() => handleViewDocuments(charge)}
                        className="text-gray-600 hover:text-gray-800 transition-colors"
                        title="View Documents"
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
                  {panelType === 'add' ? 'Add Charge' :
                   panelType === 'edit' ? 'Edit Charge' :
                   panelType === 'satisfy' ? 'Satisfy/Release Charge' :
                   'Charge Documents'}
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
                {/* Satisfy/Release Panel */}
                {panelType === 'satisfy' && (
                  <div className="space-y-6">
                    <div className="bg-green-50 border border-green-200 rounded-lg p-4">
                      <h4 className="font-medium text-green-800 mb-2">Satisfy/Release Charge</h4>
                      <p className="text-sm text-green-700">
                        Record the satisfaction or release of {selectedCharge?.referenceNumber}
                      </p>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Satisfaction Date</label>
                        <input
                          type="date"
                          value={satisfactionData.satisfactionDate}
                          onChange={(e) => handleSatisfactionChange('satisfactionDate', e.target.value)}
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Satisfaction Type</label>
                        <select
                          value={satisfactionData.satisfactionType}
                          onChange={(e) => handleSatisfactionChange('satisfactionType', e.target.value)}
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                        >
                          <option value="">Select satisfaction type</option>
                          <option value="Full Repayment">Full Repayment</option>
                          <option value="Released by Chargee">Released by Chargee</option>
                          <option value="Court Order">Court Order</option>
                          <option value="Partial Satisfaction">Partial Satisfaction</option>
                        </select>
                      </div>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Satisfaction Amount (if partial)</label>
                      <input
                        type="number"
                        value={satisfactionData.satisfactionAmount}
                        onChange={(e) => handleSatisfactionChange('satisfactionAmount', e.target.value)}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                        placeholder="Enter amount if partial satisfaction"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Notes</label>
                      <textarea
                        value={satisfactionData.notes}
                        onChange={(e) => handleSatisfactionChange('notes', e.target.value)}
                        rows={3}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                        placeholder="Additional notes about the satisfaction..."
                      />
                    </div>

                    <div>
                      <h4 className="font-medium text-gray-900 mb-3">Generate Required Forms</h4>
                      <div className="space-y-3">
                        <div className="flex items-center space-x-3">
                          <input
                            type="checkbox"
                            id="form-memorandum"
                            checked={selectedForms.includes('memorandum')}
                            onChange={() => handleFormToggle('memorandum')}
                            className="w-4 h-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
                          />
                          <label htmlFor="form-memorandum" className="text-sm font-medium text-gray-900">
                            Memorandum of Satisfaction
                          </label>
                        </div>
                        <div className="flex items-center space-x-3">
                          <input
                            type="checkbox"
                            id="form-release"
                            checked={selectedForms.includes('release')}
                            onChange={() => handleFormToggle('release')}
                            className="w-4 h-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
                          />
                          <label htmlFor="form-release" className="text-sm font-medium text-gray-900">
                            Release of Charge
                          </label>
                        </div>
                      </div>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Upload Supporting Documents</label>
                      <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center">
                        <Upload className="w-8 h-8 text-gray-400 mx-auto mb-2" />
                        <p className="text-gray-600">Upload release letter, proof of payment, registry certificate</p>
                        <p className="text-sm text-gray-500 mt-1">PDF, DOC, DOCX up to 10MB</p>
                      </div>
                    </div>
                  </div>
                )}

                {/* Add/Edit Charge Form */}
                {(panelType === 'add' || panelType === 'edit') && (
                  <div className="space-y-6">
                    {/* Step 1: Instrument Details */}
                    {slideStep === 1 && (
                      <div className="space-y-4">
                        <h4 className="text-md font-semibold text-gray-900 mb-4">Section 1: Instrument Details</h4>
                        
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">Instrument Type</label>
                          <select
                            value={formData.instrumentType}
                            onChange={(e) => handleFormChange('instrumentType', e.target.value)}
                            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                          >
                            <option value="">Select instrument type</option>
                            <option value="Debenture">Debenture</option>
                            <option value="Fixed Charge">Fixed Charge</option>
                            <option value="Floating Charge">Floating Charge</option>
                            <option value="Mortgage">Mortgage</option>
                            <option value="Lien">Lien</option>
                            <option value="Pledge">Pledge</option>
                            <option value="Other">Other</option>
                          </select>
                        </div>

                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">Reference Number</label>
                          <input
                            type="text"
                            value={formData.referenceNumber}
                            onChange={(e) => handleFormChange('referenceNumber', e.target.value)}
                            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                            placeholder="e.g., Debenture #2024-001"
                          />
                        </div>

                        <div className="grid grid-cols-2 gap-4">
                          <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">Instrument Date</label>
                            <input
                              type="date"
                              value={formData.instrumentDate}
                              onChange={(e) => handleFormChange('instrumentDate', e.target.value)}
                              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                            />
                          </div>
                          <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">Registration Date</label>
                            <input
                              type="date"
                              value={formData.registrationDate}
                              onChange={(e) => handleFormChange('registrationDate', e.target.value)}
                              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                            />
                          </div>
                        </div>

                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">Registration Number</label>
                          <input
                            type="text"
                            value={formData.registrationNumber}
                            onChange={(e) => handleFormChange('registrationNumber', e.target.value)}
                            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                            placeholder="Registry-assigned number"
                          />
                        </div>
                      </div>
                    )}

                    {/* Step 1.5: Search & Select Chargee */}
                    {slideStep === 1.5 && (
                      <div className="space-y-6">
                        <h4 className="text-md font-semibold text-gray-900 mb-4">Select Chargee</h4>
                        
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">
                            Search Global Chargees Database
                          </label>
                          <div className="relative">
                            <Search className="w-5 h-5 text-gray-400 absolute left-3 top-1/2 transform -translate-y-1/2" />
                            <input
                              type="text"
                              value={searchChargeeResults}
                              onChange={(e) => setSearchChargeeResults(e.target.value)}
                              placeholder="Search chargees..."
                              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                            />
                          </div>
                        </div>

                        <div className="space-y-3">
                          {filteredGlobalChargees.map((chargee) => (
                            <div
                              key={chargee.id}
                              onClick={() => handleSelectChargee(chargee)}
                              className="p-4 border border-gray-200 rounded-lg cursor-pointer hover:border-blue-400 hover:bg-blue-50"
                            >
                              <div className="flex items-center space-x-3">
                                <Building2 className="w-8 h-8 text-gray-400" />
                                <div>
                                  <p className="font-medium text-gray-900">{chargee.name}</p>
                                  <p className="text-sm text-gray-600">{chargee.type}</p>
                                </div>
                              </div>
                            </div>
                          ))}
                        </div>

                        <button
                          onClick={handleCreateNewChargee}
                          className="w-full p-4 border-2 border-dashed border-gray-300 rounded-lg text-gray-600 hover:border-blue-400 hover:text-blue-600"
                        >
                          + Create New Chargee
                        </button>

                        {showCreateChargee && (
                          <div className="space-y-4 p-4 border border-gray-200 rounded-lg bg-gray-50">
                            <h5 className="font-medium text-gray-900">Create New Chargee</h5>
                            <div>
                              <label className="block text-sm font-medium text-gray-700 mb-2">Name</label>
                              <input
                                type="text"
                                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                              />
                            </div>
                            <div>
                              <label className="block text-sm font-medium text-gray-700 mb-2">Type</label>
                              <select className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500">
                                <option>Bank</option>
                                <option>Investment Company</option>
                                <option>Private Lender</option>
                                <option>Other</option>
                              </select>
                            </div>
                            <button
                              onClick={handleSaveNewChargee}
                              className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
                            >
                              Save & Select
                            </button>
                          </div>
                        )}
                      </div>
                    )}

                    {/* Step 2: Chargee & Financials */}
                    {slideStep === 2 && (
                      <div className="space-y-4">
                        <h4 className="text-md font-semibold text-gray-900 mb-4">Section 2: Chargee & Financials</h4>
                        
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">Chargee</label>
                          <div className="flex items-center space-x-2">
                            <input
                              type="text"
                              value={formData.chargee}
                              onChange={(e) => handleFormChange('chargee', e.target.value)}
                              className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                            />
                            <button
                              onClick={() => setSlideStep(1.5)}
                              className="px-3 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200"
                            >
                              <Search className="w-4 h-4" />
                            </button>
                          </div>
                        </div>

                        <div className="grid grid-cols-2 gap-4">
                          <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">Total Secured Amount</label>
                            <input
                              type="number"
                              value={formData.totalSecuredAmount}
                              onChange={(e) => handleFormChange('totalSecuredAmount', e.target.value)}
                              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                              placeholder="5000000"
                            />
                          </div>
                          <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">Currency</label>
                            <select
                              value={formData.currency}
                              onChange={(e) => handleFormChange('currency', e.target.value)}
                              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                            >
                              <option value="SGD">SGD</option>
                              <option value="USD">USD</option>
                              <option value="EUR">EUR</option>
                              <option value="GBP">GBP</option>
                            </select>
                          </div>
                        </div>

                        <div className="grid grid-cols-2 gap-4">
                          <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">Interest Rate (Optional)</label>
                            <input
                              type="number"
                              step="0.1"
                              value={formData.interestRate}
                              onChange={(e) => handleFormChange('interestRate', e.target.value)}
                              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                              placeholder="4.5"
                            />
                          </div>
                          <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">Maturity Date (Optional)</label>
                            <input
                              type="date"
                              value={formData.maturityDate}
                              onChange={(e) => handleFormChange('maturityDate', e.target.value)}
                              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                            />
                          </div>
                        </div>
                      </div>
                    )}

                    {/* Step 3: Charged Assets */}
                    {slideStep === 3 && (
                      <div className="space-y-4">
                        <h4 className="text-md font-semibold text-gray-900 mb-4">Section 3: Charged Assets</h4>
                        
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">Property Description</label>
                          <textarea
                            value={formData.propertyDescription}
                            onChange={(e) => handleFormChange('propertyDescription', e.target.value)}
                            rows={4}
                            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                            placeholder="Legal description of the charged property/assets..."
                          />
                        </div>

                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">Link to Specific Assets</label>
                          <p className="text-sm text-gray-600 mb-3">Select assets from the entity's asset register to link to this charge</p>
                          <div className="space-y-2 max-h-48 overflow-y-auto border border-gray-200 rounded-lg p-3">
                            {entityAssets.map((asset) => (
                              <div key={asset.id} className="flex items-center space-x-3">
                                <input
                                  type="checkbox"
                                  id={`asset-${asset.id}`}
                                  checked={formData.linkedAssets.includes(asset.id.toString())}
                                  onChange={() => handleAssetToggle(asset.id.toString())}
                                  className="w-4 h-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
                                />
                                <label htmlFor={`asset-${asset.id}`} className="flex-1 text-sm">
                                  <span className="font-medium">{asset.name}</span>
                                  <span className="text-gray-500 ml-2">({asset.type})</span>
                                </label>
                              </div>
                            ))}
                          </div>
                        </div>
                      </div>
                    )}

                    {/* Step 4: Additional Details */}
                    {slideStep === 4 && (
                      <div className="space-y-4">
                        <h4 className="text-md font-semibold text-gray-900 mb-4">Section 4: Additional Details</h4>
                        
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">Terms & Conditions</label>
                          <textarea
                            value={formData.termsConditions}
                            onChange={(e) => handleFormChange('termsConditions', e.target.value)}
                            rows={4}
                            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                            placeholder="Key terms and conditions of the charge..."
                          />
                        </div>

                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">Chargor</label>
                          <input
                            type="text"
                            value={formData.chargor}
                            onChange={(e) => handleFormChange('chargor', e.target.value)}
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
                            <option value="Satisfied">Satisfied</option>
                          </select>
                        </div>
                      </div>
                    )}

                    {/* Step 5: Supporting Documents */}
                    {slideStep === 5 && (
                      <div className="space-y-4">
                        <h4 className="text-md font-semibold text-gray-900 mb-4">Section 5: Supporting Documents</h4>
                        
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">Upload Charge Instrument</label>
                          <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center">
                            <Upload className="w-8 h-8 text-gray-400 mx-auto mb-2" />
                            <p className="text-gray-600">Upload debenture, mortgage deed, or charge instrument</p>
                            <p className="text-sm text-gray-500 mt-1">PDF, DOC, DOCX up to 10MB</p>
                          </div>
                        </div>

                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">Upload Registration Certificate</label>
                          <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center">
                            <Upload className="w-8 h-8 text-gray-400 mx-auto mb-2" />
                            <p className="text-gray-600">Upload registry certificate or filing confirmation</p>
                            <p className="text-sm text-gray-500 mt-1">PDF, DOC, DOCX up to 10MB</p>
                          </div>
                        </div>

                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">Other Related Documents</label>
                          <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center">
                            <Upload className="w-8 h-8 text-gray-400 mx-auto mb-2" />
                            <p className="text-gray-600">Upload board resolutions, legal opinions, etc.</p>
                            <p className="text-sm text-gray-500 mt-1">PDF, DOC, DOCX up to 10MB</p>
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                )}
              </div>

              {/* Footer */}
              <div className="border-t border-gray-200 p-6">
                <div className="flex justify-between">
                  {slideStep > 1 && (panelType === 'add' || panelType === 'edit') && (
                    <button
                      onClick={handlePrevStep}
                      className="flex items-center space-x-2 px-4 py-2 text-gray-600 border border-gray-300 rounded-lg hover:bg-gray-50"
                    >
                      <ChevronLeft className="w-4 h-4" />
                      <span>Back</span>
                    </button>
                  )}
                  <div className="ml-auto flex space-x-3">
                    <button
                      onClick={() => setShowSlidePanel(false)}
                      className="px-4 py-2 text-gray-600 border border-gray-300 rounded-lg hover:bg-gray-50"
                    >
                      Cancel
                    </button>
                    {(panelType === 'add' || panelType === 'edit') && slideStep < 5 ? (
                      <button
                        onClick={handleNextStep}
                        className="flex items-center space-x-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
                      >
                        <span>Next</span>
                        <ChevronRight className="w-4 h-4" />
                      </button>
                    ) : (
                      <button
                        onClick={handleSave}
                        className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
                      >
                        {panelType === 'satisfy' ? 'Record Satisfaction' : 'Save Charge'}
                      </button>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Document Viewer Modal */}
      {showDocumentViewer && selectedCharge && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg shadow-xl max-w-4xl w-full mx-4 max-h-[90vh] overflow-hidden">
            <div className="flex items-center justify-between p-6 border-b border-gray-200">
              <h3 className="text-lg font-semibold text-gray-900">
                Documents - {selectedCharge.referenceNumber}
              </h3>
              <button
                onClick={() => setShowDocumentViewer(false)}
                className="p-2 text-gray-400 hover:text-gray-600"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            
            <div className="p-6 max-h-96 overflow-auto">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {chargeDocuments.map((doc) => (
                  <div key={doc.id} className="border border-gray-200 rounded-lg p-4 hover:bg-gray-50">
                    <div className="flex items-start space-x-3">
                      <FileText className="w-8 h-8 text-blue-600 mt-1" />
                      <div className="flex-1">
                        <h4 className="font-medium text-gray-900">{doc.name}</h4>
                        <p className="text-sm text-gray-600">{doc.category}</p>
                        <p className="text-xs text-gray-500 mt-1">Uploaded: {doc.uploadDate}</p>
                        <div className="flex space-x-2 mt-2">
                          <button className="text-blue-600 hover:text-blue-800 text-sm">View</button>
                          <button className="text-green-600 hover:text-green-800 text-sm">Download</button>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default EntityDetailPageCharges;