import React, { useState, useEffect } from 'react';
import { Plus, Search, CreditCard as Edit, Copy, Trash2, FileSpreadsheet, Folder, FolderOpen, ChevronDown, ChevronRight } from 'lucide-react';
import SlideInPanel from '../shared/SlideInPanel';
import { useToast } from '../shared/ToastContext';
import ConfirmationModal from '../shared/ConfirmationModal';
import Pagination from '../shared/Pagination';
import {
  getExcelReportTemplates,
  getTemplateCategories,
  createExcelReportTemplate,
  updateExcelReportTemplate,
  deleteExcelReportTemplate,
  createTemplateCategory,
  ExcelReportTemplate,
  TemplateCategory
} from '../../services/templateService';

const ExcelReportsTab: React.FC = () => {
  const toast = useToast();
  const [templates, setTemplates] = useState<ExcelReportTemplate[]>([]);
  const [categories, setCategories] = useState<TemplateCategory[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [dataSourceFilter, setDataSourceFilter] = useState('All');
  const [statusFilter, setStatusFilter] = useState('All');
  const [currentPage, setCurrentPage] = useState(1);
  const [rowsPerPage, setRowsPerPage] = useState(25);
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [expandedCategories, setExpandedCategories] = useState<Set<string>>(new Set());
  const [showPanel, setShowPanel] = useState(false);
  const [showCategoryModal, setShowCategoryModal] = useState(false);
  const [editingTemplate, setEditingTemplate] = useState<ExcelReportTemplate | null>(null);

  const [formData, setFormData] = useState({
    report_name: '',
    description: '',
    category_id: '',
    data_sources: [] as string[],
    output_format: 'excel' as 'excel' | 'csv' | 'xml' | 'json',
    field_mappings: {} as Record<string, any>,
    status: 'Active' as 'Active' | 'Inactive'
  });

  const [newCategory, setNewCategory] = useState({
    category_name: '',
    description: '',
    parent_id: ''
  });

  const dataSources = ['Entities', 'Master Files', 'Transactions', 'Compliance Tasks', 'Financial Accounts', 'Relationships'];

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      setLoading(true);
      const [templatesData, categoriesData] = await Promise.all([
        getExcelReportTemplates(),
        getTemplateCategories('excel')
      ]);
      setTemplates(templatesData);
      setCategories(categoriesData);
    } catch (error) {
      console.error('Error loading data:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleOpenPanel = (template?: ExcelReportTemplate) => {
    if (template) {
      setEditingTemplate(template);
      setFormData({
        report_name: template.report_name,
        description: template.description || '',
        category_id: template.category_id || '',
        data_sources: template.data_sources || [],
        output_format: template.output_format,
        field_mappings: template.field_mappings || {},
        status: template.status
      });
    } else {
      setEditingTemplate(null);
      setFormData({
        report_name: '',
        description: '',
        category_id: selectedCategory || '',
        data_sources: [],
        output_format: 'excel',
        field_mappings: {},
        status: 'Active'
      });
    }
    setShowPanel(true);
  };

  const handleSaveTemplate = async () => {
    try {
      if (editingTemplate) {
        await updateExcelReportTemplate(editingTemplate.id, formData);
      } else {
        await createExcelReportTemplate(formData);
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
      await deleteExcelReportTemplate(deleteConfirmId);
      await loadData();
      setDeleteConfirmId(null);
    } catch (error) {
      console.error('Error deleting template:', error);
      toast.error('Error', 'Failed to delete template');
    }
  };

  const handleCopyTemplate = async (template: ExcelReportTemplate) => {
    try {
      const newTemplate = {
        report_name: `${template.report_name} (Copy)`,
        description: template.description || '',
        category_id: template.category_id || '',
        data_sources: template.data_sources,
        output_format: template.output_format,
        field_mappings: template.field_mappings,
        status: template.status
      };
      await createExcelReportTemplate(newTemplate);
      await loadData();
    } catch (error) {
      console.error('Error copying template:', error);
      toast.error('Error', 'Failed to copy template');
    }
  };

  const handleCreateCategory = async () => {
    if (!newCategory.category_name) return;

    try {
      await createTemplateCategory({
        category_name: newCategory.category_name,
        description: newCategory.description,
        parent_id: newCategory.parent_id || undefined,
        template_type: 'excel',
        sort_order: 0,
        is_active: true
      });
      await loadData();
      setShowCategoryModal(false);
      setNewCategory({ category_name: '', description: '', parent_id: '' });
    } catch (error) {
      console.error('Error creating category:', error);
      toast.error('Error', 'Failed to create category');
    }
  };

  const toggleDataSource = (source: string) => {
    setFormData(prev => ({
      ...prev,
      data_sources: prev.data_sources.includes(source)
        ? prev.data_sources.filter(s => s !== source)
        : [...prev.data_sources, source]
    }));
  };

  const toggleCategory = (categoryId: string) => {
    setExpandedCategories(prev => {
      const newSet = new Set(prev);
      if (newSet.has(categoryId)) {
        newSet.delete(categoryId);
      } else {
        newSet.add(categoryId);
      }
      return newSet;
    });
  };

  const getCategoryTree = () => {
    const rootCategories = categories.filter(c => !c.parent_id);
    const buildTree = (parentId?: string): TemplateCategory[] => {
      return categories
        .filter(c => c.parent_id === parentId)
        .sort((a, b) => a.sort_order - b.sort_order);
    };

    const renderCategory = (category: TemplateCategory, level: number = 0) => {
      const children = buildTree(category.id);
      const hasChildren = children.length > 0;
      const isExpanded = expandedCategories.has(category.id);
      const isSelected = selectedCategory === category.id;
      const templateCount = templates.filter(t => t.category_id === category.id).length;

      return (
        <div key={category.id}>
          <button
            onClick={() => {
              if (hasChildren) {
                toggleCategory(category.id);
              }
              setSelectedCategory(category.id);
            }}
            className={`w-full flex items-center space-x-2 px-3 py-2 rounded-lg text-sm transition-colors ${
              isSelected ? 'bg-blue-100 text-blue-900' : 'hover:bg-gray-100 text-gray-700'
            }`}
            style={{ paddingLeft: `${12 + level * 20}px` }}
          >
            {hasChildren && (
              <span onClick={(e) => { e.stopPropagation(); toggleCategory(category.id); }}>
                {isExpanded ? <ChevronDown className="w-4 h-4" /> : <ChevronRight className="w-4 h-4" />}
              </span>
            )}
            {!hasChildren && <span className="w-4" />}
            {isExpanded ? <FolderOpen className="w-4 h-4" /> : <Folder className="w-4 h-4" />}
            <span className="flex-1 text-left">{category.category_name}</span>
            {templateCount > 0 && (
              <span className="px-2 py-0.5 bg-gray-200 text-gray-600 rounded-full text-xs">
                {templateCount}
              </span>
            )}
          </button>
          {isExpanded && children.map(child => renderCategory(child, level + 1))}
        </div>
      );
    };

    return rootCategories.map(category => renderCategory(category));
  };

  const getCategoryName = (categoryId?: string) => {
    if (!categoryId) return 'Uncategorized';
    const category = categories.find(c => c.id === categoryId);
    return category?.category_name || 'Unknown';
  };

  const filteredTemplates = templates.filter(template => {
    const matchesSearch = template.report_name.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = statusFilter === 'All' || template.status === statusFilter;
    const matchesDataSource = dataSourceFilter === 'All' || template.data_sources.includes(dataSourceFilter);
    const matchesCategory = !selectedCategory || template.category_id === selectedCategory;

    return matchesSearch && matchesStatus && matchesDataSource && matchesCategory;
  });

  useEffect(() => {
    setCurrentPage(1);
  }, [searchTerm, dataSourceFilter, statusFilter, selectedCategory]);

  const paginatedTemplates = filteredTemplates.slice(
    (currentPage - 1) * rowsPerPage,
    currentPage * rowsPerPage
  );

  if (loading) {
    return <div className="p-8">Loading...</div>;
  }

  return (
    <div className="flex h-full">
      <div className="w-64 bg-white border-r border-gray-200 p-4 overflow-y-auto">
        <div className="mb-4 flex items-center justify-between">
          <h3 className="font-semibold text-gray-900">Categories</h3>
          <button
            onClick={() => setShowCategoryModal(true)}
            className="text-blue-600 hover:text-blue-800"
            title="Add Category"
          >
            <Plus className="w-4 h-4" />
          </button>
        </div>

        <button
          onClick={() => setSelectedCategory(null)}
          className={`w-full flex items-center space-x-2 px-3 py-2 rounded-lg text-sm mb-2 transition-colors ${
            selectedCategory === null ? 'bg-blue-100 text-blue-900' : 'hover:bg-gray-100 text-gray-700'
          }`}
        >
          <Folder className="w-4 h-4" />
          <span className="flex-1 text-left">All Reports</span>
          <span className="px-2 py-0.5 bg-gray-200 text-gray-600 rounded-full text-xs">
            {templates.length}
          </span>
        </button>

        <div className="space-y-1">
          {getCategoryTree()}
        </div>
      </div>

      <div className="flex-1 p-8 overflow-y-auto">
        <div className="mb-6">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">
            Excel Reports - Data Export & Analysis Templates
          </h2>

          <div className="flex items-center space-x-4 mb-4">
            <div className="flex-1 relative">
              <Search className="w-5 h-5 text-gray-400 absolute left-3 top-1/2 transform -translate-y-1/2" />
              <input
                type="text"
                placeholder="Search Reports..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 w-full"
              />
            </div>

            <select
              value={dataSourceFilter}
              onChange={(e) => setDataSourceFilter(e.target.value)}
              className="px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="All">Filter by Data Source: All</option>
              {dataSources.map(source => (
                <option key={source} value={source}>{source}</option>
              ))}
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
              <span>Create New Report</span>
            </button>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Report Name</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Category</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Data Sources</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Format</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Status</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {paginatedTemplates.map((template) => (
                  <tr key={template.id} className="hover:bg-gray-50">
                    <td className="px-6 py-4">
                      <div className="text-sm font-medium text-gray-900">{template.report_name}</div>
                      {template.description && (
                        <div className="text-xs text-gray-500 mt-1">{template.description}</div>
                      )}
                    </td>
                    <td className="px-6 py-4 text-sm text-gray-900">{getCategoryName(template.category_id)}</td>
                    <td className="px-6 py-4 text-sm text-gray-900">
                      {template.data_sources.length > 0
                        ? template.data_sources.join(', ')
                        : 'None'}
                    </td>
                    <td className="px-6 py-4 text-sm text-gray-900 uppercase">{template.output_format}</td>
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
                          <FileSpreadsheet className="w-4 h-4" />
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
      </div>

      <SlideInPanel
        isOpen={showPanel}
        onClose={() => setShowPanel(false)}
        title={editingTemplate ? 'Edit Excel Report' : 'Add New Excel Report'}
        onSave={handleSaveTemplate}
        saveText="Save Report"
        width="lg"
      >
        <div className="space-y-6">
          <div>
            <h4 className="text-md font-semibold text-gray-900 mb-4">Basic Information</h4>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Report Name</label>
                <input
                  type="text"
                  value={formData.report_name}
                  onChange={(e) => setFormData({ ...formData, report_name: e.target.value })}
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
            </div>
          </div>

          <div>
            <h4 className="text-md font-semibold text-gray-900 mb-4">Data Sources</h4>
            <div className="space-y-2">
              {dataSources.map(source => (
                <label key={source} className="flex items-center">
                  <input
                    type="checkbox"
                    checked={formData.data_sources.includes(source)}
                    onChange={() => toggleDataSource(source)}
                    className="rounded mr-2"
                  />
                  <span className="text-sm text-gray-700">{source}</span>
                </label>
              ))}
            </div>
          </div>

          <div>
            <h4 className="text-md font-semibold text-gray-900 mb-4">Template Settings</h4>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Output Format</label>
                <div className="grid grid-cols-2 gap-3">
                  <label className="flex items-center">
                    <input
                      type="radio"
                      checked={formData.output_format === 'excel'}
                      onChange={() => setFormData({ ...formData, output_format: 'excel' })}
                      className="mr-2"
                    />
                    Excel Workbook
                  </label>
                  <label className="flex items-center">
                    <input
                      type="radio"
                      checked={formData.output_format === 'csv'}
                      onChange={() => setFormData({ ...formData, output_format: 'csv' })}
                      className="mr-2"
                    />
                    CSV
                  </label>
                  <label className="flex items-center">
                    <input
                      type="radio"
                      checked={formData.output_format === 'xml'}
                      onChange={() => setFormData({ ...formData, output_format: 'xml' })}
                      className="mr-2"
                    />
                    XML
                  </label>
                  <label className="flex items-center">
                    <input
                      type="radio"
                      checked={formData.output_format === 'json'}
                      onChange={() => setFormData({ ...formData, output_format: 'json' })}
                      className="mr-2"
                    />
                    JSON
                  </label>
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Status</label>
                <div className="flex items-center space-x-4">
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
          </div>
        </div>
      </SlideInPanel>

      {showCategoryModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center">
          <div className="bg-white rounded-lg p-6 w-full max-w-md">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Add New Category</h3>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Category Name</label>
                <input
                  type="text"
                  value={newCategory.category_name}
                  onChange={(e) => setNewCategory({ ...newCategory, category_name: e.target.value })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Description</label>
                <input
                  type="text"
                  value={newCategory.description}
                  onChange={(e) => setNewCategory({ ...newCategory, description: e.target.value })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Parent Category</label>
                <select
                  value={newCategory.parent_id}
                  onChange={(e) => setNewCategory({ ...newCategory, parent_id: e.target.value })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  <option value="">None (Root Category)</option>
                  {categories.filter(c => !c.parent_id).map(cat => (
                    <option key={cat.id} value={cat.id}>{cat.category_name}</option>
                  ))}
                </select>
              </div>
            </div>
            <div className="flex justify-end space-x-3 mt-6">
              <button
                onClick={() => {
                  setShowCategoryModal(false);
                  setNewCategory({ category_name: '', description: '', parent_id: '' });
                }}
                className="px-4 py-2 text-gray-600 border border-gray-300 rounded-lg hover:bg-gray-50"
              >
                Cancel
              </button>
              <button
                onClick={handleCreateCategory}
                className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
              >
                Create Category
              </button>
            </div>
          </div>
        </div>
      )}

      <ConfirmationModal
        isOpen={!!deleteConfirmId}
        onClose={() => setDeleteConfirmId(null)}
        onConfirm={handleDeleteTemplate}
        title="Delete Report Template"
        message="Are you sure you want to delete this report template? This action cannot be undone."
        confirmText="Delete"
        type="danger"
      />
    </div>
  );
};

export default ExcelReportsTab;
