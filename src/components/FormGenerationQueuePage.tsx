import React, { useState, useEffect } from 'react';
import { Search, Check, X, Clock, FileText, CheckCircle, XCircle } from 'lucide-react';
import {
  getFormGenerationQueue,
  updateFormGenerationQueueItem,
  bulkUpdateQueueItems,
  FormGenerationQueue
} from '../services/templateService';
import { useToast } from './shared/ToastContext';
import Pagination from './shared/Pagination';

const FormGenerationQueuePage: React.FC = () => {
  const toast = useToast();
  const [queueItems, setQueueItems] = useState<FormGenerationQueue[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('pending');
  const [selectedItems, setSelectedItems] = useState<string[]>([]);
  const [showDetailPanel, setShowDetailPanel] = useState(false);
  const [selectedItem, setSelectedItem] = useState<FormGenerationQueue | null>(null);
  const [currentPage, setCurrentPage] = useState(1);
  const [rowsPerPage, setRowsPerPage] = useState(25);

  useEffect(() => {
    loadData();
  }, [statusFilter]);

  const loadData = async () => {
    try {
      setLoading(true);
      const data = await getFormGenerationQueue(statusFilter === 'all' ? undefined : statusFilter);
      setQueueItems(data);
    } catch (error) {
      console.error('Error loading queue:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleApprove = async (id: string) => {
    try {
      await updateFormGenerationQueueItem(id, {
        status: 'approved',
        reviewed_by: 'current_user@example.com',
        reviewed_at: new Date().toISOString()
      });
      await loadData();
    } catch (error) {
      console.error('Error approving item:', error);
      toast.error('Error', 'Failed to approve item');
    }
  };

  const handleReject = async (id: string) => {
    const reason = prompt('Please provide a reason for rejection:');
    if (!reason) return;

    try {
      await updateFormGenerationQueueItem(id, {
        status: 'rejected',
        reviewed_by: 'current_user@example.com',
        reviewed_at: new Date().toISOString(),
        notes: reason
      });
      await loadData();
    } catch (error) {
      console.error('Error rejecting item:', error);
      toast.error('Error', 'Failed to reject item');
    }
  };

  const handleBulkApprove = async () => {
    if (selectedItems.length === 0) return;

    try {
      await bulkUpdateQueueItems(selectedItems, {
        status: 'approved',
        reviewed_by: 'current_user@example.com',
        reviewed_at: new Date().toISOString()
      });
      await loadData();
      setSelectedItems([]);
    } catch (error) {
      console.error('Error bulk approving:', error);
      toast.error('Error', 'Failed to approve items');
    }
  };

  const handleBulkReject = async () => {
    if (selectedItems.length === 0) return;

    const reason = prompt('Please provide a reason for rejection:');
    if (!reason) return;

    try {
      await bulkUpdateQueueItems(selectedItems, {
        status: 'rejected',
        reviewed_by: 'current_user@example.com',
        reviewed_at: new Date().toISOString(),
        notes: reason
      });
      await loadData();
      setSelectedItems([]);
    } catch (error) {
      console.error('Error bulk rejecting:', error);
      toast.error('Error', 'Failed to reject items');
    }
  };

  const handleViewDetails = (item: FormGenerationQueue) => {
    setSelectedItem(item);
    setShowDetailPanel(true);
  };

  const handleToggleSelect = (id: string) => {
    setSelectedItems(prev =>
      prev.includes(id) ? prev.filter(i => i !== id) : [...prev, id]
    );
  };

  const handleToggleSelectAll = () => {
    if (selectedItems.length === filteredItems.length) {
      setSelectedItems([]);
    } else {
      setSelectedItems(filteredItems.map(i => i.id));
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'pending':
        return <Clock className="w-4 h-4 text-yellow-500" />;
      case 'approved':
        return <CheckCircle className="w-4 h-4 text-green-500" />;
      case 'rejected':
        return <XCircle className="w-4 h-4 text-red-500" />;
      case 'generated':
        return <FileText className="w-4 h-4 text-blue-500" />;
      default:
        return null;
    }
  };

  const getStatusBadge = (status: string) => {
    const styles = {
      pending: 'bg-yellow-100 text-yellow-800',
      approved: 'bg-green-100 text-green-800',
      rejected: 'bg-red-100 text-red-800',
      generated: 'bg-blue-100 text-blue-800'
    }[status] || 'bg-gray-100 text-gray-800';

    return (
      <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${styles}`}>
        {status.charAt(0).toUpperCase() + status.slice(1)}
      </span>
    );
  };

  useEffect(() => {
    setCurrentPage(1);
  }, [searchTerm, statusFilter]);

  const filteredItems = queueItems.filter(item => {
    const matchesSearch =
      item.entity_name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.triggered_by.toLowerCase().includes(searchTerm.toLowerCase());

    return matchesSearch;
  });

  const paginatedItems = filteredItems.slice(
    (currentPage - 1) * rowsPerPage,
    currentPage * rowsPerPage
  );

  const pendingCount = queueItems.filter(i => i.status === 'pending').length;

  if (loading) {
    return <div className="p-8">Loading...</div>;
  }

  return (
    <div className="bg-gray-50 min-h-full">
      <div className="bg-slate-700 text-white px-8 py-4 h-16 flex items-center justify-between">
        <div className="flex items-center space-x-4">
          <h1 className="text-xl font-semibold">Form Generation Queue</h1>
          {pendingCount > 0 && (
            <span className="px-3 py-1 bg-yellow-500 text-white rounded-full text-sm font-medium">
              {pendingCount} Pending
            </span>
          )}
        </div>
      </div>

      <div className="p-8">
        <div className="mb-6">
          <div className="flex items-center space-x-4 mb-4">
            <div className="flex-1 relative">
              <Search className="w-5 h-5 text-gray-400 absolute left-3 top-1/2 transform -translate-y-1/2" />
              <input
                type="text"
                placeholder="Search queue items..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 w-full"
              />
            </div>

            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="all">All Status</option>
              <option value="pending">Pending</option>
              <option value="approved">Approved</option>
              <option value="rejected">Rejected</option>
              <option value="generated">Generated</option>
            </select>
          </div>

          {selectedItems.length > 0 && statusFilter === 'pending' && (
            <div className="flex items-center space-x-3 mb-4 p-3 bg-blue-50 rounded-lg border border-blue-200">
              <span className="text-sm text-gray-700 font-medium">
                {selectedItems.length} selected
              </span>
              <button
                onClick={handleBulkApprove}
                className="flex items-center space-x-1 px-3 py-1 text-sm bg-green-600 text-white rounded hover:bg-green-700"
              >
                <Check className="w-4 h-4" />
                <span>Bulk Approve</span>
              </button>
              <button
                onClick={handleBulkReject}
                className="flex items-center space-x-1 px-3 py-1 text-sm bg-red-600 text-white rounded hover:bg-red-700"
              >
                <X className="w-4 h-4" />
                <span>Bulk Reject</span>
              </button>
              <button
                onClick={() => setSelectedItems([])}
                className="px-3 py-1 text-sm text-gray-600 hover:text-gray-800"
              >
                Clear Selection
              </button>
            </div>
          )}
        </div>

        <div className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50">
                <tr>
                  {statusFilter === 'pending' && (
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                      <input
                        type="checkbox"
                        checked={selectedItems.length === filteredItems.length && filteredItems.length > 0}
                        onChange={handleToggleSelectAll}
                        className="rounded"
                      />
                    </th>
                  )}
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Entity Name</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Form Template</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Triggered By</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Triggered Date</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Status</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {paginatedItems.map((item) => (
                  <tr key={item.id} className="hover:bg-gray-50">
                    {statusFilter === 'pending' && (
                      <td className="px-6 py-4">
                        <input
                          type="checkbox"
                          checked={selectedItems.includes(item.id)}
                          onChange={() => handleToggleSelect(item.id)}
                          className="rounded"
                        />
                      </td>
                    )}
                    <td className="px-6 py-4">
                      <div className="text-sm font-medium text-gray-900">{item.entity_name}</div>
                      <div className="text-xs text-gray-500">{item.entity_type} #{item.entity_id}</div>
                    </td>
                    <td className="px-6 py-4 text-sm text-gray-900">Form Template</td>
                    <td className="px-6 py-4 text-sm text-gray-900">{item.triggered_by}</td>
                    <td className="px-6 py-4 text-sm text-gray-900">
                      {new Date(item.triggered_at).toLocaleDateString()} {new Date(item.triggered_at).toLocaleTimeString()}
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center space-x-2">
                        {getStatusIcon(item.status)}
                        {getStatusBadge(item.status)}
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex space-x-2">
                        {item.status === 'pending' && (
                          <>
                            <button
                              onClick={() => handleApprove(item.id)}
                              className="text-green-600 hover:text-green-800"
                              title="Approve"
                            >
                              <Check className="w-4 h-4" />
                            </button>
                            <button
                              onClick={() => handleReject(item.id)}
                              className="text-red-600 hover:text-red-800"
                              title="Reject"
                            >
                              <X className="w-4 h-4" />
                            </button>
                          </>
                        )}
                        <button
                          onClick={() => handleViewDetails(item)}
                          className="text-blue-600 hover:text-blue-800"
                          title="View Details"
                        >
                          <FileText className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {filteredItems.length > 0 && (
            <Pagination
              currentPage={currentPage}
              totalItems={filteredItems.length}
              rowsPerPage={rowsPerPage}
              onPageChange={setCurrentPage}
              onRowsPerPageChange={(rows) => { setRowsPerPage(rows); setCurrentPage(1); }}
            />
          )}
        </div>

        {filteredItems.length === 0 && (
          <div className="text-center py-12 text-gray-500">
            No queue items found
          </div>
        )}
      </div>

      {showDetailPanel && selectedItem && (
        <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex justify-end">
          <div className="bg-white w-full max-w-2xl h-full overflow-auto">
            <div className="sticky top-0 bg-white border-b border-gray-200 px-6 py-4 flex items-center justify-between">
              <h3 className="text-lg font-semibold text-gray-900">Queue Item Details</h3>
              <button
                onClick={() => setShowDetailPanel(false)}
                className="p-2 text-gray-400 hover:text-gray-600"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-6 space-y-6">
              <div>
                <h4 className="text-md font-semibold text-gray-900 mb-4">Entity Information</h4>
                <div className="space-y-2 text-sm">
                  <div className="flex">
                    <span className="font-medium text-gray-700 w-32">Entity Name:</span>
                    <span className="text-gray-900">{selectedItem.entity_name}</span>
                  </div>
                  <div className="flex">
                    <span className="font-medium text-gray-700 w-32">Entity Type:</span>
                    <span className="text-gray-900">{selectedItem.entity_type}</span>
                  </div>
                  <div className="flex">
                    <span className="font-medium text-gray-700 w-32">Entity ID:</span>
                    <span className="text-gray-900">{selectedItem.entity_id}</span>
                  </div>
                </div>
              </div>

              <div>
                <h4 className="text-md font-semibold text-gray-900 mb-4">Trigger Information</h4>
                <div className="space-y-2 text-sm">
                  <div className="flex">
                    <span className="font-medium text-gray-700 w-32">Triggered By:</span>
                    <span className="text-gray-900">{selectedItem.triggered_by}</span>
                  </div>
                  <div className="flex">
                    <span className="font-medium text-gray-700 w-32">Triggered At:</span>
                    <span className="text-gray-900">
                      {new Date(selectedItem.triggered_at).toLocaleString()}
                    </span>
                  </div>
                </div>
              </div>

              <div>
                <h4 className="text-md font-semibold text-gray-900 mb-4">Status</h4>
                <div className="space-y-2 text-sm">
                  <div className="flex items-center space-x-2">
                    {getStatusIcon(selectedItem.status)}
                    {getStatusBadge(selectedItem.status)}
                  </div>
                  {selectedItem.reviewed_by && (
                    <>
                      <div className="flex">
                        <span className="font-medium text-gray-700 w-32">Reviewed By:</span>
                        <span className="text-gray-900">{selectedItem.reviewed_by}</span>
                      </div>
                      <div className="flex">
                        <span className="font-medium text-gray-700 w-32">Reviewed At:</span>
                        <span className="text-gray-900">
                          {selectedItem.reviewed_at ? new Date(selectedItem.reviewed_at).toLocaleString() : 'N/A'}
                        </span>
                      </div>
                    </>
                  )}
                  {selectedItem.notes && (
                    <div>
                      <span className="font-medium text-gray-700 block mb-1">Notes:</span>
                      <p className="text-gray-900 bg-gray-50 p-3 rounded-lg">{selectedItem.notes}</p>
                    </div>
                  )}
                </div>
              </div>

              {selectedItem.status === 'pending' && (
                <div className="flex space-x-3 pt-4 border-t">
                  <button
                    onClick={() => {
                      handleApprove(selectedItem.id);
                      setShowDetailPanel(false);
                    }}
                    className="flex-1 flex items-center justify-center space-x-2 px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700"
                  >
                    <Check className="w-4 h-4" />
                    <span>Approve</span>
                  </button>
                  <button
                    onClick={() => {
                      handleReject(selectedItem.id);
                      setShowDetailPanel(false);
                    }}
                    className="flex-1 flex items-center justify-center space-x-2 px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700"
                  >
                    <X className="w-4 h-4" />
                    <span>Reject</span>
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default FormGenerationQueuePage;
