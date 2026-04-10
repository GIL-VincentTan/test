import React, { useState } from 'react';
import { Plus, Search, Filter, CreditCard as Edit, Trash2, X, Calendar, DollarSign, Users, TrendingUp, FileText, ChevronRight, ChevronDown, AlertTriangle, CheckCircle, RotateCcw, RefreshCw } from 'lucide-react';
import { useToast } from './shared/ToastContext';

interface EntityDetailPageShareholdingProps {
  entityId: string | number;
}

const EntityDetailPageShareholding: React.FC<EntityDetailPageShareholdingProps> = ({ entityId }) => {
  const toast = useToast();

  const [activeTab, setActiveTab] = useState('posting');
  const [showModal, setShowModal] = useState(false);
  const [modalType, setModalType] = useState<string>('');
  const [selectedItem, setSelectedItem] = useState<any>(null);
  const [shareClassFilter, setShareClassFilter] = useState('All Classes');
  const [holdingStatusFilter, setHoldingStatusFilter] = useState('Current Holdings');
  const [expandedClasses, setExpandedClasses] = useState<number[]>([]);
  const [selectedShareholder, setSelectedShareholder] = useState<any>(null);
  const [formData, setFormData] = useState<any>({});
  const [selectedShareClass, setSelectedShareClass] = useState<any>(null);
  const [showSlidePanel, setShowSlidePanel] = useState(false);
  const [slidePanelType, setSlidePanelType] = useState<string>('');
  const [showShareholderSlidePanel, setShowShareholderSlidePanel] = useState(false);
  const [shareholderActionType, setShareholderActionType] = useState<string>('');
  const [slidePanelData, setSlidePanelData] = useState<any>({});

  // Mock data for unposted transactions
  const unpostedTransactions = [
    {
      id: 1,
      type: 'Issue/Allotment',
      shareClass: 'Ordinary Shares',
      shareholder: 'John Anderson',
      shares: 1000,
      transactionDate: '2024-12-10',
      effectiveDate: '',
      remarks: ''
    },
    {
      id: 2,
      type: 'Transfer',
      shareClass: 'Preference Shares',
      shareholder: 'Sarah Chen',
      shares: 500,
      transactionDate: '2024-12-08',
      effectiveDate: '',
      remarks: ''
    },
    {
      id: 3,
      type: 'Capital Increase',
      shareClass: 'Ordinary Shares',
      shareholder: 'N/A',
      shares: 5000,
      transactionDate: '2024-12-05',
      effectiveDate: '',
      remarks: ''
    }
  ];

  // Mock data for share classes
  const shareClasses = [
    {
      id: 1,
      className: 'Ordinary Shares',
      ownershipStructure: 'Individual',
      currency: 'SGD',
      authorizedShares: 100000,
      issuedShares: 75000,
      nominalValue: 1.00,
      votesPerShare: 1,
      certificatePrefix: 'ORD',
      status: 'Active'
    },
    {
      id: 2,
      className: 'Preference Shares',
      ownershipStructure: 'Corporate',
      currency: 'SGD',
      authorizedShares: 25000,
      issuedShares: 15000,
      nominalValue: 10.00,
      votesPerShare: 0,
      certificatePrefix: 'PREF',
      status: 'Active'
    }
  ];

  // Mock data for shareholders
  const shareholders = [
    {
      id: 1,
      name: 'John Anderson',
      shareClass: 'Ordinary Shares',
      currentHolding: 25000,
      percentage: 33.33,
      certificateNo: 'ORD001',
      distinctiveNumbers: '1-25000',
      location: 'Singapore'
    },
    {
      id: 2,
      name: 'TechCorp Ventures Ltd',
      shareClass: 'Ordinary Shares',
      currentHolding: 40000,
      percentage: 53.33,
      certificateNo: 'ORD002',
      distinctiveNumbers: '25001-65000',
      location: 'Singapore'
    },
    {
      id: 3,
      name: 'Sarah Chen',
      shareClass: 'Preference Shares',
      currentHolding: 10000,
      percentage: 66.67,
      certificateNo: 'PREF001',
      distinctiveNumbers: '1-10000',
      location: 'Singapore'
    },
    {
      id: 4,
      name: 'Investment Holdings Pte Ltd',
      shareClass: 'Preference Shares',
      currentHolding: 5000,
      percentage: 33.33,
      certificateNo: 'PREF002',
      distinctiveNumbers: '10001-15000',
      location: 'Singapore'
    }
  ];

  // Mock data for transactions
  const transactions = [
    {
      id: 1,
      type: 'Issue/Allotment',
      shareClass: 'Ordinary Shares',
      shareholder: 'John Anderson',
      shares: 25000,
      consideration: 25000,
      effectiveDate: '2020-03-15',
      certificateNo: 'ORD001'
    },
    {
      id: 2,
      type: 'Issue/Allotment',
      shareClass: 'Ordinary Shares',
      shareholder: 'TechCorp Ventures Ltd',
      shares: 40000,
      consideration: 40000,
      effectiveDate: '2020-03-15',
      certificateNo: 'ORD002'
    },
    {
      id: 3,
      type: 'Issue/Allotment',
      shareClass: 'Preference Shares',
      shareholder: 'Sarah Chen',
      shares: 10000,
      consideration: 100000,
      effectiveDate: '2021-06-01',
      certificateNo: 'PREF001'
    }
  ];

  const handleOpenModal = (type: string, item?: any) => {
    setModalType(type);
    setSelectedItem(item);
    setFormData(item || {});
    setShowModal(true);
  };

  const handleCloseModal = () => {
    setShowModal(false);
    setModalType('');
    setSelectedItem(null);
    setFormData({});
  };

  const handleFormChange = (field: string, value: any) => {
    setFormData((prev: any) => ({
      ...prev,
      [field]: value
    }));
  };

  const handleSlidePanelFormChange = (field: string, value: any) => {
    setSlidePanelData((prev: any) => ({
      ...prev,
      [field]: value
    }));
  };

  const handleShareClassSelect = (shareClass: any) => {
    setSelectedShareClass(shareClass);
  };

  const handleOpenSlidePanel = (type: string) => {
    if (!selectedShareClass) {
      toast.warning('Warning', 'Please select a share class first');
      return;
    }
    
    setSlidePanelType(type);
    // Pre-fill form data based on selected share class
    const prefilledData = {
      className: selectedShareClass.className,
      currency: selectedShareClass.currency,
      authorizedShares: selectedShareClass.authorizedShares,
      issuedShares: selectedShareClass.issuedShares,
      nominalValue: selectedShareClass.nominalValue,
      votesPerShare: selectedShareClass.votesPerShare,
      certificatePrefix: selectedShareClass.certificatePrefix,
      ownershipStructure: selectedShareClass.ownershipStructure,
      status: selectedShareClass.status
    };
    setSlidePanelData(prefilledData);
    setShowSlidePanel(true);
  };

  const handleShareholderSelect = (shareholder: any) => {
    // Only allow selection if current holding is not 0
    if (shareholder.holding > 0) {
      setSelectedShareholder(shareholder);
    }
  };

  const handleShareholderAction = (actionType: string) => {
    if (!selectedShareholder) return;
    
    setShareholderActionType(actionType);
    setShowShareholderSlidePanel(true);
  };

  const handleCloseSlidePanel = () => {
    setShowSlidePanel(false);
    setSlidePanelType('');
    setSlidePanelData({});
  };

  const handleSlidePanelSubmit = () => {
    console.log('Submitting slide panel:', slidePanelType, slidePanelData);
    handleCloseSlidePanel();
  };
  const handleSubmit = () => {
    console.log('Submitting:', modalType, formData);
    handleCloseModal();
  };

  const toggleClassExpansion = (classId: number) => {
    setExpandedClasses(prev => 
      prev.includes(classId) 
        ? prev.filter(id => id !== classId)
        : [...prev, classId]
    );
  };

  const filteredShareholders = shareholders.filter(shareholder => {
    const matchesClass = shareClassFilter === 'All Classes' || shareholder.shareClass === shareClassFilter;
    const matchesStatus = holdingStatusFilter === 'All' || 
      (holdingStatusFilter === 'Current Holdings' && shareholder.currentHolding > 0) ||
      (holdingStatusFilter === 'Past Holdings' && shareholder.currentHolding === 0);
    return matchesClass && matchesStatus;
  });

  const renderPostingTab = () => (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-semibold text-gray-900">Unposted Transactions</h3>
        <div className="text-sm text-gray-600">
          {unpostedTransactions.length} transactions pending effective dates
        </div>
      </div>

      <div className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Type</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Share Class</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Shareholder</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Shares</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Transaction Date</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Status</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {unpostedTransactions.map((transaction) => (
                <tr key={transaction.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4 text-sm font-medium text-gray-900">{transaction.type}</td>
                  <td className="px-6 py-4 text-sm text-gray-900">{transaction.shareClass}</td>
                  <td className="px-6 py-4 text-sm text-gray-900">{transaction.shareholder}</td>
                  <td className="px-6 py-4 text-sm text-gray-900">{transaction.shares.toLocaleString()}</td>
                  <td className="px-6 py-4 text-sm text-gray-900">{transaction.transactionDate}</td>
                  <td className="px-6 py-4">
                    <span className="px-2 py-1 rounded-full text-xs font-medium bg-yellow-100 text-yellow-800">
                      Pending
                    </span>
                  </td>
                  <td className="px-6 py-4 text-sm">
                    <div className="flex space-x-2">
                      <button
                        onClick={() => handleOpenModal('post', transaction)}
                        className="px-3 py-1 bg-blue-600 text-white rounded text-xs hover:bg-blue-700"
                      >
                        Post
                      </button>
                      <button
                        onClick={() => handleOpenModal('delete', transaction)}
                        className="px-3 py-1 bg-red-600 text-white rounded text-xs hover:bg-red-700"
                      >
                        Delete
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );

  const renderShareCapitalTab = () => (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-semibold text-gray-900">Share Capital Management</h3>
        <div className="flex space-x-2">
          <button
            onClick={() => handleOpenModal('new-class')}
            className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
          >
            New Class
          </button>
        </div>
      </div>

      {/* Action Buttons Row */}
      <div className="flex space-x-3 p-4 bg-gray-50 rounded-lg">
        <button
          onClick={() => handleOpenSlidePanel('edit-class')}
          disabled={!selectedShareClass}
          className={`px-4 py-2 rounded-lg font-medium transition-colors ${
            selectedShareClass
              ? 'bg-orange-600 text-white hover:bg-orange-700'
              : 'bg-gray-300 text-gray-500 cursor-not-allowed'
          }`}
        >
          Edit Class
        </button>
        <button
          onClick={() => handleOpenSlidePanel('increase-decrease')}
          disabled={!selectedShareClass}
          className={`px-4 py-2 rounded-lg font-medium transition-colors ${
            selectedShareClass
              ? 'bg-green-600 text-white hover:bg-green-700'
              : 'bg-gray-300 text-gray-500 cursor-not-allowed'
          }`}
        >
          Increase/Decrease
        </button>
        <button
          onClick={() => handleOpenSlidePanel('capital-change')}
          disabled={!selectedShareClass}
          className={`px-4 py-2 rounded-lg font-medium transition-colors ${
            selectedShareClass
              ? 'bg-purple-600 text-white hover:bg-purple-700'
              : 'bg-gray-300 text-gray-500 cursor-not-allowed'
          }`}
        >
          Capital Change
        </button>
        <button
          onClick={() => handleOpenSlidePanel('issue-allotment')}
          disabled={!selectedShareClass}
          className={`px-4 py-2 rounded-lg font-medium transition-colors ${
            selectedShareClass
              ? 'bg-indigo-600 text-white hover:bg-indigo-700'
              : 'bg-gray-300 text-gray-500 cursor-not-allowed'
          }`}
        >
          Issue/Allotment
        </button>
        {selectedShareClass && (
          <div className="flex items-center text-sm text-gray-600 ml-4">
            Selected: <span className="font-medium ml-1">{selectedShareClass.className}</span>
          </div>
        )}
      </div>
        {/* Shareholders Action Slide Panel */}
        {showShareholderSlidePanel && (
          <div className="fixed inset-0 bg-black bg-opacity-50 z-50">
            <div className="absolute right-0 top-0 h-full w-full max-w-2xl bg-white shadow-xl transform transition-transform duration-300 ease-in-out">
              <div className="flex flex-col h-full">
                {/* Header */}
                <div className={`flex items-center justify-between p-6 border-b border-gray-200 ${
                  shareholderActionType === 'transfer' ? 'bg-blue-50 border-blue-200' :
                  shareholderActionType === 'edit-cert' ? 'bg-green-50 border-green-200' :
                  shareholderActionType === 'redeem-cancel-forfeit' ? 'bg-red-50 border-red-200' :
                  'bg-purple-50 border-purple-200'
                }`}>
                  <div>
                    <h3 className={`text-lg font-semibold ${
                      shareholderActionType === 'transfer' ? 'text-blue-900' :
                      shareholderActionType === 'edit-cert' ? 'text-green-900' :
                      shareholderActionType === 'redeem-cancel-forfeit' ? 'text-red-900' :
                      'text-purple-900'
                    }`}>
                      {shareholderActionType === 'transfer' ? 'Transfer Shares' :
                       shareholderActionType === 'edit-cert' ? 'Edit Certificate' :
                       shareholderActionType === 'redeem-cancel-forfeit' ? 'Redeem/Cancel/Forfeit Shares' :
                       'Calls/Premium'}
                    </h3>
                    <p className="text-sm text-gray-600 mt-1">
                      {selectedShareholder?.name} - {selectedShareholder?.shareClass}
                    </p>
                  </div>
                  <button
                    onClick={() => setShowShareholderSlidePanel(false)}
                    className="p-2 text-gray-400 hover:text-gray-600 transition-colors"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>

                {/* Content */}
                <div className="flex-1 overflow-auto p-6">
                  {/* Transfer Form */}
                  {shareholderActionType === 'transfer' && (
                    <div className="space-y-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Description</label>
                        <select className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500">
                          <option>Authorisation [AU]</option>
                          <option>Transfer [TR]</option>
                          <option>Sale [SA]</option>
                        </select>
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Transferee</label>
                        <div className="relative">
                          <input
                            type="text"
                            placeholder="Search for transferee..."
                            className="w-full px-3 py-2 pr-10 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                          />
                          <Search className="w-4 h-4 text-gray-400 absolute right-3 top-1/2 transform -translate-y-1/2" />
                        </div>
                      </div>
                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">Transaction Date</label>
                          <input
                            type="date"
                            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                          />
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">Effective Date</label>
                          <input
                            type="date"
                            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                          />
                        </div>
                      </div>
                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">Number of Shares</label>
                          <input
                            type="number"
                            placeholder="0"
                            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                          />
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">Total Consideration</label>
                          <input
                            type="number"
                            step="0.01"
                            placeholder="0.00"
                            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                          />
                        </div>
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Distinctive Numbers</label>
                        <input
                          type="text"
                          placeholder="e.g., 1-1000"
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                        />
                      </div>
                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">Certificate No.</label>
                          <input
                            type="text"
                            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                          />
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">Location</label>
                          <input
                            type="text"
                            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                          />
                        </div>
                      </div>
                    </div>
                  )}

                  {/* Edit Certificate Form */}
                  {shareholderActionType === 'edit-cert' && (
                    <div className="space-y-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Effective Date</label>
                        <input
                          type="date"
                          value={selectedShareholder?.effectiveDate || ''}
                          disabled
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg bg-gray-50 text-gray-500"
                        />
                        <p className="text-xs text-gray-500 mt-1">This field cannot be edited</p>
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Certificate No.</label>
                        <input
                          type="text"
                          defaultValue={selectedShareholder?.certificateNo || ''}
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Distinctive Numbers</label>
                        <input
                          type="text"
                          defaultValue={selectedShareholder?.distinctiveNumbers || ''}
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Location</label>
                        <input
                          type="text"
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Note</label>
                        <textarea
                          rows={3}
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                          placeholder="Additional notes..."
                        />
                      </div>
                    </div>
                  )}

                  {/* Redeem/Cancel/Forfeit Form */}
                  {shareholderActionType === 'redeem-cancel-forfeit' && (
                    <div className="space-y-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Description</label>
                        <select className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-500">
                          <option>Redemption [RD]</option>
                          <option>Repurchase [RP]</option>
                          <option>Cancellation [RC]</option>
                          <option>Forfeit [RF]</option>
                        </select>
                      </div>
                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">Transaction Date</label>
                          <input
                            type="date"
                            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-500"
                          />
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">Effective Date</label>
                          <input
                            type="date"
                            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-500"
                          />
                        </div>
                      </div>
                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">Number of Shares</label>
                          <input
                            type="number"
                            placeholder="0"
                            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-500"
                          />
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">Total Consideration</label>
                          <input
                            type="number"
                            step="0.01"
                            placeholder="0.00"
                            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-500"
                          />
                        </div>
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Note</label>
                        <textarea
                          rows={3}
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-500"
                          placeholder="Reason for redemption/cancellation/forfeiture..."
                        />
                      </div>
                    </div>
                  )}

                  {/* Calls/Premium Form */}
                  {shareholderActionType === 'calls-premium' && (
                    <div className="space-y-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Description</label>
                        <select className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500">
                          <option>Calls Paid [CP]</option>
                          <option>Increase in Share Premium [PI]</option>
                          <option>Decrease in Share Premium [PD]</option>
                        </select>
                      </div>
                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">Transaction Date</label>
                          <input
                            type="date"
                            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
                          />
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">Effective Date</label>
                          <input
                            type="date"
                            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
                          />
                        </div>
                      </div>
                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">Calls Paid/Share</label>
                          <input
                            type="number"
                            step="0.01"
                            placeholder="0.00"
                            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
                          />
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">Paid-up/Share</label>
                          <input
                            type="number"
                            step="0.01"
                            placeholder="0.00"
                            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
                          />
                        </div>
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Certificate No.</label>
                        <input
                          type="text"
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Note</label>
                        <textarea
                          rows={3}
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
                          placeholder="Additional notes..."
                        />
                      </div>
                    </div>
                  )}
                </div>

                {/* Footer */}
                <div className="border-t border-gray-200 p-6">
                  <div className="flex justify-end space-x-3">
                    <button
                      onClick={() => setShowShareholderSlidePanel(false)}
                      className="px-6 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
                    >
                      Cancel
                    </button>
                    <button
                      className={`px-6 py-2 text-white rounded-lg transition-colors ${
                        shareholderActionType === 'transfer' ? 'bg-blue-600 hover:bg-blue-700' :
                        shareholderActionType === 'edit-cert' ? 'bg-green-600 hover:bg-green-700' :
                        shareholderActionType === 'redeem-cancel-forfeit' ? 'bg-red-600 hover:bg-red-700' :
                        'bg-purple-600 hover:bg-purple-700'
                      }`}
                    >
                      {shareholderActionType === 'transfer' ? 'Execute Transfer' :
                       shareholderActionType === 'edit-cert' ? 'Update Certificate' :
                       shareholderActionType === 'redeem-cancel-forfeit' ? 'Execute Action' :
                       'Update Calls/Premium'}
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}


      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {shareClasses.map((shareClass) => (
          <div 
            key={shareClass.id} 
            onClick={() => handleShareClassSelect(shareClass)}
            className={`bg-white rounded-lg shadow-sm border p-6 cursor-pointer transition-all ${
              selectedShareClass?.id === shareClass.id
                ? 'border-blue-500 ring-2 ring-blue-200 bg-blue-50'
                : 'border-gray-200 hover:border-gray-300 hover:shadow-md'
            }`}
          >
            <div className="flex items-center justify-between mb-4">
              <h4 className="text-lg font-semibold text-gray-900">{shareClass.className}</h4>
              <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                shareClass.status === 'Active' ? 'bg-green-100 text-green-800' : 'bg-gray-100 text-gray-800'
              }`}>
                {shareClass.status}
              </span>
            </div>

            <div className="grid grid-cols-2 gap-4 mb-4">
              <div>
                <p className="text-sm text-gray-600">Authorized Shares</p>
                <p className="font-semibold text-gray-900">{shareClass.authorizedShares.toLocaleString()}</p>
              </div>
              <div>
                <p className="text-sm text-gray-600">Issued Shares</p>
                <p className="font-semibold text-gray-900">{shareClass.issuedShares.toLocaleString()}</p>
              </div>
              <div>
                <p className="text-sm text-gray-600">Nominal Value</p>
                <p className="font-semibold text-gray-900">{shareClass.currency} {shareClass.nominalValue.toFixed(2)}</p>
              </div>
              <div>
                <p className="text-sm text-gray-600">Votes per Share</p>
                <p className="font-semibold text-gray-900">{shareClass.votesPerShare}</p>
              </div>
            </div>

            <div className="text-center">
              <p className="text-sm text-gray-500">
                {selectedShareClass?.id === shareClass.id ? 'Selected' : 'Click to select'}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );

  const renderShareholdersTab = () => (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between space-y-4 sm:space-y-0">
        <h3 className="text-lg font-semibold text-gray-900">Shareholders</h3>
        <div className="flex space-x-4">
          <select
            value={shareClassFilter}
            onChange={(e) => setShareClassFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option>All Classes</option>
            <option>Ordinary Shares</option>
            <option>Preference Shares</option>
          </select>
          <select
            value={holdingStatusFilter}
            onChange={(e) => setHoldingStatusFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option>Current Holdings</option>
            <option>Past Holdings</option>
            <option>All</option>
          </select>
        </div>
      </div>

      <div className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Shareholder</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Share Class</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Current Holding</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Percentage</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Certificate No.</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {filteredShareholders.map((shareholder) => (
                <tr 
                  key={shareholder.id} 
                  className={`hover:bg-gray-50 cursor-pointer ${
                    selectedShareholder?.id === shareholder.id ? 'bg-blue-50' : ''
                  }`}
                  onClick={() => setSelectedShareholder(shareholder)}
                >
                  <td className="px-6 py-4 text-sm font-medium text-gray-900">{shareholder.name}</td>
                  <td className="px-6 py-4 text-sm text-gray-900">{shareholder.shareClass}</td>
                  <td className="px-6 py-4 text-sm text-gray-900">{shareholder.currentHolding.toLocaleString()}</td>
                  <td className="px-6 py-4 text-sm text-gray-900">{shareholder.percentage.toFixed(2)}%</td>
                  <td className="px-6 py-4 text-sm text-gray-900">{shareholder.certificateNo}</td>
                  <td className="px-6 py-4 text-sm">
                    {shareholder.currentHolding > 0 && (
                      <div className="flex space-x-1">
                        <button
                          onClick={(e) => { e.stopPropagation(); handleOpenModal('transfer', shareholder); }}
                          className="px-2 py-1 bg-blue-600 text-white rounded text-xs hover:bg-blue-700"
                        >
                          Transfer
                        </button>
                        <button
                          onClick={(e) => { e.stopPropagation(); handleOpenModal('edit-cert', shareholder); }}
                          className="px-2 py-1 bg-gray-600 text-white rounded text-xs hover:bg-gray-700"
                        >
                          Edit Cert
                        </button>
                        <button
                          onClick={(e) => { e.stopPropagation(); handleOpenModal('redeem', shareholder); }}
                          className="px-2 py-1 bg-red-600 text-white rounded text-xs hover:bg-red-700"
                        >
                          Redeem
                        </button>
                      </div>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {selectedShareholder && selectedShareholder.currentHolding > 0 && (
        <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
          <h4 className="font-medium text-blue-800 mb-2">Additional Actions for {selectedShareholder.name}</h4>
          <div className="flex space-x-2">
            <button
              onClick={() => handleOpenModal('cancel', selectedShareholder)}
              className="px-3 py-1 bg-orange-600 text-white rounded text-sm hover:bg-orange-700"
            >
              Cancel
            </button>
            <button
              onClick={() => handleOpenModal('forfeit', selectedShareholder)}
              className="px-3 py-1 bg-red-600 text-white rounded text-sm hover:bg-red-700"
            >
              Forfeit
            </button>
            <button
              onClick={() => handleOpenModal('calls-premium', selectedShareholder)}
              className="px-3 py-1 bg-purple-600 text-white rounded text-sm hover:bg-purple-700"
            >
              Calls/Premium
            </button>
          </div>
        </div>
      )}
    </div>
  );

  const renderTransactionsTab = () => (
    <div className="space-y-6">
      <h3 className="text-lg font-semibold text-gray-900">Transaction History</h3>

      <div className="space-y-4">
        {shareClasses.map((shareClass) => (
          <div key={shareClass.id} className="bg-white rounded-lg shadow-sm border border-gray-200">
            <div 
              className="p-4 cursor-pointer hover:bg-gray-50"
              onClick={() => toggleClassExpansion(shareClass.id)}
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  {expandedClasses.includes(shareClass.id) ? (
                    <ChevronDown className="w-5 h-5 text-gray-400" />
                  ) : (
                    <ChevronRight className="w-5 h-5 text-gray-400" />
                  )}
                  <h4 className="font-semibold text-gray-900">{shareClass.className}</h4>
                  <span className="text-sm text-gray-600">
                    ({shareClass.issuedShares.toLocaleString()} shares issued)
                  </span>
                </div>
              </div>

                {/* Action Buttons - Only show when shareholder is selected */}
                {selectedShareholder && (
                  <div className="flex flex-wrap gap-2">
                    <span className="text-sm text-gray-600 mr-4 flex items-center">
                      Selected: <strong className="ml-1">{selectedShareholder.name}</strong>
                    </span>
                    <button
                      onClick={() => handleShareholderAction('transfer')}
                      className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors text-sm"
                    >
                      Transfer
                    </button>
                    <button
                      onClick={() => handleShareholderAction('edit-cert')}
                      className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors text-sm"
                    >
                      Edit Cert
                    </button>
                    <button
                      onClick={() => handleShareholderAction('redeem-cancel-forfeit')}
                      className="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors text-sm"
                    >
                      Redeem/Cancel/Forfeit
                    </button>
                    <button
                      onClick={() => handleShareholderAction('calls-premium')}
                      className="px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors text-sm"
                    >
                      Calls/Premium
                    </button>
                  </div>
                )}
            </div>

            {expandedClasses.includes(shareClass.id) && (
              <div className="border-t border-gray-200">
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead className="bg-gray-50">
                      <tr>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Select</th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Type</th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Shareholder</th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Shares</th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Consideration</th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Effective Date</th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Certificate</th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Actions</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-200">
                      {transactions.filter(transaction => transaction.shareClass === shareClass.className).map((shareholder) => (
                        <tr
                          key={shareholder.id} 
                          className={`hover:bg-gray-50 cursor-pointer ${
                            selectedShareholder?.id === shareholder.id ? 'bg-blue-50 border-l-4 border-blue-500' : ''
                          }`}
                          onClick={() => handleShareholderSelect(shareholder)}
                        >
                          <td className="px-6 py-4 whitespace-nowrap">
                            <input
                              type="radio"
                              name="selectedShareholder"
                              checked={selectedShareholder?.id === shareholder.id}
                              onChange={() => handleShareholderSelect(shareholder)}
                              className="w-4 h-4 text-blue-600 border-gray-300 focus:ring-blue-500"
                            />
                          </td>
                          <td className="px-6 py-4 text-sm text-gray-900">{shareholder.type}</td>
                          <td className="px-6 py-4 text-sm text-gray-900">{shareholder.shareholder}</td>
                          <td className="px-6 py-4 text-sm text-gray-900">{shareholder.shares.toLocaleString()}</td>
                          <td className="px-6 py-4 text-sm text-gray-900">SGD {shareholder.consideration.toLocaleString()}</td>
                          <td className="px-6 py-4 text-sm text-gray-900">{shareholder.effectiveDate}</td>
                          <td className="px-6 py-4 text-sm text-gray-900">{shareholder.certificateNo}</td>
                          <td className="px-6 py-4 text-sm">
                            <div className="flex space-x-1">
                              <button
                                onClick={() => handleOpenModal('reverse', shareholder)}
                                className="px-2 py-1 bg-red-600 text-white rounded text-xs hover:bg-red-700"
                              >
                                Reverse
                              </button>
                              <button
                                onClick={() => handleOpenModal('edit-transaction', shareholder)}
                                className="px-2 py-1 bg-blue-600 text-white rounded text-xs hover:bg-blue-700"
                              >
                                Edit
                              </button>
                              <button
                                onClick={() => handleOpenModal('rebuild', shareholder)}
                                className="px-2 py-1 bg-green-600 text-white rounded text-xs hover:bg-green-700"
                              >
                                Rebuild
                              </button>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );

  const renderModalContent = () => {
    switch (modalType) {
      case 'post':
        return (
          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-gray-900">Post Transaction</h3>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Effective Date</label>
              <input
                type="date"
                value={formData.effectiveDate || ''}
                onChange={(e) => handleFormChange('effectiveDate', e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Remarks</label>
              <textarea
                value={formData.remarks || ''}
                onChange={(e) => handleFormChange('remarks', e.target.value)}
                rows={3}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
          </div>
        );

      case 'new-class':
      case 'edit-class':
        return (
          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-gray-900">
              {modalType === 'new-class' ? 'Create New Share Class' : 'Edit Share Class'}
            </h3>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Description</label>
                <select
                  value={formData.description || ''}
                  onChange={(e) => handleFormChange('description', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  <option value="">Select description</option>
                  <option value="AU">Authorisation [AU]</option>
                  <option value="IS">Issue [IS]</option>
                  <option value="AL">Allotment [AL]</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Share Class Type</label>
                <select
                  value={formData.shareClassType || ''}
                  onChange={(e) => handleFormChange('shareClassType', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  <option value="">Select type</option>
                  <option value="Ordinary">Ordinary</option>
                  <option value="Preference">Preference</option>
                  <option value="Redeemable">Redeemable</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Ownership Structure</label>
                <select
                  value={formData.ownershipStructure || ''}
                  onChange={(e) => handleFormChange('ownershipStructure', e.target.value)}
                  className={`w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                    modalType === 'edit-class' ? 'bg-gray-100' : ''
                  }`}
                  disabled={modalType === 'edit-class'}
                >
                  <option value="">Select structure</option>
                  <option value="Individual">Individual</option>
                  <option value="Corporate">Corporate</option>
                  <option value="Trust">Trust</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Class Name</label>
                <input
                  type="text"
                  value={formData.className || ''}
                  onChange={(e) => handleFormChange('className', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Currency</label>
                <select
                  value={formData.currency || ''}
                  onChange={(e) => handleFormChange('currency', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  <option value="">Select currency</option>
                  <option value="SGD">SGD</option>
                  <option value="USD">USD</option>
                  <option value="EUR">EUR</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Transaction Date</label>
                <input
                  type="date"
                  value={formData.transactionDate || ''}
                  onChange={(e) => handleFormChange('transactionDate', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Effective Date</label>
                <input
                  type="date"
                  value={formData.effectiveDate || ''}
                  onChange={(e) => handleFormChange('effectiveDate', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Number of Shares</label>
                <input
                  type="number"
                  value={formData.numberOfShares || ''}
                  onChange={(e) => handleFormChange('numberOfShares', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Nominal Value</label>
                <input
                  type="number"
                  step="0.01"
                  value={formData.nominalValue || ''}
                  onChange={(e) => handleFormChange('nominalValue', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Votes per Share</label>
                <input
                  type="number"
                  value={formData.votesPerShare || ''}
                  onChange={(e) => handleFormChange('votesPerShare', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Exchange Rate</label>
                <input
                  type="number"
                  step="0.0001"
                  value={formData.exchangeRate || ''}
                  onChange={(e) => handleFormChange('exchangeRate', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Certificate Prefix</label>
                <input
                  type="text"
                  value={formData.certificatePrefix || ''}
                  onChange={(e) => handleFormChange('certificatePrefix', e.target.value)}
                  className={`w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                    modalType === 'edit-class' ? 'bg-gray-100' : ''
                  }`}
                  disabled={modalType === 'edit-class'}
                />
              </div>
            </div>
            <div className="flex items-center space-x-4">
              <label className="flex items-center">
                <input
                  type="checkbox"
                  checked={formData.useCertificateNumbers || false}
                  onChange={(e) => handleFormChange('useCertificateNumbers', e.target.checked)}
                  className="w-4 h-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
                />
                <span className="ml-2 text-sm text-gray-700">Use Certificate Numbers</span>
              </label>
              {modalType === 'edit-class' && (
                <label className="flex items-center">
                  <input
                    type="checkbox"
                    checked={formData.freezeShareClass || false}
                    onChange={(e) => handleFormChange('freezeShareClass', e.target.checked)}
                    className="w-4 h-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
                  />
                  <span className="ml-2 text-sm text-gray-700">Freeze Share Class</span>
                </label>
              )}
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Conditions</label>
              <textarea
                value={formData.conditions || ''}
                onChange={(e) => handleFormChange('conditions', e.target.value)}
                rows={3}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
          </div>
        );

      case 'transfer':
        return (
          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-gray-900">Transfer Shares</h3>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Description</label>
                <select
                  value={formData.description || ''}
                  onChange={(e) => handleFormChange('description', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  <option value="">Select description</option>
                  <option value="TR">Transfer [TR]</option>
                  <option value="TG">Transfer Gift [TG]</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Transferee</label>
                <input
                  type="text"
                  value={formData.transferee || ''}
                  onChange={(e) => handleFormChange('transferee', e.target.value)}
                  placeholder="Search or enter transferee name"
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Transaction Date</label>
                <input
                  type="date"
                  value={formData.transactionDate || ''}
                  onChange={(e) => handleFormChange('transactionDate', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Effective Date</label>
                <input
                  type="date"
                  value={formData.effectiveDate || ''}
                  onChange={(e) => handleFormChange('effectiveDate', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Number of Shares</label>
                <input
                  type="number"
                  value={formData.numberOfShares || ''}
                  onChange={(e) => handleFormChange('numberOfShares', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Total Consideration</label>
                <input
                  type="number"
                  step="0.01"
                  value={formData.totalConsideration || ''}
                  onChange={(e) => handleFormChange('totalConsideration', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Distinctive Numbers</label>
                <input
                  type="text"
                  value={formData.distinctiveNumbers || ''}
                  onChange={(e) => handleFormChange('distinctiveNumbers', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Certificate No.</label>
                <input
                  type="text"
                  value={formData.certificateNo || ''}
                  onChange={(e) => handleFormChange('certificateNo', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Location</label>
                <input
                  type="text"
                  value={formData.location || ''}
                  onChange={(e) => handleFormChange('location', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
            </div>
          </div>
        );

      default:
        return (
          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-gray-900">
              {modalType.charAt(0).toUpperCase() + modalType.slice(1).replace('-', ' ')}
            </h3>
            <p className="text-gray-600">Form content for {modalType} will be implemented here.</p>
          </div>
        );
    }
  };

  return (
    <div className="space-y-6">
      {/* Tab Navigation */}
      <div className="border-b border-gray-200">
        <nav className="flex space-x-8">
          {[
            { id: 'posting', label: 'Posting', icon: FileText },
            { id: 'share-capital', label: 'Share Capital', icon: DollarSign },
            { id: 'shareholders', label: 'Shareholders', icon: Users },
            { id: 'transactions', label: 'Transactions', icon: TrendingUp }
          ].map((tab) => {
            const Icon = tab.icon;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`py-2 px-1 border-b-2 font-medium text-sm flex items-center space-x-2 ${
                  activeTab === tab.id
                    ? 'border-blue-500 text-blue-600'
                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                }`}
              >
                <Icon className="w-4 h-4" />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </nav>
      </div>

      {/* Tab Content */}
      {activeTab === 'posting' && renderPostingTab()}
      {activeTab === 'share-capital' && renderShareCapitalTab()}
      {activeTab === 'shareholders' && renderShareholdersTab()}
      {activeTab === 'transactions' && renderTransactionsTab()}

      {/* Modal */}
      {showModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg shadow-xl max-w-4xl w-full mx-4 max-h-[90vh] overflow-hidden">
            <div className="flex items-center justify-between p-6 border-b border-gray-200">
              <div className="flex items-center space-x-2">
                {modalType === 'post' && <CheckCircle className="w-5 h-5 text-green-600" />}
                {modalType === 'delete' && <Trash2 className="w-5 h-5 text-red-600" />}
                {modalType === 'reverse' && <RotateCcw className="w-5 h-5 text-red-600" />}
                {modalType === 'rebuild' && <RefreshCw className="w-5 h-5 text-green-600" />}
                {(modalType === 'new-class' || modalType === 'edit-class') && <Plus className="w-5 h-5 text-blue-600" />}
              </div>
              <button
                onClick={handleCloseModal}
                className="p-2 text-gray-400 hover:text-gray-600"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            
            <div className="p-6 overflow-auto max-h-[calc(90vh-140px)]">
              {renderModalContent()}
            </div>
            
            <div className="border-t border-gray-200 p-6 flex justify-end space-x-3">
              <button
                onClick={handleCloseModal}
                className="px-4 py-2 text-gray-600 border border-gray-300 rounded-lg hover:bg-gray-50"
              >
                Cancel
              </button>
              <button
                onClick={handleSubmit}
                className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
              >
                {modalType === 'post' ? 'Post Transaction' :
                 modalType === 'delete' ? 'Delete' :
                 modalType === 'reverse' ? 'Reverse Transaction' :
                 modalType === 'rebuild' ? 'Rebuild' :
                 'Save Changes'}
              </button>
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
              <div className={`flex items-center justify-between p-6 border-b border-gray-200 ${
                slidePanelType === 'edit-class' ? 'bg-orange-50' :
                slidePanelType === 'increase-decrease' ? 'bg-green-50' :
                slidePanelType === 'capital-change' ? 'bg-purple-50' :
                slidePanelType === 'issue-allotment' ? 'bg-indigo-50' :
                'bg-gray-50'
              }`}>
                <h3 className={`text-lg font-semibold ${
                  slidePanelType === 'edit-class' ? 'text-orange-800' :
                  slidePanelType === 'increase-decrease' ? 'text-green-800' :
                  slidePanelType === 'capital-change' ? 'text-purple-800' :
                  slidePanelType === 'issue-allotment' ? 'text-indigo-800' :
                  'text-gray-800'
                }`}>
                  {slidePanelType === 'edit-class' ? 'Edit Share Class' :
                   slidePanelType === 'increase-decrease' ? 'Increase/Decrease Capital' :
                   slidePanelType === 'capital-change' ? 'Capital Change' :
                   slidePanelType === 'issue-allotment' ? 'Issue/Allotment' :
                   'Share Capital Action'}
                </h3>
                <button
                  onClick={handleCloseSlidePanel}
                  className="p-2 text-gray-400 hover:text-gray-600 transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Content */}
              <div className="flex-1 overflow-auto p-6">
                {slidePanelType === 'edit-class' && (
                  <div className="space-y-4">
                    <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-4">
                      <p className="text-sm text-blue-800">
                        Editing: <strong>{selectedShareClass?.className}</strong>
                      </p>
                    </div>
                    
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Class Name</label>
                        <input
                          type="text"
                          value={slidePanelData.className || ''}
                          onChange={(e) => handleSlidePanelFormChange('className', e.target.value)}
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Ownership Structure
                          <span className="text-xs text-gray-500 ml-2">(Cannot be changed)</span>
                        </label>
                        <input
                          type="text"
                          value={slidePanelData.ownershipStructure || ''}
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg bg-gray-100 text-gray-500"
                          disabled
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Votes per Share</label>
                        <input
                          type="number"
                          value={slidePanelData.votesPerShare || ''}
                          onChange={(e) => handleSlidePanelFormChange('votesPerShare', e.target.value)}
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Exchange Rate</label>
                        <input
                          type="number"
                          step="0.0001"
                          value={slidePanelData.exchangeRate || '1.0000'}
                          onChange={(e) => handleSlidePanelFormChange('exchangeRate', e.target.value)}
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Certificate Prefix
                          <span className="text-xs text-gray-500 ml-2">(Cannot be changed)</span>
                        </label>
                        <input
                          type="text"
                          value={slidePanelData.certificatePrefix || ''}
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg bg-gray-100 text-gray-500"
                          disabled
                        />
                      </div>
                    </div>
                    
                    <div className="flex items-center space-x-4">
                      <label className="flex items-center">
                        <input
                          type="checkbox"
                          checked={slidePanelData.useCertificateNumbers || false}
                          onChange={(e) => handleSlidePanelFormChange('useCertificateNumbers', e.target.checked)}
                          className="w-4 h-4 text-orange-600 border-gray-300 rounded focus:ring-orange-500"
                        />
                        <span className="ml-2 text-sm text-gray-700">Use Certificate Numbers</span>
                      </label>
                      <label className="flex items-center">
                        <input
                          type="checkbox"
                          checked={slidePanelData.freezeShareClass || false}
                          onChange={(e) => handleSlidePanelFormChange('freezeShareClass', e.target.checked)}
                          className="w-4 h-4 text-orange-600 border-gray-300 rounded focus:ring-orange-500"
                        />
                        <span className="ml-2 text-sm text-gray-700">Freeze Share Class</span>
                      </label>
                    </div>
                    
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Conditions</label>
                      <textarea
                        value={slidePanelData.conditions || ''}
                        onChange={(e) => handleSlidePanelFormChange('conditions', e.target.value)}
                        rows={3}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500"
                      />
                    </div>
                  </div>
                )}

                {slidePanelType === 'increase-decrease' && (
                  <div className="space-y-4">
                    <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-4">
                      <p className="text-sm text-blue-800">
                        Modifying capital for: <strong>{selectedShareClass?.className}</strong>
                      </p>
                    </div>
                    
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Description</label>
                        <select
                          value={slidePanelData.description || ''}
                          onChange={(e) => handleSlidePanelFormChange('description', e.target.value)}
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                        >
                          <option value="">Select description</option>
                          <option value="IN">Increase [IN]</option>
                          <option value="DE">Decrease [DE]</option>
                        </select>
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Current Authorized Shares
                        </label>
                        <input
                          type="text"
                          value={selectedShareClass?.authorizedShares.toLocaleString() || ''}
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg bg-gray-100 text-gray-500"
                          disabled
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Transaction Date</label>
                        <input
                          type="date"
                          value={slidePanelData.transactionDate || ''}
                          onChange={(e) => handleSlidePanelFormChange('transactionDate', e.target.value)}
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Effective Date</label>
                        <input
                          type="date"
                          value={slidePanelData.effectiveDate || ''}
                          onChange={(e) => handleSlidePanelFormChange('effectiveDate', e.target.value)}
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Number of Shares</label>
                        <input
                          type="number"
                          value={slidePanelData.numberOfShares || ''}
                          onChange={(e) => handleSlidePanelFormChange('numberOfShares', e.target.value)}
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">New Total</label>
                        <input
                          type="text"
                          value={slidePanelData.description === 'IN' 
                            ? ((selectedShareClass?.authorizedShares || 0) + (parseInt(slidePanelData.numberOfShares) || 0)).toLocaleString()
                            : slidePanelData.description === 'DE'
                            ? ((selectedShareClass?.authorizedShares || 0) - (parseInt(slidePanelData.numberOfShares) || 0)).toLocaleString()
                            : (selectedShareClass?.authorizedShares || 0).toLocaleString()
                          }
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg bg-gray-100 text-gray-500"
                          disabled
                        />
                      </div>
                    </div>
                    
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Note</label>
                      <textarea
                        value={slidePanelData.note || ''}
                        onChange={(e) => handleSlidePanelFormChange('note', e.target.value)}
                        rows={3}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                      />
                    </div>
                  </div>
                )}

                {slidePanelType === 'capital-change' && (
                  <div className="space-y-4">
                    <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-4">
                      <p className="text-sm text-blue-800">
                        Capital restructuring for: <strong>{selectedShareClass?.className}</strong>
                      </p>
                    </div>
                    
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-3">Capital Change Type</label>
                      <div className="space-y-2">
                        {[
                          { value: 'create-new', label: 'Create new share class, cancel existing shares and issue new shares' },
                          { value: 'bonus-zero', label: 'Bonus Issue (Zero Value)' },
                          { value: 'bonus-paid', label: 'Bonus Issue (Paid Value)' },
                          { value: 'restate', label: 'Restate existing shares' }
                        ].map((option) => (
                          <label key={option.value} className="flex items-center">
                            <input
                              type="radio"
                              name="capitalChangeType"
                              value={option.value}
                              checked={slidePanelData.capitalChangeType === option.value}
                              onChange={(e) => handleSlidePanelFormChange('capitalChangeType', e.target.value)}
                              className="w-4 h-4 text-purple-600 border-gray-300 focus:ring-purple-500"
                            />
                            <span className="ml-2 text-sm text-gray-700">{option.label}</span>
                          </label>
                        ))}
                      </div>
                    </div>
                    
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Transaction Description</label>
                        <input
                          type="text"
                          value={slidePanelData.transactionDescription || ''}
                          onChange={(e) => handleSlidePanelFormChange('transactionDescription', e.target.value)}
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">New Share Class Name</label>
                        <input
                          type="text"
                          value={slidePanelData.newShareClassName || ''}
                          onChange={(e) => handleSlidePanelFormChange('newShareClassName', e.target.value)}
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Transaction Date</label>
                        <input
                          type="date"
                          value={slidePanelData.transactionDate || ''}
                          onChange={(e) => handleSlidePanelFormChange('transactionDate', e.target.value)}
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Effective Date</label>
                        <input
                          type="date"
                          value={slidePanelData.effectiveDate || ''}
                          onChange={(e) => handleSlidePanelFormChange('effectiveDate', e.target.value)}
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">New Ownership Structure</label>
                        <select
                          value={slidePanelData.newOwnershipStructure || ''}
                          onChange={(e) => handleSlidePanelFormChange('newOwnershipStructure', e.target.value)}
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
                        >
                          <option value="">Select structure</option>
                          <option value="Individual">Individual</option>
                          <option value="Corporate">Corporate</option>
                          <option value="Trust">Trust</option>
                        </select>
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Certificate Prefix</label>
                        <input
                          type="text"
                          value={slidePanelData.newCertificatePrefix || ''}
                          onChange={(e) => handleSlidePanelFormChange('newCertificatePrefix', e.target.value)}
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Currency</label>
                        <select
                          value={slidePanelData.currency || ''}
                          onChange={(e) => handleSlidePanelFormChange('currency', e.target.value)}
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
                        >
                          <option value="">Select currency</option>
                          <option value="SGD">SGD</option>
                          <option value="USD">USD</option>
                          <option value="EUR">EUR</option>
                        </select>
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Issue Price per Share</label>
                        <input
                          type="number"
                          step="0.01"
                          value={slidePanelData.issuePricePerShare || ''}
                          onChange={(e) => handleSlidePanelFormChange('issuePricePerShare', e.target.value)}
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
                        />
                      </div>
                    </div>
                    
                    <div className="flex items-center space-x-4">
                      <label className="flex items-center">
                        <input
                          type="checkbox"
                          checked={slidePanelData.triggerChanges || false}
                          onChange={(e) => handleSlidePanelFormChange('triggerChanges', e.target.checked)}
                          className="w-4 h-4 text-purple-600 border-gray-300 rounded focus:ring-purple-500"
                        />
                        <span className="ml-2 text-sm text-gray-700">Trigger Changes</span>
                      </label>
                      <label className="flex items-center">
                        <input
                          type="checkbox"
                          checked={slidePanelData.autoSelectForms || false}
                          onChange={(e) => handleSlidePanelFormChange('autoSelectForms', e.target.checked)}
                          className="w-4 h-4 text-purple-600 border-gray-300 rounded focus:ring-purple-500"
                        />
                        <span className="ml-2 text-sm text-gray-700">Automatically Select Forms</span>
                      </label>
                    </div>
                  </div>
                )}

                {slidePanelType === 'issue-allotment' && (
                  <div className="space-y-4">
                    <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-4">
                      <p className="text-sm text-blue-800">
                        Issuing shares for: <strong>{selectedShareClass?.className}</strong>
                      </p>
                    </div>
                    
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Description</label>
                        <select
                          value={slidePanelData.description || ''}
                          onChange={(e) => handleSlidePanelFormChange('description', e.target.value)}
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
                        >
                          <option value="">Select description</option>
                          <option value="AU">Authorisation [AU]</option>
                          <option value="IS">Issue [IS]</option>
                          <option value="AL">Allotment [AL]</option>
                        </select>
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Shareholder</label>
                        <input
                          type="text"
                          value={slidePanelData.shareholder || ''}
                          onChange={(e) => handleSlidePanelFormChange('shareholder', e.target.value)}
                          placeholder="Search or enter shareholder name"
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Transaction Date</label>
                        <input
                          type="date"
                          value={slidePanelData.transactionDate || ''}
                          onChange={(e) => handleSlidePanelFormChange('transactionDate', e.target.value)}
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Effective Date</label>
                        <input
                          type="date"
                          value={slidePanelData.effectiveDate || ''}
                          onChange={(e) => handleSlidePanelFormChange('effectiveDate', e.target.value)}
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Number of Shares</label>
                        <input
                          type="number"
                          value={slidePanelData.numberOfShares || ''}
                          onChange={(e) => handleSlidePanelFormChange('numberOfShares', e.target.value)}
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Consideration/Share</label>
                        <input
                          type="number"
                          step="0.01"
                          value={slidePanelData.considerationPerShare || ''}
                          onChange={(e) => handleSlidePanelFormChange('considerationPerShare', e.target.value)}
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Paid-up/Share</label>
                        <input
                          type="number"
                          step="0.01"
                          value={slidePanelData.paidUpPerShare || ''}
                          onChange={(e) => handleSlidePanelFormChange('paidUpPerShare', e.target.value)}
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Payment Method</label>
                        <select
                          value={slidePanelData.paymentMethod || ''}
                          onChange={(e) => handleSlidePanelFormChange('paymentMethod', e.target.value)}
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
                        >
                          <option value="">Select method</option>
                          <option value="C">Cash [C]</option>
                          <option value="K">Kind [K]</option>
                          <option value="S">Services [S]</option>
                        </select>
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Certificate No.</label>
                        <input
                          type="text"
                          value={slidePanelData.certificateNo || ''}
                          onChange={(e) => handleSlidePanelFormChange('certificateNo', e.target.value)}
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Location</label>
                        <input
                          type="text"
                          value={slidePanelData.location || ''}
                          onChange={(e) => handleSlidePanelFormChange('location', e.target.value)}
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
                        />
                      </div>
                    </div>
                    
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Note</label>
                      <textarea
                        value={slidePanelData.note || ''}
                        onChange={(e) => handleSlidePanelFormChange('note', e.target.value)}
                        rows={3}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
                      />
                    </div>
                  </div>
                )}
              </div>

              {/* Footer */}
              <div className="border-t border-gray-200 p-6">
                <div className="flex justify-end space-x-3">
                  <button
                    onClick={handleCloseSlidePanel}
                    className="px-6 py-2 text-gray-600 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
                  >
                    Cancel
                  </button>
                  <button
                    onClick={handleSlidePanelSubmit}
                    className={`px-6 py-2 text-white rounded-lg transition-colors ${
                      slidePanelType === 'edit-class' ? 'bg-orange-600 hover:bg-orange-700' :
                      slidePanelType === 'increase-decrease' ? 'bg-green-600 hover:bg-green-700' :
                      slidePanelType === 'capital-change' ? 'bg-purple-600 hover:bg-purple-700' :
                      slidePanelType === 'issue-allotment' ? 'bg-indigo-600 hover:bg-indigo-700' :
                      'bg-blue-600 hover:bg-blue-700'
                    }`}
                  >
                    {slidePanelType === 'edit-class' ? 'Update Class' :
                     slidePanelType === 'increase-decrease' ? 'Update Capital' :
                     slidePanelType === 'capital-change' ? 'Execute Change' :
                     slidePanelType === 'issue-allotment' ? 'Issue Shares' :
                     'Submit'}
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default EntityDetailPageShareholding;