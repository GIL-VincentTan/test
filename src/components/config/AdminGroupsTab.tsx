import React, { useState, useEffect } from 'react';
import { Plus, Search, CreditCard as Edit, Trash2 } from 'lucide-react';
import { useToast } from '../shared/ToastContext';
import {
  getAdminGroups,
  getUsers,
  getAdminGroupMembers,
  getAdminGroupMemberCounts,
  createAdminGroup,
  updateAdminGroup,
  deleteAdminGroup,
  updateAdminGroupMembers,
  AdminGroup,
  User
} from '../../services/configurationService';
import SlideInPanel from '../shared/SlideInPanel';
import ConfirmationModal from '../shared/ConfirmationModal';
import Pagination from '../shared/Pagination';

const AdminGroupsTab: React.FC = () => {
  const toast = useToast();
  const [adminGroups, setAdminGroups] = useState<AdminGroup[]>([]);
  const [users, setUsers] = useState<User[]>([]);
  const [memberCounts, setMemberCounts] = useState<Record<string, number>>({});
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const [rowsPerPage, setRowsPerPage] = useState(25);
  const [showPanel, setShowPanel] = useState(false);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [groupToDelete, setGroupToDelete] = useState<AdminGroup | null>(null);
  const [editingGroup, setEditingGroup] = useState<AdminGroup | null>(null);
  const [selectedMembers, setSelectedMembers] = useState<string[]>([]);
  const [formData, setFormData] = useState({
    group_name: '',
    description: ''
  });

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      setLoading(true);
      const [groupsData, usersData, counts] = await Promise.all([
        getAdminGroups(),
        getUsers(),
        getAdminGroupMemberCounts()
      ]);
      setAdminGroups(groupsData);
      setUsers(usersData);
      setMemberCounts(counts);
    } catch (error) {
      console.error('Error loading data:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleOpenPanel = async (group?: AdminGroup) => {
    if (group) {
      setEditingGroup(group);
      setFormData({
        group_name: group.group_name,
        description: group.description || ''
      });
      const members = await getAdminGroupMembers(group.id);
      setSelectedMembers(members.map(m => m.user_id));
    } else {
      setEditingGroup(null);
      setFormData({
        group_name: '',
        description: ''
      });
      setSelectedMembers([]);
    }
    setShowPanel(true);
  };

  const handleSave = async () => {
    try {
      const saveData = {
        group_name: formData.group_name,
        description: formData.description
      };

      let groupId: string;
      if (editingGroup) {
        const updated = await updateAdminGroup(editingGroup.id, saveData);
        groupId = updated.id;
      } else {
        const created = await createAdminGroup(saveData);
        groupId = created.id;
      }

      await updateAdminGroupMembers(groupId, selectedMembers);
      await loadData();
      setShowPanel(false);
    } catch (error) {
      console.error('Error saving admin group:', error);
      toast.error('Save Failed', 'Failed to save admin group');
    }
  };

  const handleDeleteClick = (group: AdminGroup) => {
    setGroupToDelete(group);
    setShowDeleteModal(true);
  };

  const handleDeleteConfirm = async () => {
    if (!groupToDelete) return;

    try {
      await deleteAdminGroup(groupToDelete.id);
      await loadData();
    } catch (error) {
      console.error('Error deleting admin group:', error);
      toast.error('Delete Failed', 'Failed to delete admin group');
    }
  };

  const toggleMember = (userId: string) => {
    setSelectedMembers(prev =>
      prev.includes(userId)
        ? prev.filter(id => id !== userId)
        : [...prev, userId]
    );
  };

  const filteredGroups = adminGroups.filter(group =>
    group.group_name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    (group.description && group.description.toLowerCase().includes(searchTerm.toLowerCase()))
  );

  useEffect(() => {
    setCurrentPage(1);
  }, [searchTerm]);

  const paginatedGroups = filteredGroups.slice(
    (currentPage - 1) * rowsPerPage,
    currentPage * rowsPerPage
  );

  if (loading) {
    return <div className="p-8">Loading...</div>;
  }

  return (
    <div className="p-8">
      <div className="mb-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Administrator Groups</h3>

        <div className="flex items-center space-x-4 mb-4">
          <div className="flex-1 relative">
            <Search className="w-5 h-5 text-gray-400 absolute left-3 top-1/2 transform -translate-y-1/2" />
            <input
              type="text"
              placeholder="Search Groups..."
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
            <span>Add Admin Group</span>
          </button>
        </div>
      </div>

      <div className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Group Name</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Description</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Member Count</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Assigned Entities</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {paginatedGroups.map((group) => (
                <tr key={group.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4 text-sm font-medium text-gray-900">{group.group_name}</td>
                  <td className="px-6 py-4 text-sm text-gray-900">{group.description || '-'}</td>
                  <td className="px-6 py-4 text-sm text-gray-900">{memberCounts[group.id] || 0}</td>
                  <td className="px-6 py-4 text-sm text-gray-900">-</td>
                  <td className="px-6 py-4">
                    <div className="flex space-x-2">
                      <button
                        onClick={() => handleOpenPanel(group)}
                        className="text-blue-600 hover:text-blue-800"
                        title="Edit"
                      >
                        <Edit className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => handleDeleteClick(group)}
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
          totalItems={filteredGroups.length}
          rowsPerPage={rowsPerPage}
          onPageChange={setCurrentPage}
          onRowsPerPageChange={(rows) => { setRowsPerPage(rows); setCurrentPage(1); }}
        />
      </div>

      <SlideInPanel
        isOpen={showPanel}
        onClose={() => setShowPanel(false)}
        title={editingGroup ? 'Edit Admin Group' : 'Add Admin Group'}
        onSave={handleSave}
        saveText="Save Group"
        width="md"
      >
        <div className="space-y-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Group Name</label>
            <input
              type="text"
              value={formData.group_name}
              onChange={(e) => setFormData({ ...formData, group_name: e.target.value })}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Description</label>
            <textarea
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              rows={3}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Members</label>
            <div className="space-y-2 max-h-96 overflow-y-auto border border-gray-200 rounded-lg p-3">
              {users.map(user => (
                <label key={user.id} className="flex items-center p-2 hover:bg-gray-50 rounded">
                  <input
                    type="checkbox"
                    checked={selectedMembers.includes(user.id)}
                    onChange={() => toggleMember(user.id)}
                    className="rounded mr-3"
                  />
                  <span className="text-sm text-gray-900">
                    {user.first_name} {user.last_name} ({user.email})
                  </span>
                </label>
              ))}
            </div>
          </div>
        </div>
      </SlideInPanel>

      <ConfirmationModal
        isOpen={showDeleteModal}
        onClose={() => setShowDeleteModal(false)}
        onConfirm={handleDeleteConfirm}
        title="Delete Admin Group"
        message={`Are you sure you want to delete "${groupToDelete?.group_name}"? This action cannot be undone.`}
        confirmText="Delete"
        cancelText="Cancel"
        type="danger"
      />
    </div>
  );
};

export default AdminGroupsTab;
