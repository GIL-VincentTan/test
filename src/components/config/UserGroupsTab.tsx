import React, { useState, useEffect } from 'react';
import { Plus, Search, CreditCard as Edit, Trash2 } from 'lucide-react';
import { useToast } from '../shared/ToastContext';
import {
  getUserGroups,
  getUserRoles,
  getUserGroupRoles,
  getUserGroupRoleCounts,
  getUserGroupMemberCounts,
  createUserGroup,
  updateUserGroup,
  deleteUserGroup,
  updateUserGroupRoles,
  UserGroup,
  UserRole
} from '../../services/configurationService';
import SlideInPanel from '../shared/SlideInPanel';
import ConfirmationModal from '../shared/ConfirmationModal';
import Pagination from '../shared/Pagination';

const UserGroupsTab: React.FC = () => {
  const toast = useToast();
  const [userGroups, setUserGroups] = useState<UserGroup[]>([]);
  const [userRoles, setUserRoles] = useState<UserRole[]>([]);
  const [roleCounts, setRoleCounts] = useState<Record<string, number>>({});
  const [memberCounts, setMemberCounts] = useState<Record<string, number>>({});
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const [rowsPerPage, setRowsPerPage] = useState(25);
  const [showPanel, setShowPanel] = useState(false);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [groupToDelete, setGroupToDelete] = useState<UserGroup | null>(null);
  const [editingGroup, setEditingGroup] = useState<UserGroup | null>(null);
  const [formData, setFormData] = useState({
    group_name: '',
    description: '',
    selectedRoles: [] as string[]
  });

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      setLoading(true);
      const [groupsData, rolesData, roleCnt, memberCnt] = await Promise.all([
        getUserGroups(),
        getUserRoles(),
        getUserGroupRoleCounts(),
        getUserGroupMemberCounts()
      ]);
      setUserGroups(groupsData);
      setUserRoles(rolesData);
      setRoleCounts(roleCnt);
      setMemberCounts(memberCnt);
    } catch (error) {
      console.error('Error loading data:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleOpenPanel = async (group?: UserGroup) => {
    if (group) {
      setEditingGroup(group);
      const groupRoles = await getUserGroupRoles(group.id);
      setFormData({
        group_name: group.group_name,
        description: group.description || '',
        selectedRoles: groupRoles.map(gr => gr.user_role_id)
      });
    } else {
      setEditingGroup(null);
      setFormData({
        group_name: '',
        description: '',
        selectedRoles: []
      });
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
        const updated = await updateUserGroup(editingGroup.id, saveData);
        groupId = updated.id;
      } else {
        const created = await createUserGroup(saveData);
        groupId = created.id;
      }

      await updateUserGroupRoles(groupId, formData.selectedRoles);
      await loadData();
      setShowPanel(false);
    } catch (error) {
      console.error('Error saving user group:', error);
      toast.error('Save Failed', 'Failed to save user group');
    }
  };

  const handleDeleteClick = (group: UserGroup) => {
    setGroupToDelete(group);
    setShowDeleteModal(true);
  };

  const handleDeleteConfirm = async () => {
    if (!groupToDelete) return;

    try {
      await deleteUserGroup(groupToDelete.id);
      await loadData();
    } catch (error) {
      console.error('Error deleting user group:', error);
      toast.error('Delete Failed', 'Failed to delete user group');
    }
  };

  const toggleRole = (roleId: string) => {
    setFormData(prev => ({
      ...prev,
      selectedRoles: prev.selectedRoles.includes(roleId)
        ? prev.selectedRoles.filter(id => id !== roleId)
        : [...prev.selectedRoles, roleId]
    }));
  };

  const filteredGroups = userGroups.filter(group =>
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
        <h3 className="text-lg font-semibold text-gray-900 mb-4">User Groups</h3>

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
            <span>Add User Group</span>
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
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">User Roles</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Member Count</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {paginatedGroups.map((group) => (
                <tr key={group.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4 text-sm font-medium text-gray-900">{group.group_name}</td>
                  <td className="px-6 py-4 text-sm text-gray-900">{group.description || '-'}</td>
                  <td className="px-6 py-4 text-sm text-gray-900">{roleCounts[group.id] || 0}</td>
                  <td className="px-6 py-4 text-sm text-gray-900">{memberCounts[group.id] || 0}</td>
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
        title={editingGroup ? 'Edit User Group' : 'Add User Group'}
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
            <label className="block text-sm font-medium text-gray-700 mb-2">Assigned User Roles</label>
            <div className="space-y-2 max-h-96 overflow-y-auto border border-gray-200 rounded-lg p-3">
              {userRoles.map(role => (
                <label key={role.id} className="flex items-center p-2 hover:bg-gray-50 rounded">
                  <input
                    type="checkbox"
                    checked={formData.selectedRoles.includes(role.id)}
                    onChange={() => toggleRole(role.id)}
                    className="rounded mr-3"
                  />
                  <div>
                    <div className="text-sm font-medium text-gray-900">{role.role_name}</div>
                    {role.description && (
                      <div className="text-xs text-gray-500">{role.description}</div>
                    )}
                  </div>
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
        title="Delete User Group"
        message={`Are you sure you want to delete "${groupToDelete?.group_name}"? This action cannot be undone.`}
        confirmText="Delete"
        cancelText="Cancel"
        type="danger"
      />
    </div>
  );
};

export default UserGroupsTab;
