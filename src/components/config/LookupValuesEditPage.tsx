import React, { useState, useEffect } from 'react';
import { ArrowLeft, Plus, CreditCard as Edit, Trash2, ChevronUp, ChevronDown } from 'lucide-react';
import {
  getLookupValues,
  createLookupValue,
  updateLookupValue,
  deleteLookupValue,
  LookupTable,
  LookupValue
} from '../../services/configurationService';
import SlideInPanel from '../shared/SlideInPanel';
import ConfirmationModal from '../shared/ConfirmationModal';
import Pagination from '../shared/Pagination';

interface LookupValuesEditPageProps {
  table: LookupTable;
  onBack: () => void;
}

const LookupValuesEditPage: React.FC<LookupValuesEditPageProps> = ({ table, onBack }) => {
  const [lookupValues, setLookupValues] = useState<LookupValue[]>([]);
  const [loading, setLoading] = useState(true);
  const [showPanel, setShowPanel] = useState(false);
  const [editingValue, setEditingValue] = useState<LookupValue | null>(null);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [showErrorModal, setShowErrorModal] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const [rowsPerPage, setRowsPerPage] = useState(25);
  const [errorMessage, setErrorMessage] = useState('');
  const [valueToDelete, setValueToDelete] = useState<LookupValue | null>(null);
  const [formData, setFormData] = useState({
    code: '',
    name: '',
    status: 'Active'
  });

  useEffect(() => {
    loadLookupValues();
  }, [table.id]);

  const loadLookupValues = async () => {
    try {
      setLoading(true);
      const values = await getLookupValues(table.id);
      setLookupValues(values);
    } catch (error) {
      console.error('Error loading lookup values:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleOpenPanel = (value?: LookupValue) => {
    if (value) {
      setEditingValue(value);
      setFormData({
        code: value.code,
        name: value.name,
        status: value.status
      });
    } else {
      setEditingValue(null);
      setFormData({
        code: '',
        name: '',
        status: 'Active'
      });
    }
    setShowPanel(true);
  };

  const handleSave = async () => {
    try {
      if (editingValue) {
        await updateLookupValue(editingValue.id, formData);
      } else {
        await createLookupValue({
          lookup_table_id: table.id,
          code: formData.code,
          name: formData.name,
          status: formData.status,
          sort_order: lookupValues.length
        });
      }
      await loadLookupValues();
      setShowPanel(false);
    } catch (error) {
      console.error('Error saving lookup value:', error);
      setErrorMessage('Failed to save lookup value');
      setShowErrorModal(true);
    }
  };

  const handleDeleteClick = (value: LookupValue) => {
    setValueToDelete(value);
    setShowDeleteModal(true);
  };

  const handleDeleteConfirm = async () => {
    if (!valueToDelete) return;

    try {
      await deleteLookupValue(valueToDelete.id);
      await loadLookupValues();
      setValueToDelete(null);
      setShowDeleteModal(false);
    } catch (error: any) {
      console.error('Error deleting lookup value:', error);

      let errorMsg = 'Failed to delete lookup value';

      if (error.message && error.message.includes('foreign key constraint')) {
        errorMsg = `Cannot delete "${valueToDelete.name}" because it is currently being used by other records. Please remove all references to this value before deleting it.`;
      } else if (error.message && error.message.includes('still referenced')) {
        errorMsg = `Cannot delete "${valueToDelete.name}" because it is still referenced by other records in the system.`;
      }

      setErrorMessage(errorMsg);
      setShowErrorModal(true);
      setShowDeleteModal(false);
      setValueToDelete(null);
    }
  };

  const handleToggleStatus = async (value: LookupValue) => {
    try {
      await updateLookupValue(value.id, {
        status: value.status === 'Active' ? 'Inactive' : 'Active'
      });
      await loadLookupValues();
    } catch (error) {
      console.error('Error updating lookup value:', error);
    }
  };

  const handleMoveUp = async (value: LookupValue, index: number) => {
    if (index === 0) return;

    try {
      const previousValue = lookupValues[index - 1];
      const currentOrder = value.sort_order;
      const previousOrder = previousValue.sort_order;

      await updateLookupValue(value.id, { sort_order: previousOrder });
      await updateLookupValue(previousValue.id, { sort_order: currentOrder });
      await loadLookupValues();
    } catch (error) {
      console.error('Error updating sort order:', error);
    }
  };

  const handleMoveDown = async (value: LookupValue, index: number) => {
    if (index === lookupValues.length - 1) return;

    try {
      const nextValue = lookupValues[index + 1];
      const currentOrder = value.sort_order;
      const nextOrder = nextValue.sort_order;

      await updateLookupValue(value.id, { sort_order: nextOrder });
      await updateLookupValue(nextValue.id, { sort_order: currentOrder });
      await loadLookupValues();
    } catch (error) {
      console.error('Error updating sort order:', error);
    }
  };

  const handleSortOrderChange = async (value: LookupValue, newOrder: number) => {
    if (newOrder < 0 || newOrder === value.sort_order) return;

    try {
      await updateLookupValue(value.id, { sort_order: newOrder });
      await loadLookupValues();
    } catch (error) {
      console.error('Error updating sort order:', error);
    }
  };

  if (loading) {
    return <div className="p-8">Loading...</div>;
  }

  return (
    <div className="p-8">
      <div className="mb-6">
        <button
          onClick={onBack}
          className="flex items-center space-x-2 text-blue-600 hover:text-blue-800 mb-4"
        >
          <ArrowLeft className="w-5 h-5" />
          <span>Back to Lookup Tables</span>
        </button>

        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-lg font-semibold text-gray-900">{table.table_name}</h3>
            {table.description && (
              <p className="text-sm text-gray-600 mt-1">{table.description}</p>
            )}
          </div>

          <button
            onClick={() => handleOpenPanel()}
            className="flex items-center space-x-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
          >
            <Plus className="w-4 h-4" />
            <span>Add Value</span>
          </button>
        </div>
      </div>

      <div className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Code</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Name</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Status</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Sort Order</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {lookupValues.slice((currentPage - 1) * rowsPerPage, currentPage * rowsPerPage).map((value, index) => (
                <tr key={value.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4 text-sm font-medium text-gray-900">{value.code}</td>
                  <td className="px-6 py-4 text-sm text-gray-900">{value.name}</td>
                  <td className="px-6 py-4">
                    <button
                      onClick={() => handleToggleStatus(value)}
                      className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${
                        value.status === 'Active' ? 'bg-green-100 text-green-800' : 'bg-gray-100 text-gray-800'
                      }`}
                    >
                      {value.status}
                    </button>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center space-x-2">
                      <input
                        type="number"
                        value={value.sort_order}
                        onChange={(e) => handleSortOrderChange(value, parseInt(e.target.value))}
                        className="w-20 px-2 py-1 border border-gray-300 rounded text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                      />
                      <div className="flex flex-col">
                        <button
                          onClick={() => handleMoveUp(value, index)}
                          disabled={index === 0}
                          className={`p-0.5 ${
                            index === 0
                              ? 'text-gray-300 cursor-not-allowed'
                              : 'text-gray-600 hover:text-blue-600'
                          }`}
                          title="Move up"
                        >
                          <ChevronUp className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => handleMoveDown(value, index)}
                          disabled={index === lookupValues.length - 1}
                          className={`p-0.5 ${
                            index === lookupValues.length - 1
                              ? 'text-gray-300 cursor-not-allowed'
                              : 'text-gray-600 hover:text-blue-600'
                          }`}
                          title="Move down"
                        >
                          <ChevronDown className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex space-x-2">
                      <button
                        onClick={() => handleOpenPanel(value)}
                        className="text-blue-600 hover:text-blue-800"
                        title="Edit"
                      >
                        <Edit className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => handleDeleteClick(value)}
                        className="text-red-600 hover:text-red-800"
                        title="Delete"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
              {lookupValues.length === 0 && (
                <tr>
                  <td colSpan={5} className="px-6 py-8 text-center text-gray-500">
                    No lookup values found. Click "Add Value" to create one.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        <Pagination
          currentPage={currentPage}
          totalItems={lookupValues.length}
          rowsPerPage={rowsPerPage}
          onPageChange={setCurrentPage}
          onRowsPerPageChange={(rows) => { setRowsPerPage(rows); setCurrentPage(1); }}
        />
      </div>

      <SlideInPanel
        isOpen={showPanel}
        onClose={() => setShowPanel(false)}
        title={editingValue ? 'Edit Lookup Value' : 'Add Lookup Value'}
        onSave={handleSave}
        saveText={editingValue ? 'Update' : 'Create'}
        width="md"
      >
        <div className="space-y-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Code</label>
            <input
              type="text"
              value={formData.code}
              onChange={(e) => setFormData({ ...formData, code: e.target.value })}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="Enter code"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Name</label>
            <input
              type="text"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="Enter name"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Status</label>
            <select
              value={formData.status}
              onChange={(e) => setFormData({ ...formData, status: e.target.value })}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="Active">Active</option>
              <option value="Inactive">Inactive</option>
            </select>
          </div>
        </div>
      </SlideInPanel>

      <ConfirmationModal
        isOpen={showDeleteModal}
        onClose={() => {
          setShowDeleteModal(false);
          setValueToDelete(null);
        }}
        onConfirm={handleDeleteConfirm}
        title="Delete Lookup Value"
        message={`Are you sure you want to delete "${valueToDelete?.name}"? This action cannot be undone. Note: If this value is currently in use by other records, the deletion will fail.`}
        confirmText="Delete"
        cancelText="Cancel"
        type="danger"
      />

      <ConfirmationModal
        isOpen={showErrorModal}
        onClose={() => {
          setShowErrorModal(false);
          setErrorMessage('');
        }}
        onConfirm={() => {
          setShowErrorModal(false);
          setErrorMessage('');
        }}
        title="Error"
        message={errorMessage}
        confirmText="OK"
        cancelText=""
        type="danger"
      />
    </div>
  );
};

export default LookupValuesEditPage;
