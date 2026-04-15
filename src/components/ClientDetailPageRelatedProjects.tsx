import React, { useState, useEffect } from 'react';
import { Search, Eye, Briefcase, CheckCircle, XCircle, Filter, Download, Loader2, Plus, Pencil, Trash2, X } from 'lucide-react';
import { masterfileService, type Relation, type RelationshipType, type MasterFile } from '../services/masterfileService';

interface RelatedProject {
  id: string;
  relationId: string;
  code: string;
  name: string;
  category: string;
  status: string;
  statusLabel: string;
  jurisdiction: string;
  relationshipManager: string;
  relationshipType: string;
  relationshipTypeId: string;
  isActive: boolean;
  effectiveDate: string;
  endDate: string | null;
  remarks: string | null;
}

interface ClientDetailPageRelatedProjectsProps {
  clientId: string;
  onSectionChange: (section: string, entityId?: string) => void;
}

const ClientDetailPageRelatedProjects: React.FC<ClientDetailPageRelatedProjectsProps> = ({ clientId, onSectionChange }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [typeFilter, setTypeFilter] = useState('All Types');
  const [statusFilter, setStatusFilter] = useState('All Statuses');
  const [projects, setProjects] = useState<RelatedProject[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const [showAddModal, setShowAddModal] = useState(false);
  const [showEditModal, setShowEditModal] = useState(false);
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);
  const [selectedProject, setSelectedProject] = useState<RelatedProject | null>(null);
  const [relationshipTypes, setRelationshipTypes] = useState<RelationshipType[]>([]);
  const [saving, setSaving] = useState(false);
  const [saveError, setSaveError] = useState<string | null>(null);

  const [mfSearchTerm, setMfSearchTerm] = useState('');
  const [mfSearchResults, setMfSearchResults] = useState<MasterFile[]>([]);
  const [mfSearchLoading, setMfSearchLoading] = useState(false);
  const [selectedMasterFile, setSelectedMasterFile] = useState<MasterFile | null>(null);

  const [formRelTypeId, setFormRelTypeId] = useState('');
  const [formEffectiveDate, setFormEffectiveDate] = useState(new Date().toISOString().split('T')[0]);
  const [formEndDate, setFormEndDate] = useState('');
  const [formRemarks, setFormRemarks] = useState('');
  const [formIsActive, setFormIsActive] = useState(true);

  useEffect(() => {
    loadRelatedProjects();
    loadRelationshipTypes();
  }, [clientId]);

  useEffect(() => {
    if (!mfSearchTerm || mfSearchTerm.length < 2) {
      setMfSearchResults([]);
      return;
    }
    const timer = setTimeout(async () => {
      try {
        setMfSearchLoading(true);
        const results = await masterfileService.searchMasterFiles(mfSearchTerm, 20);
        const projectResults = (results || []).filter(mf => mf.master_file_type === 'R');
        setMfSearchResults(projectResults);
      } catch (err) {
        console.error('Error searching masterfiles:', err);
        setMfSearchResults([]);
      } finally {
        setMfSearchLoading(false);
      }
    }, 300);
    return () => clearTimeout(timer);
  }, [mfSearchTerm]);

  const loadRelationshipTypes = async () => {
    try {
      const types = await masterfileService.getAllRelationshipTypes();
      setRelationshipTypes(types);
    } catch (err) {
      console.error('Error loading relationship types:', err);
    }
  };

  const loadRelatedProjects = async () => {
    try {
      setLoading(true);
      setError(null);
      const allRelations = await masterfileService.getAllRelationsForMasterfile(clientId);

      const projectRelations: RelatedProject[] = [];
      for (const rel of allRelations) {
        const isFrom = rel.from_entity_id === clientId;
        const targetMf = isFrom ? rel.to_masterfile : rel.from_masterfile;

        if (!targetMf || targetMf.master_file_type !== 'R') continue;

        const statusCode = targetMf.status;
        const statusLookup = targetMf.status_lookup as { name: string } | null;
        let statusLabel = statusLookup?.name || 'Unknown';
        if (!statusLookup) {
          switch (statusCode) {
            case 'A': statusLabel = 'Active'; break;
            case 'C': statusLabel = 'Completed'; break;
            case 'I': statusLabel = 'Inactive'; break;
            default: statusLabel = statusCode || 'Unknown';
          }
        }

        const jurisdictionLookup = targetMf.jurisdiction_lookup as { name: string } | null;
        const rm = targetMf.relationship_manager as { first_name: string; last_name: string } | null;

        projectRelations.push({
          id: targetMf.id,
          relationId: rel.id,
          code: targetMf.code,
          name: targetMf.full_legal_name,
          category: targetMf.category || 'N/A',
          status: statusCode || '',
          statusLabel,
          jurisdiction: jurisdictionLookup?.name || 'N/A',
          relationshipManager: rm ? `${rm.first_name} ${rm.last_name}` : 'N/A',
          relationshipType: rel.relationship_type?.description || 'N/A',
          relationshipTypeId: rel.relationship_type_id,
          isActive: rel.is_active,
          effectiveDate: rel.effective_date,
          endDate: rel.end_date || null,
          remarks: rel.remarks || null,
        });
      }

      setProjects(projectRelations);
    } catch (err) {
      console.error('Error loading related projects:', err);
      setError('Failed to load related projects');
    } finally {
      setLoading(false);
    }
  };

  const categories = [...new Set(projects.map(p => p.category).filter(Boolean))];

  const filteredProjects = projects.filter(project => {
    const matchesSearch = project.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         project.code.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesType = typeFilter === 'All Types' || project.category === typeFilter;
    const matchesStatus = statusFilter === 'All Statuses' || project.statusLabel === statusFilter;
    return matchesSearch && matchesType && matchesStatus;
  });

  const activeProjects = projects.filter(p => p.status === 'A');
  const completedProjects = projects.filter(p => p.status === 'C');

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'A': return 'bg-green-100 text-green-800';
      case 'C': return 'bg-gray-100 text-gray-800';
      case 'I': return 'bg-amber-100 text-amber-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const handleProjectClick = (projectId: string) => {
    onSectionChange('project-detail', projectId);
  };

  const resetForm = () => {
    setSelectedMasterFile(null);
    setMfSearchTerm('');
    setMfSearchResults([]);
    setFormRelTypeId('');
    setFormEffectiveDate(new Date().toISOString().split('T')[0]);
    setFormEndDate('');
    setFormRemarks('');
    setFormIsActive(true);
    setSaveError(null);
  };

  const handleOpenAdd = () => {
    resetForm();
    setShowAddModal(true);
  };

  const handleOpenEdit = (project: RelatedProject) => {
    setSelectedProject(project);
    setFormRelTypeId(project.relationshipTypeId);
    setFormEffectiveDate(project.effectiveDate || '');
    setFormEndDate(project.endDate || '');
    setFormRemarks(project.remarks || '');
    setFormIsActive(project.isActive);
    setSaveError(null);
    setShowEditModal(true);
  };

  const handleOpenDelete = (project: RelatedProject) => {
    setSelectedProject(project);
    setShowDeleteConfirm(true);
  };

  const handleAdd = async () => {
    if (!selectedMasterFile || !formRelTypeId) {
      setSaveError('Please select a project and relationship type');
      return;
    }
    try {
      setSaving(true);
      setSaveError(null);
      await masterfileService.addRelation({
        from_entity_id: clientId,
        to_entity_id: selectedMasterFile.id,
        relationship_type_id: formRelTypeId,
        effective_date: formEffectiveDate,
        end_date: formEndDate || null,
        remarks: formRemarks || null,
        is_active: formIsActive,
        rel_class: 'CR',
      });
      setShowAddModal(false);
      resetForm();
      await loadRelatedProjects();
    } catch (err: any) {
      setSaveError(err?.message || 'Failed to add relation');
    } finally {
      setSaving(false);
    }
  };

  const handleEdit = async () => {
    if (!selectedProject || !formRelTypeId) {
      setSaveError('Please select a relationship type');
      return;
    }
    try {
      setSaving(true);
      setSaveError(null);
      await masterfileService.updateRelation(selectedProject.relationId, {
        relationship_type_id: formRelTypeId,
        effective_date: formEffectiveDate,
        end_date: formEndDate || null,
        remarks: formRemarks || null,
        is_active: formIsActive,
      });
      setShowEditModal(false);
      setSelectedProject(null);
      await loadRelatedProjects();
    } catch (err: any) {
      setSaveError(err?.message || 'Failed to update relation');
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async () => {
    if (!selectedProject) return;
    try {
      setSaving(true);
      await masterfileService.deleteRelation(selectedProject.relationId);
      setShowDeleteConfirm(false);
      setSelectedProject(null);
      await loadRelatedProjects();
    } catch (err: any) {
      console.error('Error deleting relation:', err);
    } finally {
      setSaving(false);
    }
  };

  const handleReset = () => {
    setSearchTerm('');
    setTypeFilter('All Types');
    setStatusFilter('All Statuses');
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center py-16">
        <Loader2 className="w-6 h-6 text-blue-600 animate-spin mr-3" />
        <span className="text-gray-600">Loading related projects...</span>
      </div>
    );
  }

  if (error) {
    return (
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-8 text-center">
        <p className="text-red-600">{error}</p>
        <button
          onClick={loadRelatedProjects}
          className="mt-4 px-4 py-2 text-blue-600 hover:text-blue-800 transition-colors"
        >
          Retry
        </button>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white rounded-lg shadow-sm border-l-4 border-blue-600 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600 mb-1">Total Projects</p>
              <p className="text-3xl font-bold text-gray-900">{projects.length}</p>
            </div>
            <div className="p-3 bg-blue-100 rounded-lg">
              <Briefcase className="w-8 h-8 text-blue-700" />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-sm border-l-4 border-green-600 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600 mb-1">Active Projects</p>
              <p className="text-3xl font-bold text-gray-900">{activeProjects.length}</p>
            </div>
            <div className="p-3 bg-green-100 rounded-lg">
              <CheckCircle className="w-8 h-8 text-green-700" />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-sm border-l-4 border-gray-400 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600 mb-1">Completed Projects</p>
              <p className="text-3xl font-bold text-gray-900">{completedProjects.length}</p>
            </div>
            <div className="p-3 bg-gray-100 rounded-lg">
              <XCircle className="w-8 h-8 text-gray-700" />
            </div>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between space-y-4 lg:space-y-0 mb-6">
          <div className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-4 flex-1">
            <div className="relative flex-1 max-w-md">
              <Search className="w-5 h-5 text-gray-400 absolute left-3 top-1/2 transform -translate-y-1/2" />
              <input
                type="text"
                placeholder="Search by project name or code"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent w-full"
              />
            </div>

            <select
              value={typeFilter}
              onChange={(e) => setTypeFilter(e.target.value)}
              className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              <option>All Types</option>
              {categories.map(cat => (
                <option key={cat}>{cat}</option>
              ))}
            </select>

            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              <option>All Statuses</option>
              <option>Active</option>
              <option>Completed</option>
              <option>Inactive</option>
            </select>
          </div>

          <div className="flex space-x-2">
            <button
              onClick={handleReset}
              className="flex items-center space-x-2 px-4 py-2 text-gray-600 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
            >
              <Filter className="w-4 h-4" />
              <span>Reset</span>
            </button>
            <button className="flex items-center space-x-2 px-4 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors">
              <Download className="w-4 h-4" />
              <span>Export</span>
            </button>
            <button
              onClick={handleOpenAdd}
              className="flex items-center space-x-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
            >
              <Plus className="w-4 h-4" />
              <span>Add Project</span>
            </button>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50 border-b border-gray-200">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Project Name
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Code
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Category
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Jurisdiction
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Relationship
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Manager
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Status
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {filteredProjects.map((project) => (
                <tr key={project.id} className="hover:bg-gray-50 transition-colors">
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div
                      className="text-sm font-medium text-blue-600 hover:text-blue-800 cursor-pointer"
                      onClick={() => handleProjectClick(project.id)}
                    >
                      {project.name}
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                    {project.code}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className="inline-flex px-2 py-1 text-xs font-medium bg-blue-100 text-blue-800 rounded-full">
                      {project.category}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                    {project.jurisdiction}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className="inline-flex px-2 py-1 text-xs font-medium bg-teal-100 text-teal-800 rounded-full">
                      {project.relationshipType}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                    {project.relationshipManager}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className={`inline-flex px-2 py-1 text-xs font-medium rounded-full ${getStatusColor(project.status)}`}>
                      {project.statusLabel}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                    <div className="flex items-center space-x-2">
                      <button
                        onClick={() => handleProjectClick(project.id)}
                        className="text-blue-600 hover:text-blue-800 transition-colors"
                        title="View"
                      >
                        <Eye className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => handleOpenEdit(project)}
                        className="text-gray-600 hover:text-gray-800 transition-colors"
                        title="Edit Relation"
                      >
                        <Pencil className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => handleOpenDelete(project)}
                        className="text-red-500 hover:text-red-700 transition-colors"
                        title="Remove Relation"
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

        {filteredProjects.length === 0 && (
          <div className="text-center py-12">
            <Briefcase className="w-12 h-12 text-gray-400 mx-auto mb-4" />
            <p className="text-gray-600">
              {projects.length === 0
                ? 'No related projects found for this client'
                : 'No projects found matching your filters'}
            </p>
          </div>
        )}

        {projects.length > 0 && (
          <div className="mt-6 flex items-center justify-between border-t pt-4">
            <div className="text-sm text-gray-500">
              Showing {filteredProjects.length} of {projects.length} projects
            </div>
          </div>
        )}
      </div>
      {showAddModal && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-lg shadow-xl max-w-2xl w-full max-h-[85vh] flex flex-col">
            <div className="flex items-center justify-between p-6 border-b border-gray-200">
              <h3 className="text-lg font-semibold text-gray-900">Add Related Project</h3>
              <button onClick={() => { setShowAddModal(false); resetForm(); }} className="p-2 text-gray-400 hover:text-gray-600">
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="flex-1 overflow-y-auto p-6 space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Search Project Master File</label>
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                  <input
                    type="text"
                    value={selectedMasterFile ? `${selectedMasterFile.code} - ${selectedMasterFile.full_legal_name}` : mfSearchTerm}
                    onChange={(e) => { setSelectedMasterFile(null); setMfSearchTerm(e.target.value); }}
                    placeholder="Search by code or name..."
                    className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                  {selectedMasterFile && (
                    <button onClick={() => { setSelectedMasterFile(null); setMfSearchTerm(''); }} className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600">
                      <X className="w-4 h-4" />
                    </button>
                  )}
                </div>
                {!selectedMasterFile && mfSearchTerm.length >= 2 && (
                  <div className="mt-2 border border-gray-200 rounded-lg max-h-48 overflow-y-auto">
                    {mfSearchLoading ? (
                      <div className="p-3 text-center text-gray-500 text-sm">Searching...</div>
                    ) : mfSearchResults.length === 0 ? (
                      <div className="p-3 text-center text-gray-500 text-sm">No project master files found</div>
                    ) : (
                      mfSearchResults.map(mf => (
                        <button
                          key={mf.id}
                          onClick={() => { setSelectedMasterFile(mf); setMfSearchTerm(''); setMfSearchResults([]); }}
                          className="w-full text-left px-4 py-3 hover:bg-blue-50 border-b border-gray-100 last:border-b-0 transition-colors"
                        >
                          <p className="text-sm font-medium text-gray-900">{mf.code}</p>
                          <p className="text-xs text-gray-500">{mf.full_legal_name}</p>
                        </button>
                      ))
                    )}
                  </div>
                )}
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Relationship Type</label>
                <select value={formRelTypeId} onChange={(e) => setFormRelTypeId(e.target.value)} className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500">
                  <option value="">Select relationship type...</option>
                  {relationshipTypes.map(rt => (
                    <option key={rt.id} value={rt.id}>{rt.description} ({rt.type_code})</option>
                  ))}
                </select>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Effective Date</label>
                  <input type="date" value={formEffectiveDate} onChange={(e) => setFormEffectiveDate(e.target.value)} className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">End Date</label>
                  <input type="date" value={formEndDate} onChange={(e) => setFormEndDate(e.target.value)} className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500" />
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Remarks</label>
                <textarea rows={2} value={formRemarks} onChange={(e) => setFormRemarks(e.target.value)} className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none" />
              </div>
              <div className="flex items-center space-x-2">
                <input type="checkbox" id="addIsActive" checked={formIsActive} onChange={(e) => setFormIsActive(e.target.checked)} className="h-4 w-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500" />
                <label htmlFor="addIsActive" className="text-sm text-gray-700">Active</label>
              </div>
              {saveError && <p className="text-red-600 text-sm">{saveError}</p>}
            </div>
            <div className="p-6 border-t border-gray-200 flex justify-end space-x-3">
              <button onClick={() => { setShowAddModal(false); resetForm(); }} className="px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50">Cancel</button>
              <button onClick={handleAdd} disabled={saving} className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-50">{saving ? 'Adding...' : 'Add Project'}</button>
            </div>
          </div>
        </div>
      )}

      {showEditModal && selectedProject && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-lg shadow-xl max-w-lg w-full max-h-[85vh] flex flex-col">
            <div className="flex items-center justify-between p-6 border-b border-gray-200">
              <h3 className="text-lg font-semibold text-gray-900">Edit Relation - {selectedProject.name}</h3>
              <button onClick={() => setShowEditModal(false)} className="p-2 text-gray-400 hover:text-gray-600">
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="flex-1 overflow-y-auto p-6 space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Relationship Type</label>
                <select value={formRelTypeId} onChange={(e) => setFormRelTypeId(e.target.value)} className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500">
                  <option value="">Select relationship type...</option>
                  {relationshipTypes.map(rt => (
                    <option key={rt.id} value={rt.id}>{rt.description} ({rt.type_code})</option>
                  ))}
                </select>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Effective Date</label>
                  <input type="date" value={formEffectiveDate} onChange={(e) => setFormEffectiveDate(e.target.value)} className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">End Date</label>
                  <input type="date" value={formEndDate} onChange={(e) => setFormEndDate(e.target.value)} className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500" />
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Remarks</label>
                <textarea rows={2} value={formRemarks} onChange={(e) => setFormRemarks(e.target.value)} className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none" />
              </div>
              <div className="flex items-center space-x-2">
                <input type="checkbox" id="editIsActive" checked={formIsActive} onChange={(e) => setFormIsActive(e.target.checked)} className="h-4 w-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500" />
                <label htmlFor="editIsActive" className="text-sm text-gray-700">Active</label>
              </div>
              {saveError && <p className="text-red-600 text-sm">{saveError}</p>}
            </div>
            <div className="p-6 border-t border-gray-200 flex justify-end space-x-3">
              <button onClick={() => setShowEditModal(false)} className="px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50">Cancel</button>
              <button onClick={handleEdit} disabled={saving} className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-50">{saving ? 'Saving...' : 'Save Changes'}</button>
            </div>
          </div>
        </div>
      )}

      {showDeleteConfirm && selectedProject && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-lg shadow-xl max-w-md w-full">
            <div className="p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Remove Project Relation</h3>
              <p className="text-gray-600">
                Are you sure you want to remove the relation with <span className="font-medium">{selectedProject.name}</span>? This will not delete the project itself.
              </p>
            </div>
            <div className="px-6 py-4 bg-gray-50 rounded-b-lg flex justify-end space-x-3">
              <button onClick={() => setShowDeleteConfirm(false)} className="px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-100">Cancel</button>
              <button onClick={handleDelete} disabled={saving} className="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 disabled:opacity-50">{saving ? 'Removing...' : 'Remove'}</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ClientDetailPageRelatedProjects;
