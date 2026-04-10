import React, { useEffect, useState } from 'react';
import { Search, X, CheckCircle } from 'lucide-react';
import { masterfileService, type MasterFile, type LookupValue, type User } from '../services/masterfileService';

interface MasterFileDetailGeneralProps {
  masterFileId: number | string;
}

const MasterFileDetailGeneral: React.FC<MasterFileDetailGeneralProps> = ({ masterFileId }) => {
  const [masterFile, setMasterFile] = useState<MasterFile | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [masterFileTypes, setMasterFileTypes] = useState<LookupValue[]>([]);
  const [statuses, setStatuses] = useState<LookupValue[]>([]);
  const [jurisdictions, setJurisdictions] = useState<LookupValue[]>([]);
  const [riskRatings, setRiskRatings] = useState<LookupValue[]>([]);
  const [nationalities, setNationalities] = useState<LookupValue[]>([]);
  const [users, setUsers] = useState<User[]>([]);

  // Form state management
  const [formData, setFormData] = useState<Partial<MasterFile>>({});
  const [isDirty, setIsDirty] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [saveError, setSaveError] = useState<string | null>(null);
  const [saveSuccess, setSaveSuccess] = useState(false);
  const [validationErrors, setValidationErrors] = useState<Record<string, string>>({});

  // Assigned Group search modal state
  const [showAssignedGroupModal, setShowAssignedGroupModal] = useState(false);
  const [assignedGroupSearchTerm, setAssignedGroupSearchTerm] = useState('');
  const [assignedGroupSearchResults, setAssignedGroupSearchResults] = useState<MasterFile[]>([]);
  const [searchLoading, setSearchLoading] = useState(false);

  // Tags management
  const [newTag, setNewTag] = useState('');

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        const [mfData, mfTypes, statusList, jurisdictionList, riskList, nationalityList, userList] = await Promise.all([
          typeof masterFileId === 'string'
            ? masterfileService.getMasterFileByCode(masterFileId)
            : masterfileService.getMasterFileById(masterFileId.toString()),
          masterfileService.getLookupValues('LvMasterFileType'),
          masterfileService.getLookupValues('LvMasterFileStatus'),
          masterfileService.getLookupValues('LvCountry'),
          masterfileService.getLookupValues('LvRiskRating'),
          masterfileService.getLookupValues('LvCountry'),
          masterfileService.getAllUsers()
        ]);

        setMasterFile(mfData);
        setMasterFileTypes(mfTypes);
        setStatuses(statusList);
        setJurisdictions(jurisdictionList);
        setRiskRatings(riskList);
        setNationalities(nationalityList);
        setUsers(userList);
        setFormData(mfData); // Initialize form data
      } catch (err) {
        console.error('Error fetching master file:', err);
        setError(err instanceof Error ? err.message : 'Failed to load master file');
      } finally {
        setLoading(false);
      }
    };

    if (masterFileId) {
      fetchData();
    }
  }, [masterFileId]);

  // Search for assigned group with debouncing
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

  // Helper functions
  const handleFormChange = (field: string, value: any) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    setIsDirty(true);
    setSaveError(null);
    // Clear validation error for this field
    if (validationErrors[field]) {
      setValidationErrors(prev => {
        const newErrors = { ...prev };
        delete newErrors[field];
        return newErrors;
      });
    }
  };

  const resetForm = () => {
    if (masterFile) {
      setFormData(masterFile);
      setIsDirty(false);
      setValidationErrors({});
      setSaveError(null);
      setSaveSuccess(false);
    }
  };

  const validateForm = (): boolean => {
    const errors: Record<string, string> = {};

    if (!formData.master_file_type_id) {
      errors.master_file_type_id = 'Master File Type is required';
    }

    if (!formData.full_legal_name || formData.full_legal_name.trim() === '') {
      errors.full_legal_name = 'Full Legal Name is required';
    }

    setValidationErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const refetchMasterFile = async () => {
    try {
      const mfData = typeof masterFileId === 'string'
        ? await masterfileService.getMasterFileByCode(masterFileId)
        : await masterfileService.getMasterFileById(masterFileId.toString());

      setMasterFile(mfData);
      setFormData(mfData);
      setIsDirty(false);
    } catch (err) {
      console.error('Error refetching master file:', err);
    }
  };

  const handleSave = async () => {
    if (!validateForm() || !masterFile) {
      return;
    }

    try {
      setIsSaving(true);
      setSaveError(null);
      setSaveSuccess(false);

      // Prepare update payload - only include fields that can be updated
      const updatePayload: Partial<MasterFile> = {
        full_legal_name: formData.full_legal_name,
        master_file_type_id: formData.master_file_type_id,
        status_id: formData.status_id,
        jurisdiction_id: formData.jurisdiction_id,
        risk_rating_id: formData.risk_rating_id,
        nationality_id: formData.nationality_id,
        relationship_manager_id: formData.relationship_manager_id,
        assigned_group_id: formData.assigned_group_id,
        assigned_group_code: formData.assigned_group_code,
        chinese_name: formData.chinese_name,
        alternative_names: formData.alternative_names,
        tags: formData.tags,
        notes: formData.notes,
        // Individual fields
        first_name: formData.first_name,
        middle_name: formData.middle_name,
        last_name: formData.last_name,
        date_of_birth: formData.date_of_birth,
        // Company fields
        incorporation_date: formData.incorporation_date,
        business_registration_number: formData.business_registration_number,
        industry_sector: formData.industry_sector,
        company_size: formData.company_size
      };

      await masterfileService.updateMasterFile(masterFile.id, updatePayload);

      setSaveSuccess(true);
      setIsDirty(false);

      // Refetch to get updated data with all lookups
      await refetchMasterFile();

      // Hide success message after 3 seconds
      setTimeout(() => setSaveSuccess(false), 3000);
    } catch (err) {
      console.error('Error saving master file:', err);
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
      <div className="flex items-center justify-center p-8">
        <div className="text-gray-600">Loading master file...</div>
      </div>
    );
  }

  if (error || !masterFile) {
    return (
      <div className="flex items-center justify-center p-8">
        <div className="text-red-600">{error || 'Master file not found'}</div>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      {/* Section 1: Core Identity */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200">
        <div className="p-6 border-b border-gray-200">
          <h3 className="text-lg font-semibold text-gray-900">Core Identity</h3>
          <p className="text-sm text-gray-600 mt-1">Basic identifying information for this master file record</p>
        </div>
        <div className="p-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Masterfile Code
              </label>
              <input
                type="text"
                value={masterFile.code}
                disabled
                className="w-full px-3 py-2 border border-gray-300 rounded-lg bg-gray-50 text-gray-600"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Master File Type <span className="text-red-500">*</span>
              </label>
              <select
                value={formData.master_file_type_id || ''}
                onChange={(e) => handleFormChange('master_file_type_id', e.target.value)}
                disabled={isSaving}
                className={`w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent ${
                  validationErrors.master_file_type_id ? 'border-red-500' : 'border-gray-300'
                }`}
              >
                <option value="">Select type...</option>
                {masterFileTypes.map(type => (
                  <option key={type.id} value={type.id}>{type.name}</option>
                ))}
              </select>
              {validationErrors.master_file_type_id && (
                <p className="text-red-500 text-xs mt-1">{validationErrors.master_file_type_id}</p>
              )}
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
                Jurisdiction/Country
              </label>
              <select
                value={formData.jurisdiction_id || ''}
                onChange={(e) => handleFormChange('jurisdiction_id', e.target.value)}
                disabled={isSaving}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                <option value="">Select jurisdiction...</option>
                {jurisdictions.map(jurisdiction => (
                  <option key={jurisdiction.id} value={jurisdiction.id}>{jurisdiction.name}</option>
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
                {statuses.map(status => (
                  <option key={status.id} value={status.id}>{status.name}</option>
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

      {/* Section 2: Additional Information */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200">
        <div className="p-6 border-b border-gray-200">
          <h3 className="text-lg font-semibold text-gray-900">Additional Information</h3>
          <p className="text-sm text-gray-600 mt-1">Extended details and categorization</p>
        </div>
        <div className="p-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {formData.master_file_type_lookup?.code === 'I' && (
              <>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    First Name
                  </label>
                  <input
                    type="text"
                    value={formData.first_name || ''}
                    onChange={(e) => handleFormChange('first_name', e.target.value)}
                    disabled={isSaving}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Middle Name
                  </label>
                  <input
                    type="text"
                    value={formData.middle_name || ''}
                    onChange={(e) => handleFormChange('middle_name', e.target.value)}
                    disabled={isSaving}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Last Name
                  </label>
                  <input
                    type="text"
                    value={formData.last_name || ''}
                    onChange={(e) => handleFormChange('last_name', e.target.value)}
                    disabled={isSaving}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Date of Birth
                  </label>
                  <input
                    type="date"
                    value={formData.date_of_birth || ''}
                    onChange={(e) => handleFormChange('date_of_birth', e.target.value)}
                    disabled={isSaving}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Nationality
                  </label>
                  <select
                    value={formData.nationality_id || ''}
                    onChange={(e) => handleFormChange('nationality_id', e.target.value)}
                    disabled={isSaving}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  >
                    <option value="">Select nationality...</option>
                    {nationalities.map(nationality => (
                      <option key={nationality.id} value={nationality.id}>{nationality.name}</option>
                    ))}
                  </select>
                </div>
              </>
            )}

            {formData.master_file_type_lookup?.code === 'C' && (
              <>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Incorporation Date
                  </label>
                  <input
                    type="date"
                    value={formData.incorporation_date || ''}
                    onChange={(e) => handleFormChange('incorporation_date', e.target.value)}
                    disabled={isSaving}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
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
                    Industry Sector
                  </label>
                  <input
                    type="text"
                    value={formData.industry_sector || ''}
                    onChange={(e) => handleFormChange('industry_sector', e.target.value)}
                    disabled={isSaving}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Company Size
                  </label>
                  <input
                    type="text"
                    value={formData.company_size || ''}
                    onChange={(e) => handleFormChange('company_size', e.target.value)}
                    disabled={isSaving}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>
              </>
            )}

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

      {/* Section 3: Categorization & Tags */}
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
                  placeholder="Add tags (e.g., VIP, High Risk, Bank)"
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
                Common tags: #VIP, #HighRisk, #Bank, #Director, #Supplier, #Client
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
                placeholder="Additional notes and comments about this master file record..."
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Section 4: System Information */}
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
                value={masterFile.created_at ? new Date(masterFile.created_at).toLocaleDateString('en-GB') : 'N/A'}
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
                value={masterFile.created_by || 'System'}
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
                value={masterFile.updated_at ? new Date(masterFile.updated_at).toLocaleDateString('en-GB') : 'N/A'}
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
                value={masterFile.updated_by || 'System'}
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
                    style={{ width: `${masterFile.data_completeness_score || 0}%` }}
                  ></div>
                </div>
                <span className="text-sm font-medium text-gray-900">{masterFile.data_completeness_score || 0}%</span>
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
                value={masterFile.code}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg bg-gray-50"
                disabled
              />
            </div>
          </div>
        </div>
      </div>

      {/* Success/Error Messages */}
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

      {/* Save Actions */}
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

      {/* Assigned Group Search Modal */}
      {showAssignedGroupModal && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-lg shadow-xl max-w-2xl w-full max-h-[80vh] flex flex-col">
            {/* Modal Header */}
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

            {/* Search Input */}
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

            {/* Search Results */}
            <div className="flex-1 overflow-y-auto p-6">
              {searchLoading && (
                <div className="text-center py-8 text-gray-500">
                  Searching...
                </div>
              )}

              {!searchLoading && assignedGroupSearchTerm.length < 2 && (
                <div className="text-center py-8 text-gray-500">
                  Enter at least 2 characters to search
                </div>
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
                        {result.master_file_type_lookup && (
                          <span className="px-2 py-1 bg-gray-100 text-gray-700 text-xs rounded">
                            {result.master_file_type_lookup.name}
                          </span>
                        )}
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

export default MasterFileDetailGeneral;