import React, { useEffect, useState } from 'react';
import { Search, X, CheckCircle } from 'lucide-react';
import { masterfileService, type MasterFile, type LookupValue, type User } from '../services/masterfileService';

interface ClientDetailPageGeneralProps {
  clientId: number | string;
}

const ClientDetailPageGeneral: React.FC<ClientDetailPageGeneralProps> = ({ clientId }) => {
  const [client, setClient] = useState<MasterFile | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [statuses, setStatuses] = useState<LookupValue[]>([]);
  const [jurisdictions, setJurisdictions] = useState<LookupValue[]>([]);
  const [riskRatings, setRiskRatings] = useState<LookupValue[]>([]);
  const [users, setUsers] = useState<User[]>([]);

  const [formData, setFormData] = useState<Partial<MasterFile>>({});
  const [isDirty, setIsDirty] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [saveError, setSaveError] = useState<string | null>(null);
  const [saveSuccess, setSaveSuccess] = useState(false);
  const [validationErrors, setValidationErrors] = useState<Record<string, string>>({});

  const [showAssignedGroupModal, setShowAssignedGroupModal] = useState(false);
  const [assignedGroupSearchTerm, setAssignedGroupSearchTerm] = useState('');
  const [assignedGroupSearchResults, setAssignedGroupSearchResults] = useState<MasterFile[]>([]);
  const [searchLoading, setSearchLoading] = useState(false);

  const [newTag, setNewTag] = useState('');

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        const [clientData, statusList, jurisdictionList, riskList, userList] = await Promise.all([
          masterfileService.getMasterFileById(String(clientId)),
          masterfileService.getLookupValues('LvMasterFileStatus'),
          masterfileService.getLookupValues('LvCountry'),
          masterfileService.getLookupValues('LvRiskRating'),
          masterfileService.getAllUsers()
        ]);

        setClient(clientData);
        setStatuses(statusList);
        setJurisdictions(jurisdictionList);
        setRiskRatings(riskList);
        setUsers(userList);
        setFormData(clientData);
      } catch (err) {
        console.error('Error fetching client:', err);
        setError(err instanceof Error ? err.message : 'Failed to load client');
      } finally {
        setLoading(false);
      }
    };

    if (clientId) {
      fetchData();
    }
  }, [clientId]);

  useEffect(() => {
    if (!assignedGroupSearchTerm || assignedGroupSearchTerm.length < 2) {
      setAssignedGroupSearchResults([]);
      return;
    }

    const timer = setTimeout(async () => {
      try {
        setSearchLoading(true);
        const results = await masterfileService.searchMasterFiles(assignedGroupSearchTerm, 20);
        setAssignedGroupSearchResults(results || []);
      } catch (err) {
        console.error('Error searching masterfiles:', err);
        setAssignedGroupSearchResults([]);
      } finally {
        setSearchLoading(false);
      }
    }, 300);

    return () => clearTimeout(timer);
  }, [assignedGroupSearchTerm]);

  const handleFormChange = (field: string, value: any) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    setIsDirty(true);
    setSaveError(null);
    if (validationErrors[field]) {
      setValidationErrors(prev => {
        const next = { ...prev };
        delete next[field];
        return next;
      });
    }
  };

  const resetForm = () => {
    if (client) {
      setFormData(client);
      setIsDirty(false);
      setValidationErrors({});
      setSaveError(null);
      setSaveSuccess(false);
    }
  };

  const validateForm = (): boolean => {
    const errors: Record<string, string> = {};
    if (!formData.full_legal_name || formData.full_legal_name.trim() === '') {
      errors.full_legal_name = 'Full Legal Name is required';
    }
    setValidationErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const refetchClient = async () => {
    try {
      const data = await masterfileService.getMasterFileById(String(clientId));
      setClient(data);
      setFormData(data);
      setIsDirty(false);
    } catch (err) {
      console.error('Error refetching client:', err);
    }
  };

  const handleSave = async () => {
    if (!validateForm() || !client) return;

    try {
      setIsSaving(true);
      setSaveError(null);
      setSaveSuccess(false);

      const updatePayload: Partial<MasterFile> = {
        full_legal_name: formData.full_legal_name,
        category: formData.category,
        status_id: formData.status_id,
        jurisdiction_id: formData.jurisdiction_id,
        risk_rating_id: formData.risk_rating_id,
        relationship_manager_id: formData.relationship_manager_id,
        assigned_group_id: formData.assigned_group_id,
        assigned_group_code: formData.assigned_group_code,
        business_registration_number: formData.business_registration_number,
        client_since: formData.client_since,
        industry_sector: formData.industry_sector,
        chinese_name: formData.chinese_name,
        alternative_names: formData.alternative_names,
        tags: formData.tags,
        office_email: formData.office_email,
        office_telephone: formData.office_telephone,
        website: formData.website,
        billing_entity: formData.billing_entity,
        billing_contact: formData.billing_contact,
        billing_address: formData.billing_address,
        notes: formData.notes,
      };

      await masterfileService.updateMasterFile(client.id, updatePayload);
      setSaveSuccess(true);
      setIsDirty(false);
      await refetchClient();
      setTimeout(() => setSaveSuccess(false), 3000);
    } catch (err) {
      console.error('Error saving client:', err);
      setSaveError(err instanceof Error ? err.message : 'Failed to save changes');
    } finally {
      setIsSaving(false);
    }
  };

  const handleCancel = () => {
    if (isDirty) {
      if (window.confirm('You have unsaved changes. Are you sure you want to cancel?')) {
        resetForm();
      }
    } else {
      resetForm();
    }
  };

  const handleAddTag = () => {
    if (newTag.trim() && !formData.tags?.includes(newTag.trim())) {
      handleFormChange('tags', [...(formData.tags || []), newTag.trim()]);
      setNewTag('');
    }
  };

  const handleRemoveTag = (tagToRemove: string) => {
    handleFormChange('tags', (formData.tags || []).filter(tag => tag !== tagToRemove));
  };

  const selectAssignedGroup = (group: MasterFile) => {
    handleFormChange('assigned_group_id', group.id);
    handleFormChange('assigned_group_code', group.code);
    handleFormChange('assigned_group', group);
    setShowAssignedGroupModal(false);
    setAssignedGroupSearchTerm('');
  };

  const clearAssignedGroup = () => {
    handleFormChange('assigned_group_id', null);
    handleFormChange('assigned_group_code', null);
    handleFormChange('assigned_group', null);
  };

  if (loading) {
    return (
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-8">
        <p className="text-gray-600">Loading client data...</p>
      </div>
    );
  }

  if (error || !client) {
    return (
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-8">
        <p className="text-gray-600">{error || 'Client not found'}</p>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      <div className="bg-white rounded-lg shadow-sm border border-gray-200">
        <div className="p-6 border-b border-gray-200">
          <h3 className="text-lg font-semibold text-gray-900">Core Identity</h3>
          <p className="text-sm text-gray-600 mt-1">Basic identifying information for this client record</p>
        </div>
        <div className="p-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Client Code
              </label>
              <input
                type="text"
                value={client.code}
                disabled
                className="w-full px-3 py-2 border border-gray-300 rounded-lg bg-gray-50 text-gray-600"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Category
              </label>
              <input
                type="text"
                value={formData.category || ''}
                onChange={(e) => handleFormChange('category', e.target.value)}
                disabled={isSaving}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>
            <div className="md:col-span-2">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Full Legal Name <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                value={formData.full_legal_name || ''}
                onChange={(e) => handleFormChange('full_legal_name', e.target.value)}
                disabled={isSaving}
                className={`w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent ${
                  validationErrors.full_legal_name ? 'border-red-500' : 'border-gray-300'
                }`}
              />
              {validationErrors.full_legal_name && (
                <p className="text-red-500 text-xs mt-1">{validationErrors.full_legal_name}</p>
              )}
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Business Registration Number
              </label>
              <input
                type="text"
                value={formData.business_registration_number || ''}
                onChange={(e) => handleFormChange('business_registration_number', e.target.value)}
                disabled={isSaving}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Jurisdiction
              </label>
              <select
                value={formData.jurisdiction_id || ''}
                onChange={(e) => handleFormChange('jurisdiction_id', e.target.value)}
                disabled={isSaving}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                <option value="">Select jurisdiction...</option>
                {jurisdictions.map(jur => (
                  <option key={jur.id} value={jur.id}>{jur.name}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Status
              </label>
              <select
                value={formData.status_id || ''}
                onChange={(e) => handleFormChange('status_id', e.target.value)}
                disabled={isSaving}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                <option value="">Select status...</option>
                {statuses.map(stat => (
                  <option key={stat.id} value={stat.id}>{stat.name}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Risk Rating
              </label>
              <select
                value={formData.risk_rating_id || ''}
                onChange={(e) => handleFormChange('risk_rating_id', e.target.value)}
                disabled={isSaving}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                <option value="">Select risk rating...</option>
                {riskRatings.map(rating => (
                  <option key={rating.id} value={rating.id}>{rating.name}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Client Since
              </label>
              <input
                type="date"
                value={formData.client_since || ''}
                onChange={(e) => handleFormChange('client_since', e.target.value)}
                disabled={isSaving}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Relationship Manager
              </label>
              <select
                value={formData.relationship_manager_id || ''}
                onChange={(e) => handleFormChange('relationship_manager_id', e.target.value)}
                disabled={isSaving}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                <option value="">Select relationship manager...</option>
                {users.map(user => (
                  <option key={user.id} value={user.id}>
                    {user.first_name} {user.last_name} ({user.department})
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-lg shadow-sm border border-gray-200">
        <div className="p-6 border-b border-gray-200">
          <h3 className="text-lg font-semibold text-gray-900">Contact Information</h3>
          <p className="text-sm text-gray-600 mt-1">Primary contact details and communication</p>
        </div>
        <div className="p-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Primary Email
              </label>
              <input
                type="email"
                value={formData.office_email || ''}
                onChange={(e) => handleFormChange('office_email', e.target.value)}
                disabled={isSaving}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Phone Number
              </label>
              <input
                type="tel"
                value={formData.office_telephone || ''}
                onChange={(e) => handleFormChange('office_telephone', e.target.value)}
                disabled={isSaving}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Website
              </label>
              <input
                type="url"
                value={formData.website || ''}
                onChange={(e) => handleFormChange('website', e.target.value)}
                disabled={isSaving}
                placeholder="https://www.example.com"
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Billing Entity
              </label>
              <input
                type="text"
                value={formData.billing_entity || ''}
                onChange={(e) => handleFormChange('billing_entity', e.target.value)}
                disabled={isSaving}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Billing Contact
              </label>
              <input
                type="text"
                value={formData.billing_contact || ''}
                onChange={(e) => handleFormChange('billing_contact', e.target.value)}
                disabled={isSaving}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Billing Address
              </label>
              <textarea
                rows={3}
                value={formData.billing_address || ''}
                onChange={(e) => handleFormChange('billing_address', e.target.value)}
                disabled={isSaving}
                placeholder="Street address, city, postal code"
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none"
              />
            </div>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-lg shadow-sm border border-gray-200">
        <div className="p-6 border-b border-gray-200">
          <h3 className="text-lg font-semibold text-gray-900">Business Information</h3>
          <p className="text-sm text-gray-600 mt-1">Industry classification and business details</p>
        </div>
        <div className="p-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Industry Sector
              </label>
              <input
                type="text"
                value={formData.industry_sector || ''}
                onChange={(e) => handleFormChange('industry_sector', e.target.value)}
                disabled={isSaving}
                placeholder="e.g., Financial Services, Technology"
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Chinese Name (Optional)
              </label>
              <input
                type="text"
                value={formData.chinese_name || ''}
                onChange={(e) => handleFormChange('chinese_name', e.target.value)}
                disabled={isSaving}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Alternative Names/Aliases
              </label>
              <input
                type="text"
                value={formData.alternative_names || ''}
                onChange={(e) => handleFormChange('alternative_names', e.target.value)}
                disabled={isSaving}
                placeholder="Separate multiple names with commas"
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-lg shadow-sm border border-gray-200">
        <div className="p-6 border-b border-gray-200">
          <h3 className="text-lg font-semibold text-gray-900">Categorization & Tags</h3>
          <p className="text-sm text-gray-600 mt-1">Classification and organizational metadata</p>
        </div>
        <div className="p-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Tags
              </label>
              <div className="flex flex-wrap gap-2 mb-2">
                {(formData.tags || []).map((tag, index) => (
                  <span key={index} className="inline-flex items-center gap-1 px-2 py-1 bg-blue-100 text-blue-800 text-sm rounded-full">
                    #{tag}
                    <button
                      type="button"
                      onClick={() => handleRemoveTag(tag)}
                      disabled={isSaving}
                      className="hover:text-blue-900"
                    >
                      <X className="w-3 h-3" />
                    </button>
                  </span>
                ))}
              </div>
              <div className="flex gap-2">
                <input
                  type="text"
                  value={newTag}
                  onChange={(e) => setNewTag(e.target.value)}
                  onKeyPress={(e) => e.key === 'Enter' && (e.preventDefault(), handleAddTag())}
                  disabled={isSaving}
                  placeholder="Add tags (e.g., VIP, High Value, Strategic)"
                  className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
                <button
                  type="button"
                  onClick={handleAddTag}
                  disabled={isSaving}
                  className="px-4 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors"
                >
                  Add
                </button>
              </div>
              <p className="text-xs text-gray-500 mt-1">
                Common tags: #VIP, #HighValue, #Strategic, #KeyAccount
              </p>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Assigned Group/Client
              </label>
              <div className="flex gap-2">
                <div className="flex-1 relative">
                  <input
                    type="text"
                    value={formData.assigned_group ? `${formData.assigned_group.code} - ${formData.assigned_group.full_legal_name}` : ''}
                    disabled
                    placeholder="No group assigned"
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg bg-gray-50 text-gray-700"
                  />
                  {formData.assigned_group && (
                    <button
                      type="button"
                      onClick={clearAssignedGroup}
                      disabled={isSaving}
                      className="absolute right-2 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  )}
                </div>
                <button
                  type="button"
                  onClick={() => setShowAssignedGroupModal(true)}
                  disabled={isSaving}
                  className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                  title="Search Masterfile"
                >
                  <Search className="w-5 h-5" />
                </button>
              </div>
            </div>
            <div className="md:col-span-2">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Notes
              </label>
              <textarea
                rows={4}
                value={formData.notes || ''}
                onChange={(e) => handleFormChange('notes', e.target.value)}
                disabled={isSaving}
                placeholder="Additional notes and comments about this client..."
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none"
              />
            </div>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-lg shadow-sm border border-gray-200">
        <div className="p-6 border-b border-gray-200">
          <h3 className="text-lg font-semibold text-gray-900">System Information</h3>
          <p className="text-sm text-gray-600 mt-1">Audit trail and system metadata</p>
        </div>
        <div className="p-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Created Date
              </label>
              <input
                type="text"
                value={client.created_at ? new Date(client.created_at).toLocaleDateString('en-GB') : 'N/A'}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg bg-gray-50"
                disabled
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Created By
              </label>
              <input
                type="text"
                value={client.created_by || 'System'}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg bg-gray-50"
                disabled
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Last Updated
              </label>
              <input
                type="text"
                value={client.updated_at ? new Date(client.updated_at).toLocaleDateString('en-GB') : 'N/A'}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg bg-gray-50"
                disabled
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Last Updated By
              </label>
              <input
                type="text"
                value={client.updated_by || 'System'}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg bg-gray-50"
                disabled
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Data Completeness Score
              </label>
              <div className="flex items-center space-x-3">
                <div className="flex-1 bg-gray-200 rounded-full h-3">
                  <div
                    className="bg-green-500 h-3 rounded-full"
                    style={{ width: `${client.data_completeness_score || 0}%` }}
                  ></div>
                </div>
                <span className="text-sm font-medium text-gray-900">{client.data_completeness_score || 0}%</span>
              </div>
              <p className="text-xs text-gray-500 mt-1">
                Complete all sections to improve data quality score
              </p>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Record ID
              </label>
              <input
                type="text"
                value={client.code}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg bg-gray-50"
                disabled
              />
            </div>
          </div>
        </div>
      </div>

      {saveSuccess && (
        <div className="bg-green-50 border border-green-200 rounded-lg p-4 flex items-center gap-3">
          <CheckCircle className="w-5 h-5 text-green-600" />
          <span className="text-green-800 font-medium">Changes saved successfully!</span>
        </div>
      )}

      {saveError && (
        <div className="bg-red-50 border border-red-200 rounded-lg p-4">
          <p className="text-red-800 font-medium">Error saving changes:</p>
          <p className="text-red-700 text-sm mt-1">{saveError}</p>
        </div>
      )}

      <div className="flex justify-end space-x-4">
        <button
          type="button"
          onClick={handleCancel}
          disabled={isSaving}
          className="px-6 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
        >
          Cancel
        </button>
        <button
          type="button"
          onClick={handleSave}
          disabled={isSaving || !isDirty}
          className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {isSaving ? 'Saving...' : 'Save Changes'}
        </button>
      </div>

      {showAssignedGroupModal && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-lg shadow-xl max-w-2xl w-full max-h-[80vh] flex flex-col">
            <div className="flex items-center justify-between p-6 border-b border-gray-200">
              <h3 className="text-lg font-semibold text-gray-900">Search Masterfile</h3>
              <button
                onClick={() => {
                  setShowAssignedGroupModal(false);
                  setAssignedGroupSearchTerm('');
                }}
                className="p-2 text-gray-400 hover:text-gray-600 transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-6 border-b border-gray-200">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                <input
                  type="text"
                  value={assignedGroupSearchTerm}
                  onChange={(e) => setAssignedGroupSearchTerm(e.target.value)}
                  placeholder="Search by code or name..."
                  autoFocus
                  className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>
            </div>

            <div className="flex-1 overflow-y-auto p-6">
              {searchLoading && (
                <div className="text-center py-8 text-gray-500">Searching...</div>
              )}

              {!searchLoading && assignedGroupSearchTerm.length < 2 && (
                <div className="text-center py-8 text-gray-500">Enter at least 2 characters to search</div>
              )}

              {!searchLoading && assignedGroupSearchTerm.length >= 2 && assignedGroupSearchResults.length === 0 && (
                <div className="text-center py-8 text-gray-500">
                  No masterfiles found matching "{assignedGroupSearchTerm}"
                </div>
              )}

              {!searchLoading && assignedGroupSearchResults.length > 0 && (
                <div className="space-y-2">
                  {assignedGroupSearchResults.map((result) => (
                    <button
                      key={result.id}
                      onClick={() => selectAssignedGroup(result)}
                      className="w-full text-left p-4 border border-gray-200 rounded-lg hover:bg-blue-50 hover:border-blue-300 transition-colors"
                    >
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="font-medium text-gray-900">{result.code}</p>
                          <p className="text-sm text-gray-600">{result.full_legal_name}</p>
                        </div>
                      </div>
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ClientDetailPageGeneral;
