import React, { useState, useEffect } from 'react';
import { masterfileService } from '../services/masterfileService';
import { useToast } from './shared/ToastContext';

interface EntityDetailPageGeneralProps {
  entityId: string | number;
}

const EntityDetailPageGeneral: React.FC<EntityDetailPageGeneralProps> = ({ entityId }) => {
  const toast = useToast();
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [formData, setFormData] = useState({
    full_legal_name: '',
    code: '',
    master_file_type: '',
    incorporation_date: '',
    status: '',
    notes: ''
  });

  useEffect(() => {
    fetchEntityData();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [entityId]);

  const fetchEntityData = async () => {
    try {
      setLoading(true);
      const data = await masterfileService.getMasterFileById(String(entityId));

      if (data) {
        setFormData({
          full_legal_name: data.full_legal_name || data.name || '',
          code: data.code || '',
          master_file_type: data.master_file_type || '',
          incorporation_date: data.incorporation_date || '',
          status: data.status || '',
          notes: data.notes || ''
        });
      }
    } catch (err) {
      console.error('Error fetching entity:', err);
      toast.error('Load Failed', 'Failed to load entity data');
    } finally {
      setLoading(false);
    }
  };

  const handleSave = async () => {
    try {
      setSaving(true);
      await masterfileService.updateMasterFile(String(entityId), formData);
      toast.success('Saved', 'Changes saved successfully');
    } catch (err: any) {
      console.error('Error saving entity:', err);
      toast.error('Save Failed', err.message);
    } finally {
      setSaving(false);
    }
  };

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center py-12">
        <p className="text-gray-600">Loading entity data...</p>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      {/* Section 1: Core Entity Identity */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200">
        <div className="p-6 border-b border-gray-200">
          <h3 className="text-lg font-semibold text-gray-900">Core Entity Identity</h3>
          <p className="text-sm text-gray-600 mt-1">Legal identifiers that define the entity</p>
        </div>
        <div className="p-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Full Legal Name
              </label>
              <input
                type="text"
                value={formData.full_legal_name}
                onChange={(e) => handleInputChange('full_legal_name', e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Entity Type
              </label>
              <select
                value={formData.master_file_type}
                onChange={(e) => handleInputChange('master_file_type', e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                <option value="">Select Type</option>
                <option value="C">Private Limited Company</option>
                <option value="L">Legal Entity</option>
                <option value="Trust">Trust</option>
                <option value="Foundation">Foundation</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Jurisdiction of Incorporation/Formation
              </label>
              <select
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                <option>Singapore</option>
                <option>British Virgin Islands</option>
                <option>Cayman Islands</option>
                <option>Delaware, USA</option>
                <option>Hong Kong</option>
                <option>United Kingdom</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Date of Incorporation/Formation
              </label>
              <input
                type="date"
                value={formData.incorporation_date}
                onChange={(e) => handleInputChange('incorporation_date', e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Registration Number
              </label>
              <input
                type="text"
                value={formData.code}
                onChange={(e) => handleInputChange('code', e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Legal Status
              </label>
              <select
                value={formData.status}
                onChange={(e) => handleInputChange('status', e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                <option value="">Select Status</option>
                <option value="A">Active</option>
                <option value="I">Inactive</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Sub-Status
              </label>
              <select
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                <option value="">Select Sub-Status</option>
                <option>Dormant</option>
                <option>Shelf Company</option>
                <option>Voluntary Liquidation</option>
                <option>Winding Up</option>
              </select>
            </div>
          </div>
        </div>
      </div>

      {/* Section 2: Key Dates & Financials */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200">
        <div className="p-6 border-b border-gray-200">
          <h3 className="text-lg font-semibold text-gray-900">Key Dates & Financials</h3>
          <p className="text-sm text-gray-600 mt-1">Compliance-critical dates and financial information</p>
        </div>
        <div className="p-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Audit Requirement
              </label>
              <select
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                <option>Arrange Audit</option>
                <option>Audit Arranged by Others</option>
                <option>Audit Waived</option>
                <option>No Audit Required</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Client Account Type
              </label>
              <select
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                <option>Accounts Completed by Others</option>
                <option>Dormant Accounts Required</option>
                <option>Full Accounts Required</option>
                <option>Provisionally Accounts will be Required</option>
                <option>Not Applicable</option>
              </select>
            </div>           
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Frequency
              </label>
              <select
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                <option>Annually</option>
                <option>Semi-Annually</option>
                <option>Quarterly</option>
                <option>Monthly</option>
                <option>Not Applicable</option>
              </select>
            </div>           
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Reporting Currency
              </label>
              <div className="relative">
                <input
                  type="text"
                  placeholder="e.g., USD, CNY"
                  className="w-full px-3 py-2 pr-10 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
                <svg className="w-4 h-4 text-gray-400 absolute right-3 top-1/2 transform -translate-y-1/2 cursor-pointer hover:text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
              </div>
            </div>
            <div className="md:col-span-2">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Financial Year-End Date
                  </label>
                  <input
                    type="date"
                    defaultValue="2024-12-31"
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Financial From Date
                  </label>
                  <input
                    type="date"
                    defaultValue="2024-01-01"
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Financial To Date
                  </label>
                  <input
                    type="date"
                    defaultValue="2024-12-31"
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>
              </div>
            </div>
            <div className="md:col-span-2">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Date Last Audit
                  </label>
                  <input
                    type="date"
                    defaultValue="2024-12-31"
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Date Last Accounts
                  </label>
                  <input
                    type="date"
                    defaultValue="2024-01-01"
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Date Accounts Filed
                  </label>
                  <input
                    type="date"
                    defaultValue="2024-12-31"
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Annual Return / Tax Filing Date
              </label>
              <input
                type="date"
                defaultValue="2025-01-15"
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>
            <div className="md:col-span-2">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    AGM Due Date
                  </label>
                  <input
                    type="date"
                    defaultValue="2025-03-15"
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Next AGM Date
                  </label>
                  <input
                    type="date"
                    defaultValue="2025-03-20"
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Incorporation Anniversary
                <span className="text-xs text-gray-500 ml-2">(auto-calculated)</span>
              </label>
              <input
                type="date"
                value={formData.incorporation_date}
                readOnly
                className="w-full px-3 py-2 border border-gray-300 rounded-lg bg-gray-50 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Date of First Registration
              </label>
              <input
                type="date"
                value={formData.incorporation_date}
                onChange={(e) => handleInputChange('incorporation_date', e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Section 3: Internal Administration & Notes */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200">
        <div className="p-6 border-b border-gray-200">
          <h3 className="text-lg font-semibold text-gray-900">Internal Administration & Notes</h3>
          <p className="text-sm text-gray-600 mt-1">Operational metadata for internal use</p>
        </div>
        <div className="p-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Client / Group Affiliation
              </label>
              <div className="relative">
                <input
                  type="text"
                  placeholder="e.g., TechCorp Group"
                  className="w-full px-3 py-2 pr-10 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
                <svg className="w-4 h-4 text-gray-400 absolute right-3 top-1/2 transform -translate-y-1/2 cursor-pointer hover:text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Responsible Manager / Officer
              </label>
              <select
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                <option value="">Select Manager</option>
                <option>John Smith</option>
                <option>Sarah Chen</option>
                <option>Mike Johnson</option>
                <option>Lisa Wong</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Project
              </label>
              <div className="relative">
                <input
                  type="text"
                  placeholder="e.g., TechCorp Project"
                  className="w-full px-3 py-2 pr-10 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
                <svg className="w-4 h-4 text-gray-400 absolute right-3 top-1/2 transform -translate-y-1/2 cursor-pointer hover:text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
              </div>
            </div>
<div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Internal Risk Rating
              </label>
              <select
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                <option>Low</option>
                <option>Medium</option>
                <option>High</option>
              </select>
            </div>
            <div className="md:col-span-2">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                General Notes
              </label>
              <textarea
                rows={4}
                value={formData.notes}
                onChange={(e) => handleInputChange('notes', e.target.value)}
                placeholder="e.g., Bank requires certified docs annually, Client prefers communication via email"
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none"
              />
              <p className="text-xs text-gray-500 mt-1">
                Examples: "Bank requires certified docs annually", "Client prefers communication via email"
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Save Actions */}
      <div className="flex justify-end space-x-4">
        <button
          className="px-6 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
          onClick={fetchEntityData}
          disabled={saving}
        >
          Cancel
        </button>
        <button
          className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors disabled:bg-gray-400 disabled:cursor-not-allowed"
          onClick={handleSave}
          disabled={saving}
        >
          {saving ? 'Saving...' : 'Save Changes'}
        </button>
      </div>
    </div>
  );
};

export default EntityDetailPageGeneral;