import React, { useState, useEffect } from 'react';
import { Plus, Search, CreditCard as Edit, Trash2 } from 'lucide-react';
import { useToast } from '../shared/ToastContext';
import {
  getUserRoles,
  getRolePermissions,
  getRolePermissionCounts,
  getRoleUserGroupCounts,
  createUserRole,
  updateUserRole,
  deleteUserRole,
  updateRolePermissions,
  UserRole,
  RolePermission
} from '../../services/configurationService';
import SlideInPanel from '../shared/SlideInPanel';
import ConfirmationModal from '../shared/ConfirmationModal';
import Pagination from '../shared/Pagination';

interface PermissionState {
  [screenName: string]: {
    can_view: boolean;
    can_edit: boolean;
    can_delete: boolean;
  };
}

const UserRolesTab: React.FC = () => {
  const toast = useToast();
  const [userRoles, setUserRoles] = useState<UserRole[]>([]);
  const [permissionCounts, setPermissionCounts] = useState<Record<string, number>>({});
  const [userGroupCounts, setUserGroupCounts] = useState<Record<string, number>>({});
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const [rowsPerPage, setRowsPerPage] = useState(25);
  const [showPanel, setShowPanel] = useState(false);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [roleToDelete, setRoleToDelete] = useState<UserRole | null>(null);
  const [editingRole, setEditingRole] = useState<UserRole | null>(null);
  const [formData, setFormData] = useState({
    role_name: '',
    description: ''
  });
  const [permissions, setPermissions] = useState<PermissionState>({});

  const screens = [
    { section: 'Master file', screens: ['Dashboard', 'General', 'Statutory Address'] },
    { section: 'Entity', screens: ['Dashboard', 'General', 'Statutory Address', 'Relations', 'Shareholdings', 'Registration', 'Assets & Liabilities'] }
  ];

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      setLoading(true);
      const [rolesData, permCounts, groupCounts] = await Promise.all([
        getUserRoles(),
        getRolePermissionCounts(),
        getRoleUserGroupCounts()
      ]);
      setUserRoles(rolesData);
      setPermissionCounts(permCounts);
      setUserGroupCounts(groupCounts);
    } catch (error) {
      console.error('Error loading data:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleOpenPanel = async (role?: UserRole) => {
    if (role) {
      setEditingRole(role);
      setFormData({
        role_name: role.role_name,
        description: role.description || ''
      });

      const rolePerms = await getRolePermissions(role.id);
      const permsState: PermissionState = {};
      rolePerms.forEach(perm => {
        permsState[perm.screen_name] = {
          can_view: perm.can_view,
          can_edit: perm.can_edit,
          can_delete: perm.can_delete
        };
      });
      setPermissions(permsState);
    } else {
      setEditingRole(null);
      setFormData({
        role_name: '',
        description: ''
      });
      setPermissions({});
    }
    setShowPanel(true);
  };

  const handleSave = async () => {
    try {
      const saveData = {
        role_name: formData.role_name,
        description: formData.description
      };

      let roleId: string;
      if (editingRole) {
        const updated = await updateUserRole(editingRole.id, saveData);
        roleId = updated.id;
      } else {
        const created = await createUserRole(saveData);
        roleId = created.id;
      }

      const permissionsArray = Object.entries(permissions).map(([screenName, perms]) => ({
        screen_name: screenName,
        ...perms
      }));

      await updateRolePermissions(roleId, permissionsArray);
      await loadData();
      setShowPanel(false);
    } catch (error) {
      console.error('Error saving user role:', error);
      toast.error('Save Failed', 'Failed to save user role');
    }
  };

  const handleDeleteClick = (role: UserRole) => {
    setRoleToDelete(role);
    setShowDeleteModal(true);
  };

  const handleDeleteConfirm = async () => {
    if (!roleToDelete) return;

    try {
      await deleteUserRole(roleToDelete.id);
      await loadData();
    } catch (error) {
      console.error('Error deleting user role:', error);
      toast.error('Delete Failed', 'Failed to delete user role');
    }
  };

  const togglePermission = (screenName: string, permType: 'can_view' | 'can_edit' | 'can_delete') => {
    setPermissions(prev => ({
      ...prev,
      [screenName]: {
        ...prev[screenName],
        [permType]: !prev[screenName]?.[permType]
      }
    }));
  };

  const getScreenName = (section: string, screen: string) => {
    return `${section}.${screen}`;
  };

  const filteredRoles = userRoles.filter(role =>
    role.role_name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    (role.description && role.description.toLowerCase().includes(searchTerm.toLowerCase()))
  );

  useEffect(() => {
    setCurrentPage(1);
  }, [searchTerm]);

  const paginatedRoles = filteredRoles.slice(
    (currentPage - 1) * rowsPerPage,
    currentPage * rowsPerPage
  );

  if (loading) {
    return <div className="p-8">Loading...</div>;
  }

  return (
    <div className="p-8">
      <div className="mb-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">User Roles & Permissions</h3>

        <div className="flex items-center space-x-4 mb-4">
          <div className="flex-1 relative">
            <Search className="w-5 h-5 text-gray-400 absolute left-3 top-1/2 transform -translate-y-1/2" />
            <input
              type="text"
              placeholder="Search Roles..."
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
            <span>Add User Role</span>
          </button>
        </div>
      </div>

      <div className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Role Name</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Description</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Screens with Access</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Users/Groups</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {paginatedRoles.map((role) => (
                <tr key={role.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4 text-sm font-medium text-gray-900">{role.role_name}</td>
                  <td className="px-6 py-4 text-sm text-gray-900">{role.description || '-'}</td>
                  <td className="px-6 py-4 text-sm text-gray-900">{permissionCounts[role.id] || 0}</td>
                  <td className="px-6 py-4 text-sm text-gray-900">{userGroupCounts[role.id] || 0}</td>
                  <td className="px-6 py-4">
                    <div className="flex space-x-2">
                      <button
                        onClick={() => handleOpenPanel(role)}
                        className="text-blue-600 hover:text-blue-800"
                        title="Edit"
                      >
                        <Edit className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => handleDeleteClick(role)}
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
          totalItems={filteredRoles.length}
          rowsPerPage={rowsPerPage}
          onPageChange={setCurrentPage}
          onRowsPerPageChange={(rows) => { setRowsPerPage(rows); setCurrentPage(1); }}
        />
      </div>

      <SlideInPanel
        isOpen={showPanel}
        onClose={() => setShowPanel(false)}
        title={editingRole ? 'Edit User Role' : 'Add User Role'}
        onSave={handleSave}
        saveText="Save Role"
        width="xl"
      >
        <div className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Role Name</label>
                <input
                  type="text"
                  value={formData.role_name}
                  onChange={(e) => setFormData({ ...formData, role_name: e.target.value })}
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
                <label className="block text-sm font-medium text-gray-700 mb-3">Screen Permissions</label>
                <div className="border border-gray-200 rounded-lg overflow-hidden">
                  <table className="w-full text-sm">
                    <thead className="bg-gray-50">
                      <tr>
                        <th className="px-4 py-3 text-left font-medium text-gray-700">SCREEN</th>
                        <th className="px-4 py-3 text-center font-medium text-gray-700">VIEW</th>
                        <th className="px-4 py-3 text-center font-medium text-gray-700">EDIT</th>
                        <th className="px-4 py-3 text-center font-medium text-gray-700">DELETE</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-200">
                      {screens.map((section) => (
                        <React.Fragment key={section.section}>
                          <tr className="bg-gray-50">
                            <td colSpan={4} className="px-4 py-2 font-semibold text-gray-900">
                              {section.section}
                            </td>
                          </tr>
                          {section.screens.map((screen) => {
                            const screenName = getScreenName(section.section, screen);
                            return (
                              <tr key={screenName} className="hover:bg-gray-50">
                                <td className="px-8 py-3 text-gray-700">{screen}</td>
                                <td className="px-4 py-3 text-center">
                                  <input
                                    type="checkbox"
                                    checked={permissions[screenName]?.can_view || false}
                                    onChange={() => togglePermission(screenName, 'can_view')}
                                    className="rounded"
                                  />
                                </td>
                                <td className="px-4 py-3 text-center">
                                  <input
                                    type="checkbox"
                                    checked={permissions[screenName]?.can_edit || false}
                                    onChange={() => togglePermission(screenName, 'can_edit')}
                                    className="rounded"
                                  />
                                </td>
                                <td className="px-4 py-3 text-center">
                                  <input
                                    type="checkbox"
                                    checked={permissions[screenName]?.can_delete || false}
                                    onChange={() => togglePermission(screenName, 'can_delete')}
                                    className="rounded"
                                  />
                                </td>
                              </tr>
                            );
                          })}
                        </React.Fragment>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
        </div>
      </SlideInPanel>

      <ConfirmationModal
        isOpen={showDeleteModal}
        onClose={() => setShowDeleteModal(false)}
        onConfirm={handleDeleteConfirm}
        title="Delete User Role"
        message={`Are you sure you want to delete "${roleToDelete?.role_name}"? This action cannot be undone.`}
        confirmText="Delete"
        cancelText="Cancel"
        type="danger"
      />
    </div>
  );
};

export default UserRolesTab;
