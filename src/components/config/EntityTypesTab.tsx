import React, { useState, useEffect } from 'react';
import { Plus, Search, CreditCard as Edit, Trash2, X } from 'lucide-react';
import { useToast } from '../shared/ToastContext';
import ConfirmationModal from '../shared/ConfirmationModal';
import Pagination from '../shared/Pagination';
import {
  getEntityTypes,
  createEntityType,
  updateEntityType,
  deleteEntityType,
  EntityType
} from '../../services/configurationService';

const EntityTypesTab: React.FC = () => {
  const toast = useToast();
  const [entityTypes, setEntityTypes] = useState<EntityType[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const [rowsPerPage, setRowsPerPage] = useState(25);
  const [showPanel, setShowPanel] = useState(false);
  const [editingType, setEditingType] = useState<EntityType | null>(null);
  const [formData, setFormData] = useState({
    jurisdiction: '',
    type_code: '',
    description: '',
    legal_form: 'Company',
    is_active: true
  });

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      setLoading(true);
      const data = await getEntityTypes();
      setEntityTypes(data);
    } catch (error) {
      console.error('Error loading data:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleOpenPanel = (type?: EntityType) => {
    if (type) {
      setEditingType(type);
      setFormData({
        jurisdiction: type.jurisdiction,
        type_code: type.type_code,
        description: type.description,
        legal_form: type.legal_form,
        is_active: type.is_active
      });
    } else {
      setEditingType(null);
      setFormData({
        jurisdiction: '',
        type_code: '',
        description: '',
        legal_form: 'Company',
        is_active: true
      });
    }
    setShowPanel(true);
  };

  const handleSave = async () => {
    try {
      if (editingType) {
        await updateEntityType(editingType.id, formData);
      } else {
        await createEntityType(formData);
      }
      await loadData();
      setShowPanel(false);
    } catch (error) {
      console.error('Error saving entity type:', error);
      toast.error('Save Failed', 'Failed to save entity type');
    }
  };

  const [deleteConfirmId, setDeleteConfirmId] = useState<string | null>(null);

  const handleDelete = async () => {
    if (!deleteConfirmId) return;
    try {
      await deleteEntityType(deleteConfirmId);
      await loadData();
      setDeleteConfirmId(null);
    } catch (error) {
      console.error('Error deleting entity type:', error);
      toast.error('Delete Failed', 'Failed to delete entity type');
    }
  };

  const filteredTypes = entityTypes.filter(type =>
    type.jurisdiction.toLowerCase().includes(searchTerm.toLowerCase()) ||
    type.type_code.toLowerCase().includes(searchTerm.toLowerCase()) ||
    type.description.toLowerCase().includes(searchTerm.toLowerCase())
  );

  useEffect(() => {
    setCurrentPage(1);
  }, [searchTerm]);

  const paginatedTypes = filteredTypes.slice(
    (currentPage - 1) * rowsPerPage,
    currentPage * rowsPerPage
  );

  if (loading) {
    return <div className="p-8">Loading...</div>;
  }

  return (
    <div className="p-8">
      <div className="mb-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Entity Types by Jurisdiction</h3>

        <div className="flex items-center space-x-4 mb-4">
          <div className="flex-1 relative">
            <Search className="w-5 h-5 text-gray-400 absolute left-3 top-1/2 transform -translate-y-1/2" />
            <input
              type="text"
              placeholder="Search Types..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 w-full"
            />
          </div>

          <button
            onClick={() => handleOpenPanel()}
            className="flex items-center space-x-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
          >
            <Plus className="w-4 h-4" />
            <span>Add Entity Type</span>
          </button>
        </div>
      </div>

      <div className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Jurisdiction</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Type Code</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Description</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Legal Form</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Active</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {paginatedTypes.map((type) => (
                <tr key={type.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4 text-sm font-medium text-gray-900">{type.jurisdiction}</td>
                  <td className="px-6 py-4 text-sm text-gray-900">{type.type_code}</td>
                  <td className="px-6 py-4 text-sm text-gray-900">{type.description}</td>
                  <td className="px-6 py-4 text-sm text-gray-900">{type.legal_form}</td>
                  <td className="px-6 py-4 text-sm text-gray-900">{type.is_active ? 'Yes' : 'No'}</td>
                  <td className="px-6 py-4">
                    <div className="flex space-x-2">
                      <button
                        onClick={() => handleOpenPanel(type)}
                        className="text-blue-600 hover:text-blue-800"
                        title="Edit"
                      >
                        <Edit className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => setDeleteConfirmId(type.id)}
                        className="text-red-600 hover:text-red-800"
                        title="Delete"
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

        <Pagination
          currentPage={currentPage}
          totalItems={filteredTypes.length}
          rowsPerPage={rowsPerPage}
          onPageChange={setCurrentPage}
          onRowsPerPageChange={(rows) => { setRowsPerPage(rows); setCurrentPage(1); }}
        />
      </div>

      {showPanel && (
        <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex justify-end">
          <div className="bg-white w-full max-w-2xl h-full overflow-auto">
            <div className="sticky top-0 bg-white border-b border-gray-200 px-6 py-4 flex items-center justify-between">
              <h3 className="text-lg font-semibold text-gray-900">
                {editingType ? 'Edit Entity Type' : 'Add Entity Type'}
              </h3>
              <button
                onClick={() => setShowPanel(false)}
                className="p-2 text-gray-400 hover:text-gray-600"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-6 space-y-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Jurisdiction</label>
                <input
                  type="text"
                  value={formData.jurisdiction}
                  onChange={(e) => setFormData({ ...formData, jurisdiction: e.target.value })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="e.g., BVI, Singapore, Hong Kong"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Type Code</label>
                <input
                  type="text"
                  value={formData.type_code}
                  onChange={(e) => setFormData({ ...formData, type_code: e.target.value })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="e.g., BC, PTE, LTD"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Description</label>
                <input
                  type="text"
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="e.g., BVI Business Company, Private Limited Company"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Legal Form</label>
                <select
                  value={formData.legal_form}
                  onChange={(e) => setFormData({ ...formData, legal_form: e.target.value })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  <option value="Company">Company</option>
                  <option value="Partnership">Partnership</option>
                  <option value="Trust">Trust</option>
                  <option value="Foundation">Foundation</option>
                  <option value="Other">Other</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Status</label>
                <div className="flex space-x-4">
                  <label className="flex items-center">
                    <input
                      type="radio"
                      checked={formData.is_active}
                      onChange={() => setFormData({ ...formData, is_active: true })}
                      className="mr-2"
                    />
                    Active
                  </label>
                  <label className="flex items-center">
                    <input
                      type="radio"
                      checked={!formData.is_active}
                      onChange={() => setFormData({ ...formData, is_active: false })}
                      className="mr-2"
                    />
                    Inactive
                  </label>
                </div>
              </div>
            </div>

            <div className="sticky bottom-0 bg-white border-t border-gray-200 px-6 py-4 flex justify-end space-x-3">
              <button
                onClick={() => setShowPanel(false)}
                className="px-4 py-2 text-gray-600 border border-gray-300 rounded-lg hover:bg-gray-50"
              >
                Cancel
              </button>
              <button
                onClick={handleSave}
                className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
              >
                Save Type
              </button>
            </div>
          </div>
        </div>
      )}

      <ConfirmationModal
        isOpen={!!deleteConfirmId}
        onClose={() => setDeleteConfirmId(null)}
        onConfirm={handleDelete}
        title="Delete Entity Type"
        message="Are you sure you want to delete this entity type? This action cannot be undone."
        confirmText="Delete"
        type="danger"
      />
    </div>
  );
};

export default EntityTypesTab;
