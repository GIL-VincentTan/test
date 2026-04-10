import React, { useState } from 'react';
import { Plus, Search, Eye, Download, CreditCard as Edit, CheckCircle, Clock, XCircle, X, ChevronLeft, ChevronRight, TrendingUp, FileText, Calendar, AlertTriangle } from 'lucide-react';

interface MasterFileDetailAEOIReportingProps {
  masterFileId: number | string;
  reportingYear: string;
}

const MasterFileDetailAEOIReporting: React.FC<MasterFileDetailAEOIReportingProps> = ({ 
  masterFileId, 
  reportingYear 
}) => {
  const [showSlidePanel, setShowSlidePanel] = useState(false);
  const [panelType, setPanelType] = useState<'prepare' | 'view' | 'amend' | null>(null);
  const [selectedRecord, setSelectedRecord] = useState<any>(null);
  const [filters, setFilters] = useState({
    status: 'All',
    jurisdiction: 'All',
    search: ''
  });

  // Mock reportable accounts data
  const reportableAccounts = [
    {
      id: 1,
      accountHolder: 'John Anderson',
      accountNumber: 'ACC-001-2024',
      accountType: 'Custodial Account',
      reportableJurisdiction: 'United States',
      accountBalance: '1,250,000',
      reportingStatus: 'Included',
      lastReviewed: '15/12/2024'
    },
    {
      id: 2,
      accountHolder: 'Global Investment Trust',
      accountNumber: 'ACC-002-2024',
      accountType: 'Investment Account',
      reportableJurisdiction: 'United Kingdom',
      accountBalance: '2,750,000',
      reportingStatus: 'Included',
      lastReviewed: '14/12/2024'
    },
    {
      id: 3,
      accountHolder: 'Alpha Beta Partnership',
      accountNumber: 'ACC-003-2024',
      accountType: 'Deposit Account',
      reportableJurisdiction: 'Australia',
      accountBalance: '850,000',
      reportingStatus: 'Pending Review',
      lastReviewed: '10/12/2024'
    },
    {
      id: 4,
      accountHolder: 'Michael Wong',
      accountNumber: 'ACC-004-2024',
      accountType: 'Savings Account',
      reportableJurisdiction: 'Malaysia',
      accountBalance: '425,000',
      reportingStatus: 'Excluded',
      lastReviewed: '12/12/2024'
    }
  ];

  // Mock filing history data
  const filingHistory = [
    {
      id: 1,
      reportingYear: '2023',
      filingDate: '31/05/2024',
      reportedAccounts: 45,
      jurisdictionsReported: 8,
      filingReference: 'CRS-2023-SG-001',
      status: 'Accepted',
      totalReportedAmount: '125,750,000'
    },
    {
      id: 2,
      reportingYear: '2022',
      filingDate: '31/05/2023',
      reportedAccounts: 38,
      jurisdictionsReported: 6,
      filingReference: 'CRS-2022-SG-001',
      status: 'Accepted',
      totalReportedAmount: '98,250,000'
    },
    {
      id: 3,
      reportingYear: '2021',
      filingDate: '31/05/2022',
      reportedAccounts: 32,
      jurisdictionsReported: 5,
      filingReference: 'CRS-2021-SG-001',
      status: 'Accepted',
      totalReportedAmount: '87,500,000'
    }
  ];

  const currentYearData = {
    filingDeadline: '31 May 2025',
    daysRemaining: 152,
    preparationStatus: 'Data Collection',
    filingMethod: 'XML Upload',
    assignedPreparer: 'Sarah Chen',
    totalAccounts: reportableAccounts.length,
    includedAccounts: reportableAccounts.filter(acc => acc.reportingStatus === 'Included').length,
    pendingReview: reportableAccounts.filter(acc => acc.reportingStatus === 'Pending Review').length
  };

  const handleOpenPanel = (type: 'prepare' | 'view' | 'amend', record?: any) => {
    setPanelType(type);
    setSelectedRecord(record || null);
    setShowSlidePanel(true);
  };

  const getStatusIcon = (status: string) => {
    switch (status.toLowerCase()) {
      case 'accepted':
      case 'included':
      case 'completed':
        return <CheckCircle className="w-4 h-4 text-green-600" />;
      case 'pending':
      case 'pending review':
      case 'data collection':
        return <Clock className="w-4 h-4 text-yellow-600" />;
      case 'rejected':
      case 'excluded':
      case 'failed':
        return <XCircle className="w-4 h-4 text-red-600" />;
      default:
        return <Clock className="w-4 h-4 text-gray-400" />;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status.toLowerCase()) {
      case 'accepted':
      case 'included':
      case 'completed':
        return 'bg-green-100 text-green-800';
      case 'pending':
      case 'pending review':
      case 'data collection':
        return 'bg-yellow-100 text-yellow-800';
      case 'rejected':
      case 'excluded':
      case 'failed':
        return 'bg-red-100 text-red-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const filteredAccounts = reportableAccounts.filter(account => {
    const matchesStatus = filters.status === 'All' || account.reportingStatus === filters.status;
    const matchesJurisdiction = filters.jurisdiction === 'All' || account.reportableJurisdiction === filters.jurisdiction;
    const matchesSearch = filters.search === '' || 
      account.accountHolder.toLowerCase().includes(filters.search.toLowerCase()) ||
      account.accountNumber.toLowerCase().includes(filters.search.toLowerCase());
    return matchesStatus && matchesJurisdiction && matchesSearch;
  });

  return (
    <div className="space-y-6">
      {/* Current Year Reporting */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200">
        <div className="p-6 border-b border-gray-200">
          <div className="flex items-center justify-between">
            <h4 className="text-lg font-semibold text-gray-900">Current Year Reporting ({reportingYear})</h4>
            <button
              onClick={() => handleOpenPanel('prepare')}
              className="flex items-center space-x-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
            >
              <TrendingUp className="w-4 h-4" />
              <span>Prepare Annual Report</span>
            </button>
          </div>
        </div>
        <div className="p-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Filing Deadline</label>
              <p className="text-lg font-semibold text-gray-900">{currentYearData.filingDeadline}</p>
              <p className="text-sm text-gray-600">{currentYearData.daysRemaining} days remaining</p>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Preparation Status</label>
              <div className="flex items-center space-x-2">
                {getStatusIcon(currentYearData.preparationStatus)}
                <span className={`px-3 py-1 rounded-full text-sm font-medium ${getStatusColor(currentYearData.preparationStatus)}`}>
                  {currentYearData.preparationStatus}
                </span>
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Filing Method</label>
              <p className="text-sm text-gray-900">{currentYearData.filingMethod}</p>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Assigned Preparer</label>
              <p className="text-sm text-gray-900">{currentYearData.assignedPreparer}</p>
            </div>
          </div>

          {/* Progress Summary */}
          <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 text-center">
              <div className="text-2xl font-bold text-blue-600">{currentYearData.totalAccounts}</div>
              <div className="text-sm text-blue-800">Total Accounts</div>
            </div>
            <div className="bg-green-50 border border-green-200 rounded-lg p-4 text-center">
              <div className="text-2xl font-bold text-green-600">{currentYearData.includedAccounts}</div>
              <div className="text-sm text-green-800">Ready for Reporting</div>
            </div>
            <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4 text-center">
              <div className="text-2xl font-bold text-yellow-600">{currentYearData.pendingReview}</div>
              <div className="text-sm text-yellow-800">Pending Review</div>
            </div>
          </div>
        </div>
      </div>

      {/* Reportable Accounts Filters */}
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
                <option>Included</option>
                <option>Excluded</option>
                <option>Pending Review</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Jurisdiction</label>
              <select
                value={filters.jurisdiction}
                onChange={(e) => setFilters(prev => ({ ...prev, jurisdiction: e.target.value }))}
                className="px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option>All</option>
                <option>United States</option>
                <option>United Kingdom</option>
                <option>Australia</option>
                <option>Malaysia</option>
              </select>
            </div>
            <div className="flex-1 max-w-md">
              <label className="block text-sm font-medium text-gray-700 mb-1">Search</label>
              <div className="relative">
                <Search className="w-5 h-5 text-gray-400 absolute left-3 top-1/2 transform -translate-y-1/2" />
                <input
                  type="text"
                  placeholder="Search by account holder or number"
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
              Export Data
            </button>
          </div>
        </div>
      </div>

      {/* Reportable Accounts */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200">
        <div className="p-6 border-b border-gray-200">
          <h4 className="text-lg font-semibold text-gray-900">Reportable Accounts</h4>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Account Holder</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Account Number</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Account Type</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Reportable Jurisdiction</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Account Balance</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Reporting Status</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Last Reviewed</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {filteredAccounts.map((account) => (
                <tr key={account.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4 text-sm font-medium text-blue-600 hover:text-blue-800 cursor-pointer">
                    {account.accountHolder}
                  </td>
                  <td className="px-6 py-4 text-sm font-mono text-gray-900">{account.accountNumber}</td>
                  <td className="px-6 py-4 text-sm text-gray-900">{account.accountType}</td>
                  <td className="px-6 py-4 text-sm text-gray-900">{account.reportableJurisdiction}</td>
                  <td className="px-6 py-4 text-sm text-gray-900">USD {account.accountBalance}</td>
                  <td className="px-6 py-4">
                    <div className="flex items-center space-x-2">
                      {getStatusIcon(account.reportingStatus)}
                      <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(account.reportingStatus)}`}>
                        {account.reportingStatus}
                      </span>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-sm text-gray-900">{account.lastReviewed}</td>
                  <td className="px-6 py-4">
                    <div className="flex space-x-2">
                      <button 
                        onClick={() => handleOpenPanel('view', account)}
                        className="text-blue-600 hover:text-blue-800 transition-colors" 
                        title="View Details"
                      >
                        <Eye className="w-4 h-4" />
                      </button>
                      <button className="text-green-600 hover:text-green-800 transition-colors" title="Edit Status">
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

      {/* Filing History */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200">
        <div className="p-6 border-b border-gray-200">
          <h4 className="text-lg font-semibold text-gray-900">Filing History</h4>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Reporting Year</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Filing Date</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Reported Accounts</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Jurisdictions</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Total Amount</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Filing Reference</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Status</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {filingHistory.map((filing) => (
                <tr key={filing.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4 text-sm font-medium text-gray-900">{filing.reportingYear}</td>
                  <td className="px-6 py-4 text-sm text-gray-900">{filing.filingDate}</td>
                  <td className="px-6 py-4 text-sm text-gray-900">{filing.reportedAccounts}</td>
                  <td className="px-6 py-4 text-sm text-gray-900">{filing.jurisdictionsReported}</td>
                  <td className="px-6 py-4 text-sm text-gray-900">USD {filing.totalReportedAmount}</td>
                  <td className="px-6 py-4 text-sm font-mono text-gray-900">{filing.filingReference}</td>
                  <td className="px-6 py-4">
                    <div className="flex items-center space-x-2">
                      {getStatusIcon(filing.status)}
                      <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(filing.status)}`}>
                        {filing.status}
                      </span>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex space-x-2">
                      <button 
                        onClick={() => handleOpenPanel('view', filing)}
                        className="text-blue-600 hover:text-blue-800 transition-colors" 
                        title="View"
                      >
                        <Eye className="w-4 h-4" />
                      </button>
                      <button className="text-green-600 hover:text-green-800 transition-colors" title="Download">
                        <Download className="w-4 h-4" />
                      </button>
                      <button 
                        onClick={() => handleOpenPanel('amend', filing)}
                        className="text-purple-600 hover:text-purple-800 transition-colors" 
                        title="Amend"
                      >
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

      {/* Slide-in Panel */}
      {showSlidePanel && (
        <div className="fixed inset-0 bg-black bg-opacity-50 z-50">
          <div className="absolute right-0 top-0 h-full w-full max-w-3xl bg-white shadow-xl">
            <div className="flex flex-col h-full">
              {/* Header */}
              <div className="flex items-center justify-between p-6 border-b border-gray-200">
                <h3 className="text-lg font-semibold text-gray-900">
                  {panelType === 'prepare' ? 'Prepare Annual Report' :
                   panelType === 'view' ? 'View Filing Details' :
                   'Amend Filing'}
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
                {panelType === 'prepare' && (
                  <div className="space-y-6">
                    <div className="bg-purple-50 border border-purple-200 rounded-lg p-4">
                      <h4 className="font-medium text-purple-800 mb-2">Annual Report Preparation</h4>
                      <p className="text-sm text-purple-700">
                        Prepare and validate the annual AEOI report for {reportingYear}.
                      </p>
                    </div>

                    <div className="space-y-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Reporting Period</label>
                        <input
                          type="text"
                          value={reportingYear}
                          disabled
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg bg-gray-50"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Filing Deadline</label>
                        <input
                          type="date"
                          value="2025-05-31"
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Assigned Preparer</label>
                        <select className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500">
                          <option>Sarah Chen</option>
                          <option>Mike Johnson</option>
                          <option>Lisa Wong</option>
                        </select>
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Filing Method</label>
                        <select className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500">
                          <option>XML Upload</option>
                          <option>Manual Entry</option>
                          <option>API Submission</option>
                        </select>
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Preparation Notes</label>
                        <textarea
                          rows={4}
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                          placeholder="Notes about the preparation process..."
                        />
                      </div>
                    </div>

                    {/* Data Validation Summary */}
                    <div className="bg-gray-50 border border-gray-200 rounded-lg p-4">
                      <h5 className="font-medium text-gray-900 mb-3">Data Validation Summary</h5>
                      <div className="grid grid-cols-2 gap-4 text-sm">
                        <div className="flex items-center space-x-2">
                          <CheckCircle className="w-4 h-4 text-green-600" />
                          <span>Valid Self-Certifications: 3</span>
                        </div>
                        <div className="flex items-center space-x-2">
                          <XCircle className="w-4 h-4 text-red-600" />
                          <span>Expired Certifications: 1</span>
                        </div>
                        <div className="flex items-center space-x-2">
                          <CheckCircle className="w-4 h-4 text-green-600" />
                          <span>Complete Account Data: 4</span>
                        </div>
                        <div className="flex items-center space-x-2">
                          <AlertTriangle className="w-4 h-4 text-yellow-600" />
                          <span>Pending Reviews: 1</span>
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {panelType === 'view' && selectedRecord && (
                  <div className="space-y-6">
                    <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                      <h4 className="font-medium text-blue-800 mb-2">Filing Details</h4>
                      <p className="text-sm text-blue-700">
                        {selectedRecord.reportingYear ? 
                          `Viewing filing details for ${selectedRecord.reportingYear}` :
                          `Viewing account details for ${selectedRecord.accountHolder}`
                        }
                      </p>
                    </div>

                    {selectedRecord.reportingYear ? (
                      // Filing details view
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div>
                          <h5 className="font-medium text-gray-900 mb-3">Filing Information</h5>
                          <div className="space-y-2 text-sm">
                            <div><span className="font-medium">Reporting Year:</span> {selectedRecord.reportingYear}</div>
                            <div><span className="font-medium">Filing Date:</span> {selectedRecord.filingDate}</div>
                            <div><span className="font-medium">Filing Reference:</span> {selectedRecord.filingReference}</div>
                            <div className="flex items-center space-x-2">
                              <span className="font-medium">Status:</span>
                              {getStatusIcon(selectedRecord.status)}
                              <span>{selectedRecord.status}</span>
                            </div>
                          </div>
                        </div>
                        <div>
                          <h5 className="font-medium text-gray-900 mb-3">Reporting Summary</h5>
                          <div className="space-y-2 text-sm">
                            <div><span className="font-medium">Reported Accounts:</span> {selectedRecord.reportedAccounts}</div>
                            <div><span className="font-medium">Jurisdictions:</span> {selectedRecord.jurisdictionsReported}</div>
                            <div><span className="font-medium">Total Amount:</span> USD {selectedRecord.totalReportedAmount}</div>
                          </div>
                        </div>
                      </div>
                    ) : (
                      // Account details view
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div>
                          <h5 className="font-medium text-gray-900 mb-3">Account Information</h5>
                          <div className="space-y-2 text-sm">
                            <div><span className="font-medium">Account Holder:</span> {selectedRecord.accountHolder}</div>
                            <div><span className="font-medium">Account Number:</span> {selectedRecord.accountNumber}</div>
                            <div><span className="font-medium">Account Type:</span> {selectedRecord.accountType}</div>
                            <div><span className="font-medium">Balance:</span> USD {selectedRecord.accountBalance}</div>
                          </div>
                        </div>
                        <div>
                          <h5 className="font-medium text-gray-900 mb-3">Reporting Details</h5>
                          <div className="space-y-2 text-sm">
                            <div><span className="font-medium">Reportable Jurisdiction:</span> {selectedRecord.reportableJurisdiction}</div>
                            <div className="flex items-center space-x-2">
                              <span className="font-medium">Status:</span>
                              {getStatusIcon(selectedRecord.reportingStatus)}
                              <span>{selectedRecord.reportingStatus}</span>
                            </div>
                            <div><span className="font-medium">Last Reviewed:</span> {selectedRecord.lastReviewed}</div>
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                )}

                {panelType === 'amend' && selectedRecord && (
                  <div className="space-y-6">
                    <div className="bg-orange-50 border border-orange-200 rounded-lg p-4">
                      <h4 className="font-medium text-orange-800 mb-2">Amend Filing</h4>
                      <p className="text-sm text-orange-700">
                        Submit an amendment for {selectedRecord.reportingYear} filing
                      </p>
                    </div>

                    <div className="space-y-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Amendment Type</label>
                        <select className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500">
                          <option>Correct Account Information</option>
                          <option>Add Missing Accounts</option>
                          <option>Remove Incorrectly Reported Accounts</option>
                          <option>Update Account Balances</option>
                        </select>
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Amendment Date</label>
                        <input
                          type="date"
                          defaultValue={new Date().toISOString().split('T')[0]}
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Reason for Amendment</label>
                        <textarea
                          rows={4}
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                          placeholder="Describe the reason for this amendment..."
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Upload Amended Data</label>
                        <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center">
                          <Upload className="w-8 h-8 text-gray-400 mx-auto mb-2" />
                          <p className="text-gray-600">Upload corrected XML file or supporting documents</p>
                          <p className="text-sm text-gray-500 mt-1">XML, PDF, DOC, DOCX up to 25MB</p>
                        </div>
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
                    onClick={() => setShowSlidePanel(false)}
                    className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
                  >
                    {panelType === 'prepare' ? 'Start Preparation' :
                     panelType === 'amend' ? 'Submit Amendment' :
                     'Close'}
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

export default MasterFileDetailAEOIReporting;