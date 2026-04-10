import React, { useState } from 'react';
import { 
  Plus, 
  Search, 
  Filter, 
  Edit, 
  MoreHorizontal, 
  X, 
  ChevronLeft, 
  ChevronRight,
  Upload,
  FileText,
  DollarSign,
  Home,
  Car,
  Briefcase,
  TrendingUp,
  TrendingDown,
  Calendar,
  Building2,
  CreditCard,
  AlertTriangle,
  CheckCircle,
  Eye,
  Link,
  Trash2
} from 'lucide-react';

interface EntityDetailPageAssetsLiabilitiesProps {
  entityId: string | number;
}

const EntityDetailPageAssetsLiabilities: React.FC<EntityDetailPageAssetsLiabilitiesProps> = ({ entityId }) => {
  const [activeTab, setActiveTab] = useState('assets');
  const [showSlidePanel, setShowSlidePanel] = useState(false);
  const [panelType, setPanelType] = useState<'add-asset' | 'edit-asset' | 'add-liability' | 'edit-liability' | 'add-transaction' | null>(null);
  const [slideStep, setSlideStep] = useState(1);
  const [selectedItem, setSelectedItem] = useState<any>(null);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [deletingItem, setDeletingItem] = useState<any>(null);
  
  // Filters
  const [assetFilters, setAssetFilters] = useState({
    category: 'All Categories',
    status: 'All',
    search: ''
  });
  
  const [liabilityFilters, setLiabilityFilters] = useState({
    category: 'All Categories',
    status: 'All',
    search: ''
  });

  // Form data
  const [assetFormData, setAssetFormData] = useState({
    category: '',
    name: '',
    status: 'Active',
    identifier: '',
    valuation: '',
    valuationDate: '',
    custodian: '',
    beneficialOwner: '',
    notes: '',
    // Category-specific fields
    accountNo: '',
    bank: '',
    accountType: '',
    currency: 'USD',
    address: '',
    titleNo: '',
    propertyType: '',
    squareFootage: '',
    make: '',
    model: '',
    year: '',
    vin: '',
    registrationNo: '',
    patentNo: '',
    jurisdiction: '',
    filingDate: '',
    expiryDate: '',
    serialNo: '',
    description: ''
  });

  const [liabilityFormData, setLiabilityFormData] = useState({
    category: '',
    name: '',
    lender: '',
    originalAmount: '',
    currentBalance: '',
    interestRate: '',
    maturityDate: '',
    status: 'Active',
    collateralAssets: [] as string[],
    notes: ''
  });

  const [transactionFormData, setTransactionFormData] = useState({
    date: '',
    type: '',
    description: '',
    amount: '',
    counterparty: '',
    reference: ''
  });

  // Mock data
  const financialSummary = {
    totalAssets: 15750000,
    totalLiabilities: 8250000,
    netWorth: 7500000
  };

  const assets = [
    {
      id: 1,
      name: 'DBS Corporate Account',
      category: 'Financial',
      identifier: 'ACC-001-2024',
      valuation: 2500000,
      valuationDate: '2024-12-01',
      custodian: 'DBS Bank Ltd',
      status: 'Active',
      currency: 'SGD'
    },
    {
      id: 2,
      name: 'Marina Bay Office',
      category: 'Real Property',
      identifier: 'PROP-MB-001',
      valuation: 12000000,
      valuationDate: '2024-11-15',
      custodian: 'Knight Frank',
      status: 'Active',
      currency: 'SGD'
    },
    {
      id: 3,
      name: 'Company Vehicle Fleet',
      category: 'Vehicle',
      identifier: 'FLEET-001',
      valuation: 250000,
      valuationDate: '2024-10-30',
      custodian: 'Internal',
      status: 'Active',
      currency: 'SGD'
    },
    {
      id: 4,
      name: 'Software Patents Portfolio',
      category: 'Intellectual Property',
      identifier: 'IP-SOFT-001',
      valuation: 1000000,
      valuationDate: '2024-09-15',
      custodian: 'IP Law Firm',
      status: 'Active',
      currency: 'USD'
    }
  ];

  const liabilities = [
    {
      id: 1,
      name: 'Property Mortgage',
      category: 'Mortgage',
      lender: 'OCBC Bank',
      originalAmount: 8000000,
      currentBalance: 6500000,
      interestRate: '3.5%',
      maturityDate: '2029-03-15',
      status: 'Active',
      collateralAssets: ['Marina Bay Office']
    },
    {
      id: 2,
      name: 'Working Capital Loan',
      category: 'Loan',
      lender: 'UOB Bank',
      originalAmount: 2000000,
      currentBalance: 1750000,
      interestRate: '4.2%',
      maturityDate: '2026-12-31',
      status: 'Active',
      collateralAssets: []
    }
  ];

  const assetTransactions = [
    {
      id: 1,
      date: '2024-12-01',
      type: 'Valuation Update',
      description: 'Annual property revaluation',
      amount: 12000000,
      counterparty: 'Knight Frank',
      initiatedBy: 'John Smith'
    },
    {
      id: 2,
      date: '2024-11-15',
      type: 'Purchase',
      description: 'Additional vehicle acquisition',
      amount: 85000,
      counterparty: 'Mercedes-Benz Singapore',
      initiatedBy: 'Sarah Chen'
    }
  ];

  const liabilityTransactions = [
    {
      id: 1,
      date: '2024-12-01',
      type: 'Interest Payment',
      description: 'Monthly mortgage interest',
      debit: 0,
      credit: 18958,
      runningBalance: 6500000,
      counterparty: 'OCBC Bank',
      initiatedBy: 'Auto Payment'
    },
    {
      id: 2,
      date: '2024-11-15',
      type: 'Principal Repayment',
      description: 'Scheduled principal payment',
      debit: 0,
      credit: 50000,
      runningBalance: 6518958,
      counterparty: 'OCBC Bank',
      initiatedBy: 'Finance Team'
    }
  ];

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case 'Financial': return DollarSign;
      case 'Real Property': return Home;
      case 'Vehicle': return Car;
      case 'Intellectual Property': return Briefcase;
      default: return FileText;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status.toLowerCase()) {
      case 'active': return 'bg-green-100 text-green-800';
      case 'sold': return 'bg-gray-100 text-gray-800';
      case 'pledged': return 'bg-yellow-100 text-yellow-800';
      case 'repaid': return 'bg-blue-100 text-blue-800';
      case 'defaulted': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const formatCurrency = (amount: number, currency: string = 'SGD') => {
    return new Intl.NumberFormat('en-SG', {
      style: 'currency',
      currency: currency,
      minimumFractionDigits: 0,
      maximumFractionDigits: 0
    }).format(amount);
  };

  const handleOpenPanel = (type: typeof panelType, item?: any) => {
    setPanelType(type);
    setSelectedItem(item);
    setShowSlidePanel(true);
    setSlideStep(1);
    
    if (type === 'edit-asset' && item) {
      setAssetFormData({
        ...assetFormData,
        category: item.category,
        name: item.name,
        status: item.status,
        identifier: item.identifier,
        valuation: item.valuation.toString(),
        valuationDate: item.valuationDate,
        custodian: item.custodian
      });
    } else if (type === 'edit-liability' && item) {
      setLiabilityFormData({
        ...liabilityFormData,
        category: item.category,
        name: item.name,
        lender: item.lender,
        originalAmount: item.originalAmount.toString(),
        currentBalance: item.currentBalance.toString(),
        interestRate: item.interestRate,
        maturityDate: item.maturityDate,
        status: item.status,
        collateralAssets: item.collateralAssets
      });
    }
  };

  const handleDelete = (item: any) => {
    setDeletingItem(item);
    setShowDeleteModal(true);
  };

  const confirmDelete = () => {
    console.log('Deleting item:', deletingItem);
    setShowDeleteModal(false);
    setDeletingItem(null);
  };

  const handleSave = () => {
    console.log('Saving:', panelType, panelType?.includes('asset') ? assetFormData : liabilityFormData);
    setShowSlidePanel(false);
  };

  const filteredAssets = assets.filter(asset => {
    const matchesCategory = assetFilters.category === 'All Categories' || asset.category === assetFilters.category;
    const matchesStatus = assetFilters.status === 'All' || asset.status === assetFilters.status;
    const matchesSearch = asset.name.toLowerCase().includes(assetFilters.search.toLowerCase()) ||
                         asset.identifier.toLowerCase().includes(assetFilters.search.toLowerCase());
    return matchesCategory && matchesStatus && matchesSearch;
  });

  const filteredLiabilities = liabilities.filter(liability => {
    const matchesCategory = liabilityFilters.category === 'All Categories' || liability.category === liabilityFilters.category;
    const matchesStatus = liabilityFilters.status === 'All' || liability.status === liabilityFilters.status;
    const matchesSearch = liability.name.toLowerCase().includes(liabilityFilters.search.toLowerCase()) ||
                         liability.lender.toLowerCase().includes(liabilityFilters.search.toLowerCase());
    return matchesCategory && matchesStatus && matchesSearch;
  });

  const renderCategorySpecificFields = () => {
    switch (assetFormData.category) {
      case 'Financial':
        return (
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Account Number</label>
              <input
                type="text"
                value={assetFormData.accountNo}
                onChange={(e) => setAssetFormData(prev => ({ ...prev, accountNo: e.target.value }))}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Bank/Broker</label>
              <input
                type="text"
                value={assetFormData.bank}
                onChange={(e) => setAssetFormData(prev => ({ ...prev, bank: e.target.value }))}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Account Type</label>
              <select
                value={assetFormData.accountType}
                onChange={(e) => setAssetFormData(prev => ({ ...prev, accountType: e.target.value }))}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value="">Select type</option>
                <option value="Checking">Checking</option>
                <option value="Savings">Savings</option>
                <option value="Investment">Investment</option>
                <option value="Money Market">Money Market</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Currency</label>
              <select
                value={assetFormData.currency}
                onChange={(e) => setAssetFormData(prev => ({ ...prev, currency: e.target.value }))}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value="SGD">SGD</option>
                <option value="USD">USD</option>
                <option value="EUR">EUR</option>
                <option value="GBP">GBP</option>
              </select>
            </div>
          </div>
        );
      case 'Real Property':
        return (
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Address</label>
              <textarea
                value={assetFormData.address}
                onChange={(e) => setAssetFormData(prev => ({ ...prev, address: e.target.value }))}
                rows={3}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Title Number</label>
                <input
                  type="text"
                  value={assetFormData.titleNo}
                  onChange={(e) => setAssetFormData(prev => ({ ...prev, titleNo: e.target.value }))}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Property Type</label>
                <select
                  value={assetFormData.propertyType}
                  onChange={(e) => setAssetFormData(prev => ({ ...prev, propertyType: e.target.value }))}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  <option value="">Select type</option>
                  <option value="Office">Office</option>
                  <option value="Retail">Retail</option>
                  <option value="Industrial">Industrial</option>
                  <option value="Residential">Residential</option>
                </select>
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Square Footage</label>
              <input
                type="number"
                value={assetFormData.squareFootage}
                onChange={(e) => setAssetFormData(prev => ({ ...prev, squareFootage: e.target.value }))}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
          </div>
        );
      case 'Vehicle':
        return (
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Make</label>
              <input
                type="text"
                value={assetFormData.make}
                onChange={(e) => setAssetFormData(prev => ({ ...prev, make: e.target.value }))}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Model</label>
              <input
                type="text"
                value={assetFormData.model}
                onChange={(e) => setAssetFormData(prev => ({ ...prev, model: e.target.value }))}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Year</label>
              <input
                type="number"
                value={assetFormData.year}
                onChange={(e) => setAssetFormData(prev => ({ ...prev, year: e.target.value }))}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">VIN</label>
              <input
                type="text"
                value={assetFormData.vin}
                onChange={(e) => setAssetFormData(prev => ({ ...prev, vin: e.target.value }))}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
            <div className="col-span-2">
              <label className="block text-sm font-medium text-gray-700 mb-2">Registration Number</label>
              <input
                type="text"
                value={assetFormData.registrationNo}
                onChange={(e) => setAssetFormData(prev => ({ ...prev, registrationNo: e.target.value }))}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
          </div>
        );
      case 'Intellectual Property':
        return (
          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Patent/IP Number</label>
                <input
                  type="text"
                  value={assetFormData.patentNo}
                  onChange={(e) => setAssetFormData(prev => ({ ...prev, patentNo: e.target.value }))}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Jurisdiction</label>
                <input
                  type="text"
                  value={assetFormData.jurisdiction}
                  onChange={(e) => setAssetFormData(prev => ({ ...prev, jurisdiction: e.target.value }))}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Filing Date</label>
                <input
                  type="date"
                  value={assetFormData.filingDate}
                  onChange={(e) => setAssetFormData(prev => ({ ...prev, filingDate: e.target.value }))}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Expiry Date</label>
                <input
                  type="date"
                  value={assetFormData.expiryDate}
                  onChange={(e) => setAssetFormData(prev => ({ ...prev, expiryDate: e.target.value }))}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
            </div>
          </div>
        );
      default:
        return (
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Serial Number</label>
              <input
                type="text"
                value={assetFormData.serialNo}
                onChange={(e) => setAssetFormData(prev => ({ ...prev, serialNo: e.target.value }))}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Description</label>
              <textarea
                value={assetFormData.description}
                onChange={(e) => setAssetFormData(prev => ({ ...prev, description: e.target.value }))}
                rows={3}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
          </div>
        );
    }
  };

  return (
    <div className="space-y-6">
      {/* Financial Summary Card */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Financial Summary</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="text-center">
            <div className="flex items-center justify-center mb-2">
              <TrendingUp className="w-5 h-5 text-green-600 mr-2" />
              <span className="text-sm font-medium text-gray-600">Total Assets</span>
            </div>
            <p className="text-2xl font-bold text-green-600">
              {formatCurrency(financialSummary.totalAssets)}
            </p>
          </div>
          <div className="text-center">
            <div className="flex items-center justify-center mb-2">
              <TrendingDown className="w-5 h-5 text-red-600 mr-2" />
              <span className="text-sm font-medium text-gray-600">Total Liabilities</span>
            </div>
            <p className="text-2xl font-bold text-red-600">
              {formatCurrency(financialSummary.totalLiabilities)}
            </p>
          </div>
          <div className="text-center">
            <div className="flex items-center justify-center mb-2">
              <DollarSign className="w-5 h-5 text-blue-600 mr-2" />
              <span className="text-sm font-medium text-gray-600">Net Worth</span>
            </div>
            <p className={`text-2xl font-bold ${financialSummary.netWorth >= 0 ? 'text-green-600' : 'text-red-600'}`}>
              {formatCurrency(financialSummary.netWorth)}
            </p>
          </div>
        </div>
      </div>

      {/* Navigation Tabs */}
      <div className="border-b border-gray-200">
        <nav className="flex space-x-8">
          <button
            onClick={() => setActiveTab('assets')}
            className={`py-2 px-1 border-b-2 font-medium text-sm ${
              activeTab === 'assets'
                ? 'border-blue-500 text-blue-600'
                : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
            }`}
          >
            Assets
          </button>
          <button
            onClick={() => setActiveTab('liabilities')}
            className={`py-2 px-1 border-b-2 font-medium text-sm ${
              activeTab === 'liabilities'
                ? 'border-blue-500 text-blue-600'
                : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
            }`}
          >
            Liabilities
          </button>
        </nav>
      </div>

      {/* Assets Tab */}
      {activeTab === 'assets' && (
        <div className="space-y-6">
          {/* Filters and Controls */}
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
            <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between space-y-4 lg:space-y-0">
              <div className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-4 flex-1">
                <div className="relative flex-1 max-w-md">
                  <Search className="w-5 h-5 text-gray-400 absolute left-3 top-1/2 transform -translate-y-1/2" />
                  <input
                    type="text"
                    placeholder="Search assets..."
                    value={assetFilters.search}
                    onChange={(e) => setAssetFilters(prev => ({ ...prev, search: e.target.value }))}
                    className="pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent w-full"
                  />
                </div>
                <select
                  value={assetFilters.category}
                  onChange={(e) => setAssetFilters(prev => ({ ...prev, category: e.target.value }))}
                  className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  <option>All Categories</option>
                  <option>Financial</option>
                  <option>Real Property</option>
                  <option>Vehicle</option>
                  <option>Intellectual Property</option>
                  <option>General</option>
                </select>
                <select
                  value={assetFilters.status}
                  onChange={(e) => setAssetFilters(prev => ({ ...prev, status: e.target.value }))}
                  className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  <option>All</option>
                  <option>Active</option>
                  <option>Sold/Transferred</option>
                  <option>Under Administration</option>
                </select>
              </div>
              <button
                onClick={() => handleOpenPanel('add-asset')}
                className="flex items-center space-x-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
              >
                <Plus className="w-4 h-4" />
                <span>Add Asset</span>
              </button>
            </div>
          </div>

          {/* Assets Table */}
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Asset Name</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Category</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Identifier</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Current Valuation</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Valuation Date</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Custodian</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Status</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200">
                  {filteredAssets.map((asset) => {
                    const Icon = getCategoryIcon(asset.category);
                    return (
                      <tr key={asset.id} className="hover:bg-gray-50">
                        <td className="px-6 py-4">
                          <div 
                            className="text-sm font-medium text-blue-600 hover:text-blue-800 cursor-pointer"
                            onClick={() => setSelectedItem(asset)}
                          >
                            {asset.name}
                          </div>
                        </td>
                        <td className="px-6 py-4">
                          <div className="flex items-center space-x-2">
                            <Icon className="w-4 h-4 text-gray-400" />
                            <span className="text-sm text-gray-900">{asset.category}</span>
                          </div>
                        </td>
                        <td className="px-6 py-4 text-sm text-gray-900">{asset.identifier}</td>
                        <td className="px-6 py-4 text-sm font-medium text-gray-900">
                          {formatCurrency(asset.valuation, asset.currency)}
                        </td>
                        <td className="px-6 py-4 text-sm text-gray-900">{asset.valuationDate}</td>
                        <td className="px-6 py-4 text-sm text-gray-900">{asset.custodian}</td>
                        <td className="px-6 py-4">
                          <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(asset.status)}`}>
                            {asset.status}
                          </span>
                        </td>
                        <td className="px-6 py-4 text-sm">
                          <div className="flex space-x-2">
                            <button
                              onClick={() => handleOpenPanel('edit-asset', asset)}
                              className="text-blue-600 hover:text-blue-800"
                            >
                              <Edit className="w-4 h-4" />
                            </button>
                            <button
                              onClick={() => handleDelete(asset)}
                              className="text-red-600 hover:text-red-800"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </div>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>

          {/* Asset Transaction History */}
          {selectedItem && activeTab === 'assets' && (
            <div className="bg-white rounded-lg shadow-sm border border-gray-200">
              <div className="p-6 border-b border-gray-200">
                <div className="flex items-center justify-between">
                  <h3 className="text-lg font-semibold text-gray-900">
                    Transaction History - {selectedItem.name}
                  </h3>
                  <button
                    onClick={() => handleOpenPanel('add-transaction')}
                    className="flex items-center space-x-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                  >
                    <Plus className="w-4 h-4" />
                    <span>Add Transaction</span>
                  </button>
                </div>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="bg-gray-50">
                    <tr>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Date</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Transaction Type</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Description</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Amount/Value</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Counterparty</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Initiated By</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-200">
                    {assetTransactions.map((transaction) => (
                      <tr key={transaction.id} className="hover:bg-gray-50">
                        <td className="px-6 py-4 text-sm text-gray-900">{transaction.date}</td>
                        <td className="px-6 py-4 text-sm text-gray-900">{transaction.type}</td>
                        <td className="px-6 py-4 text-sm text-gray-900">{transaction.description}</td>
                        <td className="px-6 py-4 text-sm font-medium text-gray-900">
                          {formatCurrency(transaction.amount)}
                        </td>
                        <td className="px-6 py-4 text-sm text-gray-900">{transaction.counterparty}</td>
                        <td className="px-6 py-4 text-sm text-gray-900">{transaction.initiatedBy}</td>
                        <td className="px-6 py-4 text-sm">
                          <div className="flex space-x-2">
                            <button className="text-blue-600 hover:text-blue-800">
                              <Link className="w-4 h-4" />
                            </button>
                            <button className="text-blue-600 hover:text-blue-800">
                              <Edit className="w-4 h-4" />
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
      )}

      {/* Liabilities Tab */}
      {activeTab === 'liabilities' && (
        <div className="space-y-6">
          {/* Filters and Controls */}
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
            <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between space-y-4 lg:space-y-0">
              <div className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-4 flex-1">
                <div className="relative flex-1 max-w-md">
                  <Search className="w-5 h-5 text-gray-400 absolute left-3 top-1/2 transform -translate-y-1/2" />
                  <input
                    type="text"
                    placeholder="Search liabilities..."
                    value={liabilityFilters.search}
                    onChange={(e) => setLiabilityFilters(prev => ({ ...prev, search: e.target.value }))}
                    className="pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent w-full"
                  />
                </div>
                <select
                  value={liabilityFilters.category}
                  onChange={(e) => setLiabilityFilters(prev => ({ ...prev, category: e.target.value }))}
                  className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  <option>All Categories</option>
                  <option>Loan</option>
                  <option>Mortgage</option>
                  <option>Lease</option>
                  <option>Credit Line</option>
                </select>
                <select
                  value={liabilityFilters.status}
                  onChange={(e) => setLiabilityFilters(prev => ({ ...prev, status: e.target.value }))}
                  className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  <option>All</option>
                  <option>Active</option>
                  <option>Repaid</option>
                  <option>Defaulted</option>
                </select>
              </div>
              <div className="flex space-x-2">
                <button
                  onClick={() => handleOpenPanel('add-liability')}
                  className="flex items-center space-x-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                >
                  <Plus className="w-4 h-4" />
                  <span>Add Liability</span>
                </button>
              </div>
            </div>
          </div>

          {/* Liabilities Table */}
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Liability Name</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Category</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Lender/Counterparty</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Original Principal</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Current Balance</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Interest Rate</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Maturity Date</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Status</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200">
                  {filteredLiabilities.map((liability) => (
                    <tr key={liability.id} className="hover:bg-gray-50">
                      <td className="px-6 py-4">
                        <div 
                          className="text-sm font-medium text-blue-600 hover:text-blue-800 cursor-pointer"
                          onClick={() => setSelectedItem(liability)}
                        >
                          {liability.name}
                        </div>
                        {liability.collateralAssets.length > 0 && (
                          <div className="text-xs text-gray-500 mt-1">
                            Secured by: {liability.collateralAssets.join(', ')}
                          </div>
                        )}
                      </td>
                      <td className="px-6 py-4">
                        <div className="flex items-center space-x-2">
                          <CreditCard className="w-4 h-4 text-gray-400" />
                          <span className="text-sm text-gray-900">{liability.category}</span>
                        </div>
                      </td>
                      <td className="px-6 py-4 text-sm text-gray-900">{liability.lender}</td>
                      <td className="px-6 py-4 text-sm text-gray-900">
                        {formatCurrency(liability.originalAmount)}
                      </td>
                      <td className="px-6 py-4 text-sm font-medium text-gray-900">
                        {formatCurrency(liability.currentBalance)}
                      </td>
                      <td className="px-6 py-4 text-sm text-gray-900">{liability.interestRate}</td>
                      <td className="px-6 py-4 text-sm text-gray-900">{liability.maturityDate}</td>
                      <td className="px-6 py-4">
                        <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(liability.status)}`}>
                          {liability.status}
                        </span>
                      </td>
                      <td className="px-6 py-4 text-sm">
                        <div className="flex space-x-2">
                          <button
                            onClick={() => handleOpenPanel('edit-liability', liability)}
                            className="text-blue-600 hover:text-blue-800"
                          >
                            <Edit className="w-4 h-4" />
                          </button>
                          <button
                            onClick={() => handleDelete(liability)}
                            className="text-red-600 hover:text-red-800"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Liability Transaction History */}
          {selectedItem && activeTab === 'liabilities' && (
            <div className="bg-white rounded-lg shadow-sm border border-gray-200">
              <div className="p-6 border-b border-gray-200">
                <div className="flex items-center justify-between">
                  <h3 className="text-lg font-semibold text-gray-900">
                    Transaction History - {selectedItem.name}
                  </h3>
                  <button
                    onClick={() => handleOpenPanel('add-transaction')}
                    className="flex items-center space-x-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                  >
                    <Plus className="w-4 h-4" />
                    <span>Add Transaction</span>
                  </button>
                </div>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="bg-gray-50">
                    <tr>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Date</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Transaction Type</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Description</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Debit</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Credit</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Running Balance</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Counterparty</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-200">
                    {liabilityTransactions.map((transaction) => (
                      <tr key={transaction.id} className="hover:bg-gray-50">
                        <td className="px-6 py-4 text-sm text-gray-900">{transaction.date}</td>
                        <td className="px-6 py-4 text-sm text-gray-900">{transaction.type}</td>
                        <td className="px-6 py-4 text-sm text-gray-900">{transaction.description}</td>
                        <td className="px-6 py-4 text-sm text-gray-900">
                          {transaction.debit > 0 ? formatCurrency(transaction.debit) : '-'}
                        </td>
                        <td className="px-6 py-4 text-sm text-gray-900">
                          {transaction.credit > 0 ? formatCurrency(transaction.credit) : '-'}
                        </td>
                        <td className="px-6 py-4 text-sm font-medium text-gray-900">
                          {formatCurrency(transaction.runningBalance)}
                        </td>
                        <td className="px-6 py-4 text-sm text-gray-900">{transaction.counterparty}</td>
                        <td className="px-6 py-4 text-sm">
                          <div className="flex space-x-2">
                            <button className="text-blue-600 hover:text-blue-800">
                              <Link className="w-4 h-4" />
                            </button>
                            <button className="text-blue-600 hover:text-blue-800">
                              <Edit className="w-4 h-4" />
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
      )}

      {/* Slide-in Panel */}
      {showSlidePanel && (
        <div className="fixed inset-0 bg-black bg-opacity-50 z-50">
          <div className="absolute right-0 top-0 h-full w-full max-w-2xl bg-white shadow-xl">
            <div className="flex flex-col h-full">
              {/* Header */}
              <div className="flex items-center justify-between p-6 border-b border-gray-200">
                <h3 className="text-lg font-semibold text-gray-900">
                  {panelType === 'add-asset' ? 'Add Asset' :
                   panelType === 'edit-asset' ? 'Edit Asset' :
                   panelType === 'add-liability' ? 'Add Liability' :
                   panelType === 'edit-liability' ? 'Edit Liability' :
                   'Add Transaction'}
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
                {(panelType === 'add-asset' || panelType === 'edit-asset') && (
                  <div className="space-y-6">
                    {/* Step 1: Basic Info */}
                    {slideStep === 1 && (
                      <div className="space-y-4">
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">Asset Category</label>
                          <select
                            value={assetFormData.category}
                            onChange={(e) => setAssetFormData(prev => ({ ...prev, category: e.target.value }))}
                            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                          >
                            <option value="">Select category</option>
                            <option value="Financial">Financial</option>
                            <option value="Real Property">Real Property</option>
                            <option value="Vehicle">Vehicle</option>
                            <option value="Intellectual Property">Intellectual Property</option>
                            <option value="General">General</option>
                          </select>
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">Asset Name/Description</label>
                          <input
                            type="text"
                            value={assetFormData.name}
                            onChange={(e) => setAssetFormData(prev => ({ ...prev, name: e.target.value }))}
                            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                          />
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">Status</label>
                          <select
                            value={assetFormData.status}
                            onChange={(e) => setAssetFormData(prev => ({ ...prev, status: e.target.value }))}
                            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                          >
                            <option value="Active">Active</option>
                            <option value="Inactive">Inactive</option>
                            <option value="Sold">Sold</option>
                            <option value="Pledged">Pledged</option>
                          </select>
                        </div>
                      </div>
                    )}

                    {/* Step 2: Category-Specific Fields */}
                    {slideStep === 2 && (
                      <div className="space-y-4">
                        <h4 className="font-medium text-gray-900">Category-Specific Information</h4>
                        {renderCategorySpecificFields()}
                      </div>
                    )}

                    {/* Step 3: Valuation & Ownership */}
                    {slideStep === 3 && (
                      <div className="space-y-4">
                        <div className="grid grid-cols-2 gap-4">
                          <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">Valuation Amount</label>
                            <input
                              type="number"
                              value={assetFormData.valuation}
                              onChange={(e) => setAssetFormData(prev => ({ ...prev, valuation: e.target.value }))}
                              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                            />
                          </div>
                          <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">Valuation Date</label>
                            <input
                              type="date"
                              value={assetFormData.valuationDate}
                              onChange={(e) => setAssetFormData(prev => ({ ...prev, valuationDate: e.target.value }))}
                              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                            />
                          </div>
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">Custodian</label>
                          <input
                            type="text"
                            value={assetFormData.custodian}
                            onChange={(e) => setAssetFormData(prev => ({ ...prev, custodian: e.target.value }))}
                            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                          />
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">Beneficial Owner</label>
                          <input
                            type="text"
                            value={assetFormData.beneficialOwner}
                            onChange={(e) => setAssetFormData(prev => ({ ...prev, beneficialOwner: e.target.value }))}
                            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                          />
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">Notes</label>
                          <textarea
                            value={assetFormData.notes}
                            onChange={(e) => setAssetFormData(prev => ({ ...prev, notes: e.target.value }))}
                            rows={3}
                            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                          />
                        </div>
                      </div>
                    )}

                    {/* Step 4: Document Linking */}
                    {slideStep === 4 && (
                      <div className="space-y-4">
                        <h4 className="font-medium text-gray-900">Document Linking</h4>
                        <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center">
                          <Upload className="w-8 h-8 text-gray-400 mx-auto mb-2" />
                          <p className="text-gray-600">Upload Supporting Documents</p>
                          <p className="text-sm text-gray-500 mt-1">PDF, DOC, DOCX up to 10MB</p>
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">Link to Existing Repository Files</label>
                          <div className="space-y-2">
                            <div className="flex items-center space-x-2">
                              <input type="checkbox" className="w-4 h-4 text-blue-600" />
                              <span className="text-sm text-gray-900">Purchase Agreement.pdf</span>
                            </div>
                            <div className="flex items-center space-x-2">
                              <input type="checkbox" className="w-4 h-4 text-blue-600" />
                              <span className="text-sm text-gray-900">Valuation Report.pdf</span>
                            </div>
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                )}

                {(panelType === 'add-liability' || panelType === 'edit-liability') && (
                  <div className="space-y-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Category</label>
                      <select
                        value={liabilityFormData.category}
                        onChange={(e) => setLiabilityFormData(prev => ({ ...prev, category: e.target.value }))}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                      >
                        <option value="">Select category</option>
                        <option value="Loan">Loan</option>
                        <option value="Mortgage">Mortgage</option>
                        <option value="Lease">Lease</option>
                        <option value="Credit Line">Credit Line</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Liability Name</label>
                      <input
                        type="text"
                        value={liabilityFormData.name}
                        onChange={(e) => setLiabilityFormData(prev => ({ ...prev, name: e.target.value }))}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Lender</label>
                      <input
                        type="text"
                        value={liabilityFormData.lender}
                        onChange={(e) => setLiabilityFormData(prev => ({ ...prev, lender: e.target.value }))}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                      />
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Original Amount</label>
                        <input
                          type="number"
                          value={liabilityFormData.originalAmount}
                          onChange={(e) => setLiabilityFormData(prev => ({ ...prev, originalAmount: e.target.value }))}
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Current Balance</label>
                        <input
                          type="number"
                          value={liabilityFormData.currentBalance}
                          onChange={(e) => setLiabilityFormData(prev => ({ ...prev, currentBalance: e.target.value }))}
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                        />
                      </div>
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Interest Rate</label>
                        <input
                          type="text"
                          value={liabilityFormData.interestRate}
                          onChange={(e) => setLiabilityFormData(prev => ({ ...prev, interestRate: e.target.value }))}
                          placeholder="e.g., 3.5%"
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Maturity Date</label>
                        <input
                          type="date"
                          value={liabilityFormData.maturityDate}
                          onChange={(e) => setLiabilityFormData(prev => ({ ...prev, maturityDate: e.target.value }))}
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                        />
                      </div>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Collateral Assets</label>
                      <div className="space-y-2">
                        {assets.map(asset => (
                          <div key={asset.id} className="flex items-center space-x-2">
                            <input
                              type="checkbox"
                              checked={liabilityFormData.collateralAssets.includes(asset.name)}
                              onChange={(e) => {
                                if (e.target.checked) {
                                  setLiabilityFormData(prev => ({
                                    ...prev,
                                    collateralAssets: [...prev.collateralAssets, asset.name]
                                  }));
                                } else {
                                  setLiabilityFormData(prev => ({
                                    ...prev,
                                    collateralAssets: prev.collateralAssets.filter(name => name !== asset.name)
                                  }));
                                }
                              }}
                              className="w-4 h-4 text-blue-600"
                            />
                            <span className="text-sm text-gray-900">{asset.name}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                )}

                {panelType === 'add-transaction' && (
                  <div className="space-y-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Date</label>
                      <input
                        type="date"
                        value={transactionFormData.date}
                        onChange={(e) => setTransactionFormData(prev => ({ ...prev, date: e.target.value }))}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Transaction Type</label>
                      <select
                        value={transactionFormData.type}
                        onChange={(e) => setTransactionFormData(prev => ({ ...prev, type: e.target.value }))}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                      >
                        <option value="">Select type</option>
                        {activeTab === 'assets' ? (
                          <>
                            <option value="Purchase">Purchase</option>
                            <option value="Sale">Sale</option>
                            <option value="Valuation Update">Valuation Update</option>
                            <option value="Transfer">Transfer</option>
                          </>
                        ) : (
                          <>
                            <option value="Drawdown">Drawdown</option>
                            <option value="Interest Payment">Interest Payment</option>
                            <option value="Principal Repayment">Principal Repayment</option>
                            <option value="Fee Payment">Fee Payment</option>
                          </>
                        )}
                      </select>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Description</label>
                      <input
                        type="text"
                        value={transactionFormData.description}
                        onChange={(e) => setTransactionFormData(prev => ({ ...prev, description: e.target.value }))}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Amount</label>
                      <input
                        type="number"
                        value={transactionFormData.amount}
                        onChange={(e) => setTransactionFormData(prev => ({ ...prev, amount: e.target.value }))}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Counterparty</label>
                      <input
                        type="text"
                        value={transactionFormData.counterparty}
                        onChange={(e) => setTransactionFormData(prev => ({ ...prev, counterparty: e.target.value }))}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                      />
                    </div>
                  </div>
                )}
              </div>

              {/* Footer */}
              <div className="border-t border-gray-200 p-6">
                <div className="flex justify-between">
                  {slideStep > 1 && (panelType === 'add-asset' || panelType === 'edit-asset') && (
                    <button
                      onClick={() => setSlideStep(slideStep - 1)}
                      className="flex items-center space-x-2 px-4 py-2 text-gray-600 border border-gray-300 rounded-lg hover:bg-gray-50"
                    >
                      <ChevronLeft className="w-4 h-4" />
                      <span>Back</span>
                    </button>
                  )}
                  <div className="ml-auto">
                    {(panelType === 'add-asset' || panelType === 'edit-asset') && slideStep < 4 && (
                      <button
                        onClick={() => setSlideStep(slideStep + 1)}
                        className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
                      >
                        Continue
                      </button>
                    )}
                    {((panelType === 'add-asset' || panelType === 'edit-asset') && slideStep === 4) ||
                     panelType === 'add-liability' || panelType === 'edit-liability' || panelType === 'add-transaction' && (
                      <button
                        onClick={handleSave}
                        className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
                      >
                        {panelType?.includes('add') ? 'Save' : 'Update'}
                      </button>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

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
                Are you sure you want to delete "{deletingItem.name}"? This action cannot be undone.
              </p>
              <div className="flex space-x-3">
                <button
                  onClick={confirmDelete}
                  className="flex-1 px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700"
                >
                  Delete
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

export default EntityDetailPageAssetsLiabilities;