import React, { useState, useEffect } from 'react';
import { Plus, Search, CreditCard as Edit, Copy, Trash2, FileText, ChevronDown, ChevronRight } from 'lucide-react';
import SlideInPanel from '../shared/SlideInPanel';
import { useToast } from '../shared/ToastContext';
import ConfirmationModal from '../shared/ConfirmationModal';
import Pagination from '../shared/Pagination';
import {
  getFormTemplates,
  getTemplateCategories,
  getFormTemplateTriggers,
  getTriggerConditions,
  createFormTemplate,
  updateFormTemplate,
  deleteFormTemplate,
  createFormTemplateTrigger,
  updateFormTemplateTrigger,
  deleteFormTemplateTrigger,
  createTriggerCondition,
  deleteTriggerCondition,
  bulkUpdateFormTemplates,
  FormTemplate,
  TemplateCategory,
  FormTemplateTrigger,
  TriggerCondition
} from '../../services/templateService';

const FormLibraryTab: React.FC = () => {
  const toast = useToast();
  const [templates, setTemplates] = useState<FormTemplate[]>([]);
  const [categories, setCategories] = useState<TemplateCategory[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [jurisdictionFilter, setJurisdictionFilter] = useState('All');
  const [statusFilter, setStatusFilter] = useState('All');
  const [formTypeFilter, setFormTypeFilter] = useState('All');
  const [currentPage, setCurrentPage] = useState(1);
  const [rowsPerPage, setRowsPerPage] = useState(25);
  const [selectedTemplates, setSelectedTemplates] = useState<string[]>([]);
  const [showPanel, setShowPanel] = useState(false);
  const [editingTemplate, setEditingTemplate] = useState<FormTemplate | null>(null);
  const [showTriggerPanel, setShowTriggerPanel] = useState(false);
  const [currentTriggers, setCurrentTriggers] = useState<FormTemplateTrigger[]>([]);
  const [triggerConditions, setTriggerConditions] = useState<Record<string, TriggerCondition[]>>({});

  const [formData, setFormData] = useState({
    form_name: '',
    description: '',
    jurisdiction: '',
    form_type: 'Statutory' as 'Statutory' | 'General',
    category_id: '',
    status: 'Active' as 'Active' | 'Inactive',
    auto_generate: false
  });

  const [newTrigger, setNewTrigger] = useState({
    trigger_name: '',
    trigger_type: 'event' as 'event' | 'date' | 'workflow' | 'field_change',
    event_code: '',
    priority: 1,
    is_active: true
  });

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      setLoading(true);
      const [templatesData, categoriesData] = await Promise.all([
        getFormTemplates(),
        getTemplateCategories('form')
      ]);
      setTemplates(templatesData);
      setCategories(categoriesData);
    } catch (error) {
      console.error('Error loading data:', error);
    } finally {
      setLoading(false);
    }
  };

  const loadTriggers = async (templateId: string) => {
    try {
      const triggers = await getFormTemplateTriggers(templateId);
      setCurrentTriggers(triggers);

      const conditionsMap: Record<string, TriggerCondition[]> = {};
      for (const trigger of triggers) {
        const conditions = await getTriggerConditions(trigger.id);
        conditionsMap[trigger.id] = conditions;
      }
      setTriggerConditions(conditionsMap);
    } catch (error) {
      console.error('Error loading triggers:', error);
    }
  };

  const handleOpenPanel = (template?: FormTemplate) => {
    if (template) {
      setEditingTemplate(template);
      setFormData({
        form_name: template.form_name,
        description: template.description || '',
        jurisdiction: template.jurisdiction || '',
        form_type: template.form_type,
        category_id: template.category_id || '',
        status: template.status,
        auto_generate: template.auto_generate
      });
      loadTriggers(template.id);
    } else {
      setEditingTemplate(null);
      setFormData({
        form_name: '',
        description: '',
        jurisdiction: '',
        form_type: 'Statutory',
        category_id: '',
        status: 'Active',
        auto_generate: false
      });
      setCurrentTriggers([]);
      setTriggerConditions({});
    }
    setShowPanel(true);
  };

  const handleSaveTemplate = async () => {
    try {
      if (editingTemplate) {
        await updateFormTemplate(editingTemplate.id, formData);
      } else {
        await createFormTemplate(formData);
      }
      await loadData();
      setShowPanel(false);
    } catch (error) {
      console.error('Error saving template:', error);
      toast.error('Error', 'Failed to save template');
    }
  };

  const [deleteConfirmId, setDeleteConfirmId] = useState<string | null>(null);

  const handleDeleteTemplate = async () => {
    if (!deleteConfirmId) return;
    try {
      await deleteFormTemplate(deleteConfirmId);
      await loadData();
      setDeleteConfirmId(null);
    } catch (error) {
      console.error('Error deleting template:', error);
      toast.error('Error', 'Failed to delete template');
    }
  };

  const handleCopyTemplate = async (template: FormTemplate) => {
    try {
      const newTemplate = {
        ...formData,
        form_name: `${template.form_name} (Copy)`,
        description: template.description || '',
        jurisdiction: template.jurisdiction || '',
        form_type: template.form_type,
        category_id: template.category_id || '',
        status: template.status,
        auto_generate: template.auto_generate
      };
      await createFormTemplate(newTemplate);
      await loadData();
    } catch (error) {
      console.error('Error copying template:', error);
      toast.error('Error', 'Failed to copy template');
    }
  };

  const handleAddTrigger = async () => {
    if (!editingTemplate || !newTrigger.trigger_name) return;

    try {
      const trigger = await createFormTemplateTrigger({
        form_template_id: editingTemplate.id,
        ...newTrigger
      });
      setCurrentTriggers([...currentTriggers, trigger]);
      setNewTrigger({
        trigger_name: '',
        trigger_type: 'event',
        event_code: '',
        priority: currentTriggers.length + 2,
        is_active: true
      });
    } catch (error) {
      console.error('Error adding trigger:', error);
      toast.error('Error', 'Failed to add trigger');
    }
  };

  const handleDeleteTrigger = async (triggerId: string) => {
    try {
      await deleteFormTemplateTrigger(triggerId);
      setCurrentTriggers(currentTriggers.filter(t => t.id !== triggerId));
      const newConditions = { ...triggerConditions };
      delete newConditions[triggerId];
      setTriggerConditions(newConditions);
    } catch (error) {
      console.error('Error deleting trigger:', error);
      toast.error('Error', 'Failed to delete trigger');
    }
  };

  const handleToggleSelect = (id: string) => {
    setSelectedTemplates(prev =>
      prev.includes(id) ? prev.filter(t => t !== id) : [...prev, id]
    );
  };

  const handleToggleSelectAll = () => {
    if (selectedTemplates.length === filteredTemplates.length) {
      setSelectedTemplates([]);
    } else {
      setSelectedTemplates(filteredTemplates.map(t => t.id));
    }
  };

  const handleBulkStatusChange = async (status: 'Active' | 'Inactive') => {
    if (selectedTemplates.length === 0) return;

    try {
      await bulkUpdateFormTemplates(selectedTemplates, { status });
      await loadData();
      setSelectedTemplates([]);
    } catch (error) {
      console.error('Error updating templates:', error);
      toast.error('Error', 'Failed to update templates');
    }
  };

  const getCategoryName = (categoryId?: string) => {
    if (!categoryId) return 'Uncategorized';
    const category = categories.find(c => c.id === categoryId);
    return category?.category_name || 'Unknown';
  };

  const filteredTemplates = templates.filter(template => {
    const matchesSearch = template.form_name.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesJurisdiction = jurisdictionFilter === 'All' || template.jurisdiction === jurisdictionFilter;
    const matchesStatus = statusFilter === 'All' || template.status === statusFilter;
    const matchesFormType = formTypeFilter === 'All' || template.form_type === formTypeFilter;

    return matchesSearch && matchesJurisdiction && matchesStatus && matchesFormType;
  });

  const jurisdictions = Array.from(new Set(templates.map(t => t.jurisdiction).filter(Boolean)));

  useEffect(() => {
    setCurrentPage(1);
  }, [searchTerm, jurisdictionFilter, statusFilter, formTypeFilter]);

  const paginatedTemplates = filteredTemplates.slice(
    (currentPage - 1) * rowsPerPage,
    currentPage * rowsPerPage
  );

  if (loading) {
    return <div className="p-8">Loading...</div>;
  }

  return (
    <div className="p-8">
      <div className="mb-6">
        <h2 className="text-lg font-semibold text-gray-900 mb-4">Form Library - Statutory & General Forms</h2>

        <div className="flex items-center space-x-4 mb-4">
          <div className="flex-1 relative">
            <Search className="w-5 h-5 text-gray-400 absolute left-3 top-1/2 transform -translate-y-1/2" />
            <input
              type="text"
              placeholder="Search Forms..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 w-full"
            />
          </div>

          <select
            value={jurisdictionFilter}
            onChange={(e) => setJurisdictionFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="All">Filter by Jurisdiction: All</option>
            {jurisdictions.map(j => (
              <option key={j} value={j}>{j}</option>
            ))}
          </select>

          <select
            value={formTypeFilter}
            onChange={(e) => setFormTypeFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="All">Filter by Form Type: All</option>
            <option value="Statutory">Statutory</option>
            <option value="General">General</option>
          </select>

          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="All">Filter by Status: All</option>
            <option value="Active">Active</option>
            <option value="Inactive">Inactive</option>
          </select>

          <button
            onClick={() => handleOpenPanel()}
            className="flex items-center space-x-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors whitespace-nowrap"
          >
            <Plus className="w-4 h-4" />
            <span>Create New Form</span>
          </button>
        </div>

        {selectedTemplates.length > 0 && (
          <div className="flex items-center space-x-3 mb-4 p-3 bg-blue-50 rounded-lg border border-blue-200">
            <span className="text-sm text-gray-700 font-medium">
              {selectedTemplates.length} selected
            </span>
            <button
              onClick={() => handleBulkStatusChange('Active')}
              className="px-3 py-1 text-sm bg-green-600 text-white rounded hover:bg-green-700"
            >
              Activate
            </button>
            <button
              onClick={() => handleBulkStatusChange('Inactive')}
              className="px-3 py-1 text-sm bg-gray-600 text-white rounded hover:bg-gray-700"
            >
              Deactivate
            </button>
            <button
              onClick={() => setSelectedTemplates([])}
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
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                  <input
                    type="checkbox"
                    checked={selectedTemplates.length === filteredTemplates.length && filteredTemplates.length > 0}
                    onChange={handleToggleSelectAll}
                    className="rounded"
                  />
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Form Name</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Jurisdiction</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Form Type</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Category</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Status</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {paginatedTemplates.map((template) => (
                <tr key={template.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4">
                    <input
                      type="checkbox"
                      checked={selectedTemplates.includes(template.id)}
                      onChange={() => handleToggleSelect(template.id)}
                      className="rounded"
                    />
                  </td>
                  <td className="px-6 py-4">
                    <div className="text-sm font-medium text-gray-900">{template.form_name}</div>
                    {template.description && (
                      <div className="text-xs text-gray-500 mt-1">{template.description}</div>
                    )}
                  </td>
                  <td className="px-6 py-4 text-sm text-gray-900">{template.jurisdiction || '-'}</td>
                  <td className="px-6 py-4 text-sm text-gray-900">{template.form_type}</td>
                  <td className="px-6 py-4 text-sm text-gray-900">{getCategoryName(template.category_id)}</td>
                  <td className="px-6 py-4">
                    <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${
                      template.status === 'Active' ? 'bg-green-100 text-green-800' : 'bg-gray-100 text-gray-800'
                    }`}>
                      {template.status}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex space-x-2">
                      <button
                        onClick={() => handleOpenPanel(template)}
                        className="text-blue-600 hover:text-blue-800"
                        title="Edit"
                      >
                        <Edit className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => handleCopyTemplate(template)}
                        className="text-green-600 hover:text-green-800"
                        title="Copy"
                      >
                        <Copy className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => setDeleteConfirmId(template.id)}
                        className="text-red-600 hover:text-red-800"
                        title="Delete"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                      <button
                        className="text-gray-600 hover:text-gray-800"
                        title="Edit Document"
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

        <Pagination
          currentPage={currentPage}
          totalItems={filteredTemplates.length}
          rowsPerPage={rowsPerPage}
          onPageChange={setCurrentPage}
          onRowsPerPageChange={(rows) => { setRowsPerPage(rows); setCurrentPage(1); }}
        />
      </div>

      <SlideInPanel
        isOpen={showPanel}
        onClose={() => setShowPanel(false)}
        title={editingTemplate ? 'Edit Form Template' : 'Add New Form Template'}
        onSave={handleSaveTemplate}
        saveText="Save Template"
        width="xl"
      >
        <div className="space-y-6">
          <div>
            <h4 className="text-md font-semibold text-gray-900 mb-4">Basic Information</h4>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Form Name</label>
                <input
                  type="text"
                  value={formData.form_name}
                  onChange={(e) => setFormData({ ...formData, form_name: e.target.value })}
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
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Jurisdiction</label>
                  <input
                    type="text"
                    value={formData.jurisdiction}
                    onChange={(e) => setFormData({ ...formData, jurisdiction: e.target.value })}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Form Type</label>
                  <select
                    value={formData.form_type}
                    onChange={(e) => setFormData({ ...formData, form_type: e.target.value as 'Statutory' | 'General' })}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  >
                    <option value="Statutory">Statutory</option>
                    <option value="General">General</option>
                  </select>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Category</label>
                  <select
                    value={formData.category_id}
                    onChange={(e) => setFormData({ ...formData, category_id: e.target.value })}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  >
                    <option value="">Select Category</option>
                    {categories.map(cat => (
                      <option key={cat.id} value={cat.id}>{cat.category_name}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Status</label>
                  <div className="flex items-center space-x-4 pt-2">
                    <label className="flex items-center">
                      <input
                        type="radio"
                        checked={formData.status === 'Active'}
                        onChange={() => setFormData({ ...formData, status: 'Active' })}
                        className="mr-2"
                      />
                      Active
                    </label>
                    <label className="flex items-center">
                      <input
                        type="radio"
                        checked={formData.status === 'Inactive'}
                        onChange={() => setFormData({ ...formData, status: 'Inactive' })}
                        className="mr-2"
                      />
                      Inactive
                    </label>
                  </div>
                </div>
              </div>
              <div>
                <label className="flex items-center">
                  <input
                    type="checkbox"
                    checked={formData.auto_generate}
                    onChange={(e) => setFormData({ ...formData, auto_generate: e.target.checked })}
                    className="rounded mr-2"
                  />
                  <span className="text-sm text-gray-700">Enable Auto-Generate</span>
                </label>
              </div>
            </div>
          </div>

          {editingTemplate && (
            <div>
              <div className="flex items-center justify-between mb-4">
                <h4 className="text-md font-semibold text-gray-900">Trigger Configuration</h4>
                <button
                  onClick={() => setShowTriggerPanel(!showTriggerPanel)}
                  className="text-blue-600 hover:text-blue-800 text-sm font-medium"
                >
                  {showTriggerPanel ? 'Hide' : 'Show'} Triggers
                </button>
              </div>

              {showTriggerPanel && (
                <div className="space-y-4">
                  <div className="border border-gray-200 rounded-lg p-4 bg-gray-50">
                    <div className="grid grid-cols-2 gap-4 mb-3">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Trigger Name</label>
                        <input
                          type="text"
                          value={newTrigger.trigger_name}
                          onChange={(e) => setNewTrigger({ ...newTrigger, trigger_name: e.target.value })}
                          placeholder="e.g., Director Appointment"
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Event Code</label>
                        <input
                          type="text"
                          value={newTrigger.event_code}
                          onChange={(e) => setNewTrigger({ ...newTrigger, event_code: e.target.value })}
                          placeholder="e.g., DIR_APPOINT"
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                        />
                      </div>
                    </div>
                    <button
                      onClick={handleAddTrigger}
                      className="px-4 py-2 bg-green-600 text-white text-sm rounded-lg hover:bg-green-700"
                    >
                      Add Trigger
                    </button>
                  </div>

                  {currentTriggers.map((trigger) => (
                    <div key={trigger.id} className="border border-gray-300 rounded-lg p-4">
                      <div className="flex items-center justify-between mb-2">
                        <div>
                          <div className="font-medium text-gray-900">{trigger.trigger_name}</div>
                          <div className="text-sm text-gray-500">Event: {trigger.event_code || 'N/A'} | Priority: {trigger.priority}</div>
                        </div>
                        <button
                          onClick={() => handleDeleteTrigger(trigger.id)}
                          className="text-red-600 hover:text-red-800"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                      {triggerConditions[trigger.id] && triggerConditions[trigger.id].length > 0 && (
                        <div className="mt-2 text-sm text-gray-600 space-y-1">
                          {triggerConditions[trigger.id].map((condition) => (
                            <div key={condition.id} className="pl-4 border-l-2 border-gray-300">
                              {condition.condition_type}: {JSON.stringify(condition.condition_value)}
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>
      </SlideInPanel>

      <ConfirmationModal
        isOpen={!!deleteConfirmId}
        onClose={() => setDeleteConfirmId(null)}
        onConfirm={handleDeleteTemplate}
        title="Delete Template"
        message="Are you sure you want to delete this template? This action cannot be undone."
        confirmText="Delete"
        type="danger"
      />
    </div>
  );
};

export default FormLibraryTab;
