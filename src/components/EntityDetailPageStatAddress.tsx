import React, { useState } from 'react';
import { 
  MapPin, 
  Plus, 
  ExternalLink, 
  X, 
  Search, 
  Filter,
  Download,
  ChevronLeft,
  ChevronRight
} from 'lucide-react';

interface EntityDetailPageStatAddressProps {
  entityId: string | number;
}

const EntityDetailPageStatAddress: React.FC<EntityDetailPageStatAddressProps> = ({ entityId }) => {
  const [showAddressHistory, setShowAddressHistory] = useState(false);
  const [showSlidePanel, setShowSlidePanel] = useState(false);
  const [showUnlinkModal, setShowUnlinkModal] = useState(false);
  const [unlinkingAddress, setUnlinkingAddress] = useState<any>(null);
  const [slideStep, setSlideStep] = useState(1);
  const [searchTerm, setSearchTerm] = useState('');
  const [showCreateForm, setShowCreateForm] = useState(false);
  const [selectedAddress, setSelectedAddress] = useState<any>(null);
  const [linkConfig, setLinkConfig] = useState({
    addressType: '',
    effectiveDate: '',
    reason: ''
  });
  const [selectedForms, setSelectedForms] = useState<string[]>([]);
  const [historyFilters, setHistoryFilters] = useState({
    addressType: 'All Types',
    dateRange: 'All Time'
  });

  // Mock data for addresses
  const addresses = [
    {
      id: 1,
      type: 'Registered Office',
      address: '123 Marina Bay Street\nLevel 15, Tower A\nSingapore 018936',
      status: 'Active',
      effectiveDate: '15/03/2020',
      usageCount: 12
    },
    {
      id: 2,
      type: 'Principal Place of Business',
      address: '456 Orchard Road\nSuite 20-01\nSingapore 238883',
      status: 'Active',
      effectiveDate: '22/08/2019',
      usageCount: 8
    },
    {
      id: 3,
      type: 'Minute Book',
      address: '789 Raffles Place\nLevel 30\nSingapore 048619',
      status: 'Pending',
      effectiveDate: '10/11/2021',
      usageCount: 3
    }
  ];

  // Mock data for address history
  const addressHistory = [
    {
      id: 1,
      addressType: 'Registered Office',
      fullAddress: '123 Marina Bay Street, Level 15, Tower A, Singapore 018936',
      effectivePeriod: '15/03/2020 → Current',
      changedBy: 'John Doe',
      reason: 'Office relocation',
      linkedFiling: 'Form NNC1 - Change of Registered Office',
      supportingDocument: 'Board Resolution 2020-03-001'
    },
    {
      id: 2,
      addressType: 'Principal Place of Business',
      fullAddress: '456 Orchard Road, Suite 20-01, Singapore 238883',
      effectivePeriod: '22/08/2019 → Current',
      changedBy: 'Jane Smith',
      reason: 'Business expansion',
      linkedFiling: 'Form NNC2 - Change of Principal Place',
      supportingDocument: 'Lease Agreement 2019-08-001'
    },
    {
      id: 3,
      addressType: 'Registered Office',
      fullAddress: '100 Cecil Street, Level 10, Singapore 069532',
      effectivePeriod: '01/01/2018 → 14/03/2020',
      changedBy: 'Mike Johnson',
      reason: 'Initial incorporation address',
      linkedFiling: 'Form BIZFILE+ - Incorporation',
      supportingDocument: 'Incorporation Documents'
    }
  ];

  // Mock data for global address book
  const globalAddresses = [
    {
      id: 1,
      address: '123 Marina Bay Street, Level 15, Tower A, Singapore 018936',
      usageCount: 12
    },
    {
      id: 2,
      address: '456 Orchard Road, Suite 20-01, Singapore 238883',
      usageCount: 8
    },
    {
      id: 3,
      address: '789 Raffles Place, Level 30, Singapore 048619',
      usageCount: 3
    },
    {
      id: 4,
      address: '1 Raffles Quay, North Tower, Level 40, Singapore 048583',
      usageCount: 15
    },
    {
      id: 5,
      address: '50 Collyer Quay, OUE Bayfront, Level 18, Singapore 049321',
      usageCount: 6
    }
  ];

  const handleUnlink = (address: any) => {
    setUnlinkingAddress(address);
    setShowUnlinkModal(true);
  };

  const confirmUnlink = () => {
    // Handle unlink logic here
    console.log('Unlinking address:', unlinkingAddress);
    setShowUnlinkModal(false);
    setUnlinkingAddress(null);
  };

  const handleAddAddress = () => {
    setShowSlidePanel(true);
    setSlideStep(1);
    setSearchTerm('');
    setShowCreateForm(false);
    setSelectedAddress(null);
    setLinkConfig({ addressType: '', effectiveDate: '', reason: '' });
    setSelectedForms([]);
  };

  const handleChangeAddress = (address: any) => {
    setShowSlidePanel(true);
    setSlideStep(1);
    setSearchTerm('');
    setShowCreateForm(false);
    setSelectedAddress(null);
    setLinkConfig({ addressType: address.type, effectiveDate: '', reason: '' });
    setSelectedForms([]);
  };

  const handleSelectAddress = (address: any) => {
    setSelectedAddress(address);
    setSlideStep(3);
  };

  const handleCreateNewAddress = () => {
    setShowCreateForm(true);
    setSlideStep(2);
  };

  const handleSaveNewAddress = () => {
    // Logic to save new address to global book
    setShowCreateForm(false);
    setSlideStep(3);
  };

  const handleConfigureLink = () => {
    // Check if replacing existing address of same type
    const existingAddress = addresses.find(addr => addr.type === linkConfig.addressType);
    if (existingAddress) {
      setSlideStep(4);
    } else {
      handleFinalLink();
    }
  };

  const handleFinalLink = () => {
    // Handle final linking logic
    console.log('Linking address with config:', linkConfig);
    console.log('Selected forms:', selectedForms);
    setShowSlidePanel(false);
  };

  const handleFormToggle = (formId: string) => {
    setSelectedForms(prev => 
      prev.includes(formId) 
        ? prev.filter(id => id !== formId)
        : [...prev, formId]
    );
  };

  const filteredGlobalAddresses = globalAddresses.filter(addr =>
    addr.address.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const filteredHistory = addressHistory.filter(item => {
    const matchesType = historyFilters.addressType === 'All Types' || item.addressType === historyFilters.addressType;
    return matchesType;
  });

  return (
    <div className="space-y-6">
      {/* Header with View Full History Button */}
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-semibold text-gray-900">Statutory Addresses</h3>
        <button
          onClick={() => setShowAddressHistory(true)}
          className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
        >
          View Full History
        </button>
      </div>

      {/* Address Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {addresses.map((address) => (
          <div key={address.id} className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
            <div className="flex items-start justify-between mb-4">
              <div className="flex items-center space-x-2">
                <MapPin className="w-5 h-5 text-blue-600" />
                <h4 className="font-semibold text-gray-900">{address.type}</h4>
              </div>
              <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                address.status === 'Active' ? 'bg-green-100 text-green-800' : 'bg-yellow-100 text-yellow-800'
              }`}>
                {address.status}
              </span>
            </div>
            
            <div className="mb-4">
              <p className="text-gray-900 whitespace-pre-line text-sm">
                {address.address}
              </p>
            </div>
            
            <div className="mb-4 text-sm text-gray-600">
              <p>Effective: {address.effectiveDate}</p>
              <p>Used by {address.usageCount} entities</p>
            </div>
            
            <div className="flex space-x-2">
              <button
                onClick={() => handleChangeAddress(address)}
                className="flex-1 px-3 py-2 bg-blue-600 text-white text-sm rounded-lg hover:bg-blue-700 transition-colors"
              >
                Change
              </button>
              <button
                onClick={() => handleUnlink(address)}
                className="flex-1 px-3 py-2 bg-red-600 text-white text-sm rounded-lg hover:bg-red-700 transition-colors"
              >
                Unlink
              </button>
            </div>
          </div>
        ))}
        
        {/* Add Address Card */}
        <div 
          onClick={handleAddAddress}
          className="bg-white rounded-lg shadow-sm border-2 border-dashed border-gray-300 p-6 flex flex-col items-center justify-center cursor-pointer hover:border-blue-400 hover:bg-blue-50 transition-colors"
        >
          <Plus className="w-8 h-8 text-gray-400 mb-2" />
          <p className="text-gray-600 font-medium">Add Address</p>
        </div>
      </div>

      {/* Address History Modal */}
      {showAddressHistory && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg shadow-xl max-w-6xl w-full mx-4 max-h-[90vh] overflow-hidden">
            <div className="flex items-center justify-between p-6 border-b border-gray-200">
              <h3 className="text-lg font-semibold text-gray-900">Address History</h3>
              <button
                onClick={() => setShowAddressHistory(false)}
                className="p-2 text-gray-400 hover:text-gray-600 transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            
            {/* Filters */}
            <div className="p-6 border-b border-gray-200 bg-gray-50">
              <div className="flex flex-wrap gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Address Type</label>
                  <select
                    value={historyFilters.addressType}
                    onChange={(e) => setHistoryFilters(prev => ({ ...prev, addressType: e.target.value }))}
                    className="px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  >
                    <option>All Types</option>
                    <option>Registered Office</option>
                    <option>Principal Place of Business</option>
                    <option>Minute Book</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Date Range</label>
                  <select
                    value={historyFilters.dateRange}
                    onChange={(e) => setHistoryFilters(prev => ({ ...prev, dateRange: e.target.value }))}
                    className="px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  >
                    <option>All Time</option>
                    <option>Last 30 Days</option>
                    <option>Last 90 Days</option>
                    <option>Last Year</option>
                  </select>
                </div>
                <div className="flex items-end">
                  <button className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors flex items-center space-x-2">
                    <Download className="w-4 h-4" />
                    <span>Export PDF</span>
                  </button>
                </div>
              </div>
            </div>
            
            {/* History Table */}
            <div className="overflow-auto max-h-96">
              <table className="w-full">
                <thead className="bg-gray-50 sticky top-0">
                  <tr>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Address Type</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Full Address</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Effective Period</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Changed By</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Reason</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Linked Filing</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Supporting Document</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200">
                  {filteredHistory.map((item) => (
                    <tr key={item.id} className="hover:bg-gray-50">
                      <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                        {item.addressType}
                      </td>
                      <td className="px-6 py-4 text-sm text-gray-900 max-w-xs">
                        {item.fullAddress}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                        {item.effectivePeriod}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                        {item.changedBy}
                      </td>
                      <td className="px-6 py-4 text-sm text-gray-900">
                        {item.reason}
                      </td>
                      <td className="px-6 py-4 text-sm text-blue-600 hover:text-blue-800">
                        <a href="#" className="flex items-center space-x-1">
                          <span>{item.linkedFiling}</span>
                          <ExternalLink className="w-3 h-3" />
                        </a>
                      </td>
                      <td className="px-6 py-4 text-sm text-blue-600 hover:text-blue-800">
                        <a href="#" className="flex items-center space-x-1">
                          <span>{item.supportingDocument}</span>
                          <ExternalLink className="w-3 h-3" />
                        </a>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* Slide-in Panel */}
      {showSlidePanel && (
        <div className="fixed inset-0 bg-black bg-opacity-50 z-50">
          <div className="absolute right-0 top-0 h-full w-full max-w-2xl bg-white shadow-xl transform transition-transform duration-300 ease-in-out">
            <div className="flex flex-col h-full">
              {/* Header */}
              <div className="flex items-center justify-between p-6 border-b border-gray-200">
                <h3 className="text-lg font-semibold text-gray-900">
                  {slideStep === 1 ? 'Search & Select Address' :
                   slideStep === 2 ? 'Create New Address' :
                   slideStep === 3 ? 'Configure Link' :
                   'Required Compliance Actions'}
                </h3>
                <button
                  onClick={() => setShowSlidePanel(false)}
                  className="p-2 text-gray-400 hover:text-gray-600 transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Content */}
              <div className="flex-1 overflow-auto p-6">
                {/* Step 1: Search & Select */}
                {slideStep === 1 && (
                  <div className="space-y-6">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Search Global Address Book
                      </label>
                      <div className="relative">
                        <Search className="w-5 h-5 text-gray-400 absolute left-3 top-1/2 transform -translate-y-1/2" />
                        <input
                          type="text"
                          value={searchTerm}
                          onChange={(e) => setSearchTerm(e.target.value)}
                          placeholder="Search addresses..."
                          className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                        />
                      </div>
                    </div>

                    <div className="space-y-3">
                      {filteredGlobalAddresses.map((address) => (
                        <div
                          key={address.id}
                          onClick={() => handleSelectAddress(address)}
                          className="p-4 border border-gray-200 rounded-lg cursor-pointer hover:border-blue-400 hover:bg-blue-50 transition-colors"
                        >
                          <p className="text-gray-900 font-medium">{address.address}</p>
                          <p className="text-sm text-gray-600 mt-1">Used by {address.usageCount} entities</p>
                        </div>
                      ))}
                    </div>

                    <button
                      onClick={handleCreateNewAddress}
                      className="w-full p-4 border-2 border-dashed border-gray-300 rounded-lg text-gray-600 hover:border-blue-400 hover:text-blue-600 transition-colors"
                    >
                      + Create New Address Card
                    </button>
                  </div>
                )}

                {/* Step 2: Create New Address */}
                {slideStep === 2 && showCreateForm && (
                  <div className="space-y-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Address Line 1</label>
                      <input
                        type="text"
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Address Line 2</label>
                      <input
                        type="text"
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Address Line 3</label>
                      <input
                        type="text"
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                      />
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">City</label>
                        <input
                          type="text"
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">State</label>
                        <input
                          type="text"
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                        />
                      </div>
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Country</label>
                        <select className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500">
                          <option>Singapore</option>
                          <option>Malaysia</option>
                          <option>Hong Kong</option>
                        </select>
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Postal Code</label>
                        <input
                          type="text"
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                        />
                      </div>
                    </div>
                  </div>
                )}

                {/* Step 3: Configure Link */}
                {slideStep === 3 && (
                  <div className="space-y-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Address Type</label>
                      <select
                        value={linkConfig.addressType}
                        onChange={(e) => setLinkConfig(prev => ({ ...prev, addressType: e.target.value }))}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                      >
                        <option value="">Select address type</option>
                        <option value="Registered Office">Registered Office</option>
                        <option value="Principal Place of Business">Principal Place of Business</option>
                        <option value="Minute Book">Minute Book</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Effective Date</label>
                      <input
                        type="date"
                        value={linkConfig.effectiveDate}
                        onChange={(e) => setLinkConfig(prev => ({ ...prev, effectiveDate: e.target.value }))}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Reason for Change</label>
                      <textarea
                        value={linkConfig.reason}
                        onChange={(e) => setLinkConfig(prev => ({ ...prev, reason: e.target.value }))}
                        rows={3}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                      />
                    </div>
                  </div>
                )}

                {/* Step 4: Form Generation */}
                {slideStep === 4 && (
                  <div className="space-y-4">
                    <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
                      <h4 className="font-medium text-yellow-800 mb-2">Required Compliance Actions</h4>
                      <p className="text-sm text-yellow-700">
                        Replacing an existing address of the same type may require statutory filings in the relevant jurisdiction.
                      </p>
                    </div>

                    <div className="space-y-3">
                      <div className="flex items-center space-x-3">
                        <input
                          type="checkbox"
                          id="form-nnc1"
                          checked={selectedForms.includes('nnc1')}
                          onChange={() => handleFormToggle('nnc1')}
                          className="w-4 h-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
                        />
                        <label htmlFor="form-nnc1" className="text-sm font-medium text-gray-900">
                          Form NNC1 - Change of Registered Office
                        </label>
                      </div>
                      <div className="flex items-center space-x-3">
                        <input
                          type="checkbox"
                          id="form-nnc2"
                          checked={selectedForms.includes('nnc2')}
                          onChange={() => handleFormToggle('nnc2')}
                          className="w-4 h-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
                        />
                        <label htmlFor="form-nnc2" className="text-sm font-medium text-gray-900">
                          Form NNC2 - Change of Principal Place of Business
                        </label>
                      </div>
                    </div>
                  </div>
                )}
              </div>

              {/* Footer */}
              <div className="border-t border-gray-200 p-6">
                <div className="flex justify-between">
                  {slideStep > 1 && (
                    <button
                      onClick={() => setSlideStep(slideStep - 1)}
                      className="flex items-center space-x-2 px-4 py-2 text-gray-600 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
                    >
                      <ChevronLeft className="w-4 h-4" />
                      <span>Back</span>
                    </button>
                  )}
                  <div className="ml-auto">
                    {slideStep === 2 && showCreateForm && (
                      <button
                        onClick={handleSaveNewAddress}
                        className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                      >
                        Save & Select
                      </button>
                    )}
                    {slideStep === 3 && (
                      <button
                        onClick={handleConfigureLink}
                        className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                      >
                        Link Address
                      </button>
                    )}
                    {slideStep === 4 && (
                      <button
                        onClick={handleFinalLink}
                        className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                      >
                        {selectedForms.length > 0 ? 'Link Address & Generate Forms' : 'Link Address'}
                      </button>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Unlink Confirmation Modal */}
      {showUnlinkModal && unlinkingAddress && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg shadow-xl max-w-md w-full mx-4">
            <div className="p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Confirm Unlink</h3>
              <p className="text-gray-600 mb-6">
                Unlinking this address may require statutory filings in the relevant jurisdiction. 
                This action will be recorded in the entity's address history.
              </p>
              <div className="flex space-x-3">
                <button
                  onClick={confirmUnlink}
                  className="flex-1 px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors"
                >
                  Confirm Unlink
                </button>
                <button
                  onClick={() => setShowUnlinkModal(false)}
                  className="flex-1 px-4 py-2 bg-gray-300 text-gray-700 rounded-lg hover:bg-gray-400 transition-colors"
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

export default EntityDetailPageStatAddress;