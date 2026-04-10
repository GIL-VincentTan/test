import React, { useState } from 'react';
import { 
  Plus, 
  Search, 
  Eye, 
  RefreshCw, 
  Upload, 
  FileText, 
  CheckCircle, 
  Clock, 
  XCircle, 
  X, 
  ChevronLeft, 
  ChevronRight,
  User,
  Building2
} from 'lucide-react';

interface MasterFileDetailAEOIDueDiligenceProps {
  masterFileId: number | string;
  reportingYear: string;
}

const MasterFileDetailAEOIDueDiligence: React.FC<MasterFileDetailAEOIDueDiligenceProps> = ({ 
  masterFileId, 
  reportingYear 
}) => {
  const [filters, setFilters] = useState({
    status: 'All',
    formType: 'All',
    search: ''
  });
  const [showSlidePanel, setShowSlidePanel] = useState(false);
  const [panelType, setPanelType] = useState<'collect' | 'view' | 'revalidate' | null>(null);
  const [slideStep, setSlideStep] = useState(1);
  const [selectedRecord, setSelectedRecord] = useState<any>(null);
  const [searchResults, setSearchResults] = useState('');
  const [selectedAccountHolder, setSelectedAccountHolder] = useState<any>(null);
  const [formData, setFormData] = useState({
    formType: '',
    accountHolder: '',
    taxJurisdictions: [] as string[],
    tins: [] as string[],
    dateCollected: new Date().toISOString().split('T')[0],
    validityPeriod: '3'
  });

  // Mock self-certification data
  const selfCertifications = [
    {
      id: 1,
      formType: 'CRS Self-Certification',
      accountHolder: 'John Anderson',
      taxJurisdictions: ['Singapore', 'United States'],
      tins: ['S1234567A', '123-45-6789'],
      dateCollected: '15/03/2024',
      validityStatus: 'Valid',
      expiryDate: '15/03/2027'
    },
    {
      id: 2,
      formType: 'FATCA W-8BEN-E',
      accountHolder: 'Global Investment Trust',
      taxJurisdictions: ['British Virgin Islands'],
      tins: ['BVI123456'],
      dateCollected: '22/08/2023',
      validityStatus: 'Valid',
      expiryDate: '22/08/2026'
    },
    {
      id: 3,
      formType: 'CRS Self-Certification',
      accountHolder: 'Michael Wong',
      taxJurisdictions: ['Malaysia'],
      tins: ['MY987654321'],
      dateCollected: '10/01/2022',
      validityStatus: 'Expired',
      expiryDate: '10/01/2025'
    },
    {
      id: 4,
      formType: 'FATCA W-9',
      accountHolder: 'Alpha Beta Partnership',
      taxJurisdictions: ['United States'],
      tins: ['12-3456789'],
      dateCollected: '05/06/2024',
      validityStatus: 'Valid',
      expiryDate: '05/06/2027'
    }
  ];

  // Mock master files for account holder selection
  const masterFiles = [
    { id: 1, name: 'John Anderson', type: 'Individual', jurisdiction: 'Singapore' },
    { id: 2, name: 'Global Investment Trust', type: 'Trust', jurisdiction: 'British Virgin Islands' },
    { id: 3, name: 'Michael Wong', type: 'Individual', jurisdiction: 'Malaysia' },
    { id: 4, name: 'TechCorp Holdings Ltd', type: 'Company', jurisdiction: 'Singapore' }
  ];

  const handleOpenPanel = (type: 'collect' | 'view' | 'revalidate', record?: any) => {
    setPanelType(type);
    setSelectedRecord(record || null);
    setShowSlidePanel(true);
    setSlideStep(1);
    setSearchResults('');
    setSelectedAccountHolder(null);
    
    if (type === 'collect') {
      setFormData({
        formType: '',
        accountHolder: '',
        taxJurisdictions: [],
        tins: [],
        dateCollected: new Date().toISOString().split('T')[0],
        validityPeriod: '3'
      });
    }
  };

  const handleSelectAccountHolder = (holder: any) => {
    setSelectedAccountHolder(holder);
    setFormData(prev => ({ ...prev, accountHolder: holder.name }));
    setSlideStep(2);
  };

  const handleFormTypeSelection = (formType: string) => {
    setFormData(prev => ({ ...prev, formType }));
    setSlideStep(3);
  };

  const handleSave = () => {
    console.log('Saving self-certification:', formData);
    setShowSlidePanel(false);
  };

  const getStatusIcon = (status: string) => {
    switch (status.toLowerCase()) {
      case 'valid':
        return <CheckCircle className="w-4 h-4 text-green-600" />;
      case 'expired':
        return <XCircle className="w-4 h-4 text-red-600" />;
      case 'invalid':
        return <XCircle className="w-4 h-4 text-red-600" />;
      default:
        return <Clock className="w-4 h-4 text-gray-400" />;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status.toLowerCase()) {
      case 'valid':
        return 'bg-green-100 text-green-800';
      case 'expired':
      case 'invalid':
        return 'bg-red-100 text-red-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const getTypeIcon = (type: string) => {
    return type === 'Individual' ? <User className="w-4 h-4" /> : <Building2 className="w-4 h-4" />;
  };

  const filteredSelfCertifications = selfCertifications.filter(cert => {
    const matchesStatus = filters.status === 'All' || cert.validityStatus === filters.status;
    const matchesFormType = filters.formType === 'All' || cert.formType.includes(filters.formType);
    const matchesSearch = filters.search === '' || 
      cert.accountHolder.toLowerCase().includes(filters.search.toLowerCase()) ||
      cert.taxJurisdictions.some(j => j.toLowerCase().includes(filters.search.toLowerCase()));
    return matchesStatus && matchesFormType && matchesSearch;
  });

  const filteredMasterFiles = masterFiles.filter(file =>
    file.name.toLowerCase().includes(searchResults.toLowerCase())
  );

  return (
    <div className="space-y-6">
      {/* Filters and Actions */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between space-y-4 lg:space-y-0">
          <div className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-4 flex-1">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Status</label>
              <select
                value={filters.status}
                onChange={(e) => setFilters(prev => ({ ...prev, status: e.target.value }))}
                className="px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option>All</option>
                <option>Valid</option>
                <option>Expired</option>
                <option>Invalid</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Form Type</label>
              <select
                value={filters.formType}
                onChange={(e) => setFilters(prev => ({ ...prev, formType: e.target.value }))}
                className="px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option>All</option>
                <option>CRS</option>
                <option>FATCA</option>
              </select>
            </div>
            <div className="flex-1 max-w-md">
              <label className="block text-sm font-medium text-gray-700 mb-1">Search</label>
              <div className="relative">
                <Search className="w-5 h-5 text-gray-400 absolute left-3 top-1/2 transform -translate-y-1/2" />
                <input
                  type="text"
                  placeholder="Search by account holder or jurisdiction"
                  value={filters.search}
                  onChange={(e) => setFilters(prev => ({ ...prev, search: e.target.value }))}
                  className="pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 w-full"
                />
              </div>
            </div>
          </div>
          <button
            onClick={() => handleOpenPanel('collect')}
            className="flex items-center space-x-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
          >
            <Plus className="w-4 h-4" />
            <span>Collect New Self-Certification</span>
          </button>
        </div>
      </div>

      {/* Self-Certification Forms */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200">
        <div className="p-6 border-b border-gray-200">
          <h4 className="text-lg font-semibold text-gray-900">Self-Certification Forms</h4>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Form Type</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Account Holder</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Tax Jurisdictions</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">TINs</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Date Collected</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Validity Status</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Expiry Date</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {filteredSelfCertifications.map((cert) => (
                <tr key={cert.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4 text-sm font-medium text-gray-900">{cert.formType}</td>
                  <td className="px-6 py-4 text-sm text-blue-600 hover:text-blue-800 cursor-pointer">
                    {cert.accountHolder}
                  </td>
                  <td className="px-6 py-4 text-sm text-gray-900">
                    {cert.taxJurisdictions.join(', ')}
                  </td>
                  <td className="px-6 py-4 text-sm font-mono text-gray-900">
                    {cert.tins.join(', ')}
                  </td>
                  <td className="px-6 py-4 text-sm text-gray-900">{cert.dateCollected}</td>
                  <td className="px-6 py-4">
                    <div className="flex items-center space-x-2">
                      {getStatusIcon(cert.validityStatus)}
                      <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(cert.validityStatus)}`}>
                        {cert.validityStatus}
                      </span>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-sm text-gray-900">{cert.expiryDate}</td>
                  <td className="px-6 py-4">
                    <div className="flex space-x-2">
                      <button 
                        onClick={() => handleOpenPanel('view', cert)}
                        className="text-blue-600 hover:text-blue-800 transition-colors" 
                        title="View"
                      >
                        <Eye className="w-4 h-4" />
                      </button>
                      <button 
                        onClick={() => handleOpenPanel('revalidate', cert)}
                        className="text-green-600 hover:text-green-800 transition-colors" 
                        title="Revalidate"
                      >
                        <RefreshCw className="w-4 h-4" />
                      </button>
                      <button 
                        className="text-purple-600 hover:text-purple-800 transition-colors" 
                        title="Upload New"
                      >
                        <Upload className="w-4 h-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Document Repository */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200">
        <div className="p-6 border-b border-gray-200">
          <h4 className="text-lg font-semibold text-gray-900">Document Repository</h4>
        </div>
        <div className="p-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="border border-gray-200 rounded-lg p-4 hover:bg-gray-50 cursor-pointer transition-colors">
              <div className="flex items-center space-x-3 mb-2">
                <FileText className="w-5 h-5 text-blue-600" />
                <span className="font-medium text-gray-900">CRS Forms</span>
              </div>
              <p className="text-sm text-gray-600">24 documents</p>
              <p className="text-xs text-gray-500 mt-1">Last updated: 2 days ago</p>
            </div>
            <div className="border border-gray-200 rounded-lg p-4 hover:bg-gray-50 cursor-pointer transition-colors">
              <div className="flex items-center space-x-3 mb-2">
                <FileText className="w-5 h-5 text-green-600" />
                <span className="font-medium text-gray-900">FATCA Forms</span>
              </div>
              <p className="text-sm text-gray-600">18 documents</p>
              <p className="text-xs text-gray-500 mt-1">Last updated: 1 week ago</p>
            </div>
            <div className="border border-gray-200 rounded-lg p-4 hover:bg-gray-50 cursor-pointer transition-colors">
              <div className="flex items-center space-x-3 mb-2">
                <FileText className="w-5 h-5 text-purple-600" />
                <span className="font-medium text-gray-900">Supporting Docs</span>
              </div>
              <p className="text-sm text-gray-600">42 documents</p>
              <p className="text-xs text-gray-500 mt-1">Passports, proof of address</p>
            </div>
            <div className="border border-gray-200 rounded-lg p-4 hover:bg-gray-50 cursor-pointer transition-colors">
              <div className="flex items-center space-x-3 mb-2">
                <FileText className="w-5 h-5 text-orange-600" />
                <span className="font-medium text-gray-900">Review Notes</span>
              </div>
              <p className="text-sm text-gray-600">12 documents</p>
              <p className="text-xs text-gray-500 mt-1">Internal compliance notes</p>
            </div>
          </div>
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
                  {panelType === 'collect' ? 'Collect Self-Certification' :
                   panelType === 'view' ? 'View Self-Certification' :
                   'Revalidate Self-Certification'}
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
                {panelType === 'collect' && (
                  <div className="space-y-6">
                    <div className="bg-green-50 border border-green-200 rounded-lg p-4">
                      <h4 className="font-medium text-green-800 mb-2">Self-Certification Collection</h4>
                      <p className="text-sm text-green-700">
                        Collect and validate self-certification forms from account holders.
                      </p>
                    </div>

                    {slideStep === 1 && (
                      <div className="space-y-4">
                        <h4 className="font-medium text-gray-900">Step 1: Select Account Holder</h4>
                        <div className="relative">
                          <Search className="w-5 h-5 text-gray-400 absolute left-3 top-1/2 transform -translate-y-1/2" />
                          <input
                            type="text"
                            value={searchResults}
                            onChange={(e) => setSearchResults(e.target.value)}
                            placeholder="Search master files..."
                            className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                          />
                        </div>
                        
                        <div className="space-y-3">
                          {filteredMasterFiles.map((file) => (
                            <div
                              key={file.id}
                              onClick={() => handleSelectAccountHolder(file)}
                              className="p-4 border border-gray-200 rounded-lg cursor-pointer hover:border-blue-400 hover:bg-blue-50 transition-colors"
                            >
                              <div className="flex items-center space-x-3">
                                {getTypeIcon(file.type)}
                                <div>
                                  <p className="font-medium text-gray-900">{file.name}</p>
                                  <p className="text-sm text-gray-600">{file.type} • {file.jurisdiction}</p>
                                </div>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}

                    {slideStep === 2 && (
                      <div className="space-y-4">
                        <h4 className="font-medium text-gray-900">Step 2: Choose Form Type</h4>
                        <p className="text-sm text-gray-600 mb-4">
                          Selected Account Holder: <span className="font-medium">{selectedAccountHolder?.name}</span>
                        </p>
                        <div className="space-y-3">
                          <div 
                            onClick={() => handleFormTypeSelection('CRS Self-Certification (Individual)')}
                            className="p-4 border border-gray-200 rounded-lg cursor-pointer hover:border-blue-400 hover:bg-blue-50 transition-colors"
                          >
                            <div className="flex items-center space-x-3">
                              <User className="w-6 h-6 text-blue-600" />
                              <div>
                                <span className="font-medium">CRS Self-Certification (Individual)</span>
                                <p className="text-sm text-gray-600">For individual account holders</p>
                              </div>
                            </div>
                          </div>
                          <div 
                            onClick={() => handleFormTypeSelection('CRS Self-Certification (Entity)')}
                            className="p-4 border border-gray-200 rounded-lg cursor-pointer hover:border-blue-400 hover:bg-blue-50 transition-colors"
                          >
                            <div className="flex items-center space-x-3">
                              <Building2 className="w-6 h-6 text-green-600" />
                              <div>
                                <span className="font-medium">CRS Self-Certification (Entity)</span>
                                <p className="text-sm text-gray-600">For corporate account holders</p>
                              </div>
                            </div>
                          </div>
                          <div 
                            onClick={() => handleFormTypeSelection('FATCA W-8BEN-E')}
                            className="p-4 border border-gray-200 rounded-lg cursor-pointer hover:border-blue-400 hover:bg-blue-50 transition-colors"
                          >
                            <div className="flex items-center space-x-3">
                              <FileText className="w-6 h-6 text-purple-600" />
                              <div>
                                <span className="font-medium">FATCA W-8BEN-E</span>
                                <p className="text-sm text-gray-600">For non-US entities</p>
                              </div>
                            </div>
                          </div>
                          <div 
                            onClick={() => handleFormTypeSelection('FATCA W-9')}
                            className="p-4 border border-gray-200 rounded-lg cursor-pointer hover:border-blue-400 hover:bg-blue-50 transition-colors"
                          >
                            <div className="flex items-center space-x-3">
                              <FileText className="w-6 h-6 text-red-600" />
                              <div>
                                <span className="font-medium">FATCA W-9</span>
                                <p className="text-sm text-gray-600">For US persons</p>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    )}

                    {slideStep === 3 && (
                      <div className="space-y-4">
                        <h4 className="font-medium text-gray-900">Step 3: Form Configuration</h4>
                        <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-4">
                          <p className="text-sm text-blue-700">
                            <span className="font-medium">Account Holder:</span> {selectedAccountHolder?.name}<br />
                            <span className="font-medium">Form Type:</span> {formData.formType}
                          </p>
                        </div>

                        <div className="space-y-4">
                          <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">Date Collected</label>
                            <input
                              type="date"
                              value={formData.dateCollected}
                              onChange={(e) => setFormData(prev => ({ ...prev, dateCollected: e.target.value }))}
                              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                            />
                          </div>
                          <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">Validity Period (Years)</label>
                            <select
                              value={formData.validityPeriod}
                              onChange={(e) => setFormData(prev => ({ ...prev, validityPeriod: e.target.value }))}
                              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                            >
                              <option value="1">1 Year</option>
                              <option value="3">3 Years</option>
                              <option value="5">5 Years</option>
                              <option value="indefinite">Indefinite</option>
                            </select>
                          </div>
                          <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">Upload Signed Form</label>
                            <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center">
                              <Upload className="w-8 h-8 text-gray-400 mx-auto mb-2" />
                              <p className="text-gray-600">Upload completed and signed self-certification form</p>
                              <p className="text-sm text-gray-500 mt-1">PDF, DOC, DOCX up to 10MB</p>
                            </div>
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                )}

                {panelType === 'view' && selectedRecord && (
                  <div className="space-y-6">
                    <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                      <h4 className="font-medium text-blue-800 mb-2">Self-Certification Details</h4>
                      <p className="text-sm text-blue-700">
                        Viewing details for {selectedRecord.accountHolder}
                      </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div>
                        <h5 className="font-medium text-gray-900 mb-3">Form Information</h5>
                        <div className="space-y-2 text-sm">
                          <div><span className="font-medium">Form Type:</span> {selectedRecord.formType}</div>
                          <div><span className="font-medium">Date Collected:</span> {selectedRecord.dateCollected}</div>
                          <div><span className="font-medium">Expiry Date:</span> {selectedRecord.expiryDate}</div>
                          <div className="flex items-center space-x-2">
                            <span className="font-medium">Status:</span>
                            {getStatusIcon(selectedRecord.validityStatus)}
                            <span>{selectedRecord.validityStatus}</span>
                          </div>
                        </div>
                      </div>
                      <div>
                        <h5 className="font-medium text-gray-900 mb-3">Tax Information</h5>
                        <div className="space-y-2 text-sm">
                          <div>
                            <span className="font-medium">Tax Jurisdictions:</span>
                            <div className="mt-1">
                              {selectedRecord.taxJurisdictions.map((jurisdiction: string, index: number) => (
                                <span key={index} className="inline-block bg-blue-100 text-blue-800 text-xs px-2 py-1 rounded-full mr-1 mb-1">
                                  {jurisdiction}
                                </span>
                              ))}
                            </div>
                          </div>
                          <div>
                            <span className="font-medium">Tax Identification Numbers:</span>
                            <div className="mt-1 font-mono text-xs">
                              {selectedRecord.tins.map((tin: string, index: number) => (
                                <div key={index}>{tin}</div>
                              ))}
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {panelType === 'revalidate' && selectedRecord && (
                  <div className="space-y-6">
                    <div className="bg-orange-50 border border-orange-200 rounded-lg p-4">
                      <h4 className="font-medium text-orange-800 mb-2">Revalidate Self-Certification</h4>
                      <p className="text-sm text-orange-700">
                        Update or confirm the validity of the self-certification for {selectedRecord.accountHolder}
                      </p>
                    </div>

                    <div className="space-y-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Revalidation Date</label>
                        <input
                          type="date"
                          defaultValue={new Date().toISOString().split('T')[0]}
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Revalidation Method</label>
                        <select className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500">
                          <option>New Form Submission</option>
                          <option>Email Confirmation</option>
                          <option>Phone Verification</option>
                          <option>Document Review</option>
                        </select>
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Notes</label>
                        <textarea
                          rows={3}
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                          placeholder="Notes about the revalidation process..."
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Upload Supporting Documents</label>
                        <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center">
                          <Upload className="w-8 h-8 text-gray-400 mx-auto mb-2" />
                          <p className="text-gray-600">Upload updated forms or supporting documents</p>
                          <p className="text-sm text-gray-500 mt-1">PDF, DOC, DOCX up to 10MB</p>
                        </div>
                      </div>
                    </div>
                  </div>
                )}
              </div>

              {/* Footer */}
              <div className="border-t border-gray-200 p-6">
                <div className="flex justify-between">
                  {slideStep > 1 && panelType === 'collect' && (
                    <button
                      onClick={() => setSlideStep(slideStep - 1)}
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
                    <button
                      onClick={() => {
                        if (panelType === 'collect' && slideStep < 3) {
                          setSlideStep(slideStep + 1);
                        } else {
                          handleSave();
                        }
                      }}
                      className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
                    >
                      {panelType === 'collect' && slideStep < 3 ? 'Next' : 
                       panelType === 'revalidate' ? 'Save Revalidation' : 'Save'}
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default MasterFileDetailAEOIDueDiligence;