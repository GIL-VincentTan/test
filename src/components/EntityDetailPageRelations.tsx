import React, { useState, useEffect } from 'react';
import { Plus, Search, CreditCard as Edit2, Trash2 } from 'lucide-react';
import { masterfileService, Relation, RelationshipType, MasterFile } from '../services/masterfileService';
import ConfirmationModal from './shared/ConfirmationModal';
import SlideInPanel from './shared/SlideInPanel';
import { useToast } from './shared/ToastContext';

interface EntityDetailPageRelationsProps {
  entityId: string;
}

const EntityDetailPageRelations: React.FC<EntityDetailPageRelationsProps> = ({ entityId }) => {
  const toast = useToast();

  // Tab structure: O (Statutory Officers), E (Entity Relations)
  const [activeTab, setActiveTab] = useState('O');
  const [globalFilter, setGlobalFilter] = useState('Active');
  const [searchTerm, setSearchTerm] = useState('');

  // Data state
  const [relations, setRelations] = useState<Relation[]>([]);
  const [relationshipTypes, setRelationshipTypes] = useState<RelationshipType[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Selection state
  const [selectedRelations, setSelectedRelations] = useState<Set<string>>(new Set());

  // Panel state
  const [showSlidePanel, setShowSlidePanel] = useState(false);
  const [panelMode, setPanelMode] = useState<'appoint' | 'resign' | 'edit'>('appoint');
  const [slideStep, setSlideStep] = useState(1);
  const [editingRelation, setEditingRelation] = useState<Relation | null>(null);

  // Form state
  const [searchResults, setSearchResults] = useState<MasterFile[]>([]);
  const [selectedMasterfile, setSelectedMasterfile] = useState<MasterFile | null>(null);
  const [formData, setFormData] = useState({
    relationship_type_id: '',
    effective_date: new Date().toISOString().split('T')[0],
    end_date: '',
    remarks: '',
    is_active: true
  });

  // Delete confirmation
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [deletingRelation, setDeletingRelation] = useState<Relation | null>(null);

  // Fetch relations when tab or entityId changes
  useEffect(() => {
    fetchRelations();
    fetchRelationshipTypes();
  }, [activeTab, entityId]);

  const isValidUUID = (str: string): boolean => {
    const uuidRegex = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
    return uuidRegex.test(str);
  };

  const fetchRelations = async () => {
    setLoading(true);
    setError(null);

    const entityIdStr = String(entityId);
    if (!isValidUUID(entityIdStr)) {
      setRelations([]);
      setLoading(false);
      return;
    }

    try {
      const data = await masterfileService.getRelations(activeTab, entityId);
      setRelations(data || []);
    } catch (err: any) {
      console.error('Error fetching relations:', err);
      setError('Failed to load relations');
    } finally {
      setLoading(false);
    }
  };

  const fetchRelationshipTypes = async () => {
    try {
      const data = await masterfileService.getRelationshipTypesByClass(activeTab);
      setRelationshipTypes(data || []);
    } catch (err) {
      console.error('Error fetching relationship types:', err);
    }
  };

  const searchMasterfiles = async (term: string) => {
    if (!term || term.length < 2) {
      setSearchResults([]);
      return;
    }
    try {
      const results = await masterfileService.searchMasterFiles(term, 20);
      setSearchResults(results || []);
    } catch (err) {
      console.error('Error searching masterfiles:', err);
    }
  };

  const loadInitialMasterfiles = async () => {
    try {
      const results = await masterfileService.searchMasterFiles('', 10);
      setSearchResults(results || []);
    } catch (err) {
      console.error('Error loading initial masterfiles:', err);
    }
  };

  const handleOpenPanel = async (mode: 'appoint' | 'resign' | 'edit', relation?: Relation) => {
    setPanelMode(mode);
    setEditingRelation(relation || null);

    if (mode === 'edit' && relation) {
      setFormData({
        relationship_type_id: relation.relationship_type_id,
        effective_date: relation.effective_date,
        end_date: relation.end_date || '',
        remarks: relation.remarks || '',
        is_active: relation.is_active
      });
      setSelectedMasterfile(relation.to_masterfile || null);
    } else if (mode === 'resign') {
      setFormData({
        relationship_type_id: '',
        effective_date: new Date().toISOString().split('T')[0],
        end_date: new Date().toISOString().split('T')[0],
        remarks: '',
        is_active: false
      });
    } else {
      setFormData({
        relationship_type_id: '',
        effective_date: new Date().toISOString().split('T')[0],
        end_date: '',
        remarks: '',
        is_active: true
      });
      setSelectedMasterfile(null);
      await loadInitialMasterfiles();
    }

    setSlideStep(1);
    setShowSlidePanel(true);
  };

  const handleClosePanel = () => {
    setShowSlidePanel(false);
    setEditingRelation(null);
    setSelectedMasterfile(null);
    setSearchResults([]);
    setSlideStep(1);
  };

  const handleSave = async () => {
    try {
      setLoading(true);

      const entityIdStr = String(entityId);
      if (!isValidUUID(entityIdStr)) {
        toast.warning('Warning', 'This is a mock entity. Relations can only be created for entities from the database with valid IDs.');
        setLoading(false);
        return;
      }

      if (panelMode === 'appoint') {
        if (!selectedMasterfile) {
          toast.warning('Warning', 'Please select a masterfile');
          setLoading(false);
          return;
        }

        await masterfileService.addRelation({
          rel_class: activeTab,
          from_entity_id: entityIdStr,
          to_entity_id: selectedMasterfile.id,
          relationship_type_id: formData.relationship_type_id,
          effective_date: formData.effective_date,
          remarks: formData.remarks,
          is_active: formData.is_active
        });
      } else if (panelMode === 'edit' && editingRelation) {
        await masterfileService.updateRelation(editingRelation.id, {
          relationship_type_id: formData.relationship_type_id,
          effective_date: formData.effective_date,
          end_date: formData.end_date || null,
          remarks: formData.remarks,
          is_active: formData.is_active
        });
      } else if (panelMode === 'resign') {
        const relationIds = Array.from(selectedRelations);
        if (relationIds.length === 0) {
          toast.warning('Warning', 'Please select relations to resign');
          return;
        }

        for (const id of relationIds) {
          await masterfileService.updateRelation(id, {
            end_date: formData.end_date,
            is_active: false,
            remarks: formData.remarks
          });
        }
        setSelectedRelations(new Set());
      }

      await fetchRelations();
      handleClosePanel();
    } catch (err: any) {
      console.error('Error saving relation:', err);
      toast.error('Error', 'Failed to save relation: ' + err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = (relation: Relation) => {
    setDeletingRelation(relation);
    setShowDeleteModal(true);
  };

  const confirmDelete = async () => {
    if (!deletingRelation) return;

    try {
      setLoading(true);
      await masterfileService.deleteRelation(deletingRelation.id);
      await fetchRelations();
      setShowDeleteModal(false);
      setDeletingRelation(null);
    } catch (err: any) {
      console.error('Error deleting relation:', err);
      toast.error('Error', 'Failed to delete relation: ' + err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleSelectRelation = (relationId: string) => {
    const newSelection = new Set(selectedRelations);
    if (newSelection.has(relationId)) {
      newSelection.delete(relationId);
    } else {
      newSelection.add(relationId);
    }
    setSelectedRelations(newSelection);
  };

  const handleSelectAll = () => {
    if (selectedRelations.size === filteredRelations.length) {
      setSelectedRelations(new Set());
    } else {
      setSelectedRelations(new Set(filteredRelations.map(r => r.id)));
    }
  };

  const filteredRelations = relations.filter(relation => {
    const toName = relation.to_masterfile?.full_legal_name || relation.to_masterfile?.name || '';
    const relationshipType = relation.relationship_type?.description || '';

    const matchesSearch =
      toName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      relationshipType.toLowerCase().includes(searchTerm.toLowerCase());

    const isActive = relation.is_active && !relation.end_date;
    const matchesFilter =
      globalFilter === 'All' ||
      (globalFilter === 'Active' && isActive) ||
      (globalFilter === 'Past' && !isActive);

    return matchesSearch && matchesFilter;
  });

  const getTabLabel = (tabCode: string) => {
    switch (tabCode) {
      case 'O': return 'Statutory Officers';
      case 'E': return 'Entity Relations';
      default: return tabCode;
    }
  };

  const getStatusBadge = (relation: Relation) => {
    const isActive = relation.is_active && !relation.end_date;
    return (
      <span className={`px-2 py-1 inline-flex text-xs leading-5 font-semibold rounded-full ${
        isActive ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'
      }`}>
        {isActive ? 'Active' : 'Past'}
      </span>
    );
  };

  const formatDate = (dateString: string | null | undefined) => {
    if (!dateString) return '-';
    const date = new Date(dateString);
    return date.toLocaleDateString('en-GB', { day: '2-digit', month: '2-digit', year: 'numeric' });
  };

  return (
    <div className="space-y-6">
      {/* Tab Navigation */}
      <div className="border-b border-gray-200">
        <nav className="flex space-x-8">
          {['O', 'E'].map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`py-2 px-1 border-b-2 font-medium text-sm ${
                activeTab === tab
                  ? 'border-blue-500 text-blue-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
              }`}
            >
              {getTabLabel(tab)}
            </button>
          ))}
        </nav>
      </div>

      {/* Filters and Actions */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between space-y-4 sm:space-y-0">
        <div className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Show:</label>
            <select
              value={globalFilter}
              onChange={(e) => setGlobalFilter(e.target.value)}
              className="block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"
            >
              <option value="Active">Active</option>
              <option value="Past">Past</option>
              <option value="All">All</option>
            </select>
          </div>

          <div className="flex-1 min-w-[200px]">
            <label className="block text-sm font-medium text-gray-700 mb-1">Search:</label>
            <div className="relative">
              <input
                type="text"
                placeholder="Search relations..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="block w-full pl-10 pr-3 py-2 border border-gray-300 rounded-md leading-5 bg-white placeholder-gray-500 focus:outline-none focus:ring-blue-500 focus:border-blue-500"
              />
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <Search className="h-5 w-5 text-gray-400" />
              </div>
            </div>
          </div>
        </div>

        <div className="flex space-x-2">
          <button
            onClick={() => handleOpenPanel('resign')}
            className="inline-flex items-center px-4 py-2 border border-gray-300 rounded-md shadow-sm text-sm font-medium text-gray-700 bg-white hover:bg-gray-50"
          >
            Resign
          </button>
          <button
            onClick={() => handleOpenPanel('appoint')}
            className="inline-flex items-center px-4 py-2 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-blue-600 hover:bg-blue-700"
          >
            <Plus className="w-4 h-4 mr-2" />
            Appoint
          </button>
        </div>
      </div>

      {/* Error Message */}
      {error && (
        <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded relative">
          {error}
        </div>
      )}

      {/* Relations Table */}
      <div className="bg-white shadow overflow-hidden rounded-lg">
        <table className="min-w-full divide-y divide-gray-200">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-6 py-3 text-left">
                <input
                  type="checkbox"
                  checked={selectedRelations.size === filteredRelations.length && filteredRelations.length > 0}
                  onChange={handleSelectAll}
                  className="rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                />
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Name
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Relationship Type
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Effective Date
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                End Date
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
            {loading ? (
              <tr>
                <td colSpan={7} className="px-6 py-4 text-center text-gray-500">
                  Loading...
                </td>
              </tr>
            ) : filteredRelations.length === 0 ? (
              <tr>
                <td colSpan={7} className="px-6 py-4 text-center text-gray-500">
                  No relations found
                </td>
              </tr>
            ) : (
              filteredRelations.map((relation) => (
                <tr
                  key={relation.id}
                  className="hover:bg-gray-50"
                >
                  <td className="px-6 py-4 whitespace-nowrap">
                    <input
                      type="checkbox"
                      checked={selectedRelations.has(relation.id)}
                      onChange={() => handleSelectRelation(relation.id)}
                      className="rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                    />
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center">
                      <div>
                        <div className="text-sm font-medium text-gray-900">
                          {relation.to_masterfile?.full_legal_name || relation.to_masterfile?.name || 'Unknown'}
                        </div>
                        <div className="text-sm text-gray-500">
                          {relation.to_mf_code || ''}
                        </div>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm text-gray-900">
                      {relation.relationship_type?.description || '-'}
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                    {formatDate(relation.effective_date)}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                    {formatDate(relation.end_date)}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    {getStatusBadge(relation)}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                    <div className="flex space-x-2">
                      <button
                        onClick={() => handleOpenPanel('edit', relation)}
                        className="text-blue-600 hover:text-blue-800"
                      >
                        <Edit2 className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => handleDelete(relation)}
                        className="text-red-600 hover:text-red-800"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {/* Slide Panel */}
      {showSlidePanel && (
        <SlideInPanel
          isOpen={showSlidePanel}
          onClose={handleClosePanel}
          title={
            panelMode === 'appoint' ? 'Appoint New Relation' :
            panelMode === 'resign' ? 'Resign Relation' :
            'Edit Relation'
          }
        >
          <div className="space-y-6">
            {/* Step 1: Select Masterfile (only for appoint mode) */}
            {panelMode === 'appoint' && slideStep === 1 && (
              <div className="space-y-4">
                <h3 className="text-lg font-medium text-gray-900">
                  Search and Select Masterfile
                </h3>

                <div className="relative">
                  <input
                    type="text"
                    placeholder="Search by code or name..."
                    onChange={(e) => {
                      const value = e.target.value;
                      if (value) {
                        searchMasterfiles(value);
                      } else {
                        loadInitialMasterfiles();
                      }
                    }}
                    className="block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500"
                  />
                </div>

                <div className="border border-gray-200 rounded-md overflow-y-auto" style={{ maxHeight: 'calc(100vh - 280px)' }}>
                  {searchResults.length > 0 ? (
                    searchResults.map((mf) => (
                      <button
                        key={mf.id}
                        onClick={() => {
                          setSelectedMasterfile(mf);
                          setSlideStep(2);
                        }}
                        className="w-full text-left px-4 py-3 hover:bg-gray-50 border-b border-gray-200 last:border-b-0"
                      >
                        <div className="font-medium text-gray-900">{mf.full_legal_name}</div>
                        <div className="text-sm text-gray-500">{mf.code}</div>
                      </button>
                    ))
                  ) : (
                    <div className="px-4 py-3 text-sm text-gray-500 text-center">
                      No masterfiles found
                    </div>
                  )}
                </div>

                <div className="flex justify-end pt-4">
                  <button
                    onClick={handleClosePanel}
                    className="px-4 py-2 border border-gray-300 rounded-md shadow-sm text-sm font-medium text-gray-700 bg-white hover:bg-gray-50"
                  >
                    Cancel
                  </button>
                </div>
              </div>
            )}

            {/* Step 2: Fill Details */}
            {(slideStep === 2 || panelMode !== 'appoint') && (
              <div className="space-y-4">
                <h3 className="text-lg font-medium text-gray-900">
                  {panelMode === 'appoint' ? 'Appointment Details' :
                   panelMode === 'resign' ? 'Resignation Details' :
                   'Edit Details'}
                </h3>

                {selectedMasterfile && panelMode === 'appoint' && (
                  <div className="bg-gray-50 p-3 rounded-md">
                    <div className="font-medium text-gray-900">{selectedMasterfile.full_legal_name}</div>
                    <div className="text-sm text-gray-500">{selectedMasterfile.code}</div>
                  </div>
                )}

                {editingRelation && panelMode === 'edit' && (
                  <div className="bg-gray-50 p-3 rounded-md">
                    <div className="font-medium text-gray-900">
                      {editingRelation.to_masterfile?.full_legal_name || 'Unknown'}
                    </div>
                    <div className="text-sm text-gray-500">
                      {editingRelation.to_mf_code}
                    </div>
                  </div>
                )}

                {panelMode === 'resign' && (
                  <div className="bg-gray-50 p-3 rounded-md">
                    <p className="text-sm text-gray-700">
                      {selectedRelations.size} relation(s) selected for resignation
                    </p>
                  </div>
                )}

                {panelMode !== 'resign' && (
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Relationship Type
                    </label>
                    <select
                      value={formData.relationship_type_id}
                      onChange={(e) => setFormData({ ...formData, relationship_type_id: e.target.value })}
                      className="block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500"
                      required
                    >
                      <option value="">Select type...</option>
                      {relationshipTypes.map((type) => (
                        <option key={type.id} value={type.id}>
                          {type.description}
                        </option>
                      ))}
                    </select>
                  </div>
                )}

                {panelMode !== 'resign' && (
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Effective Date
                    </label>
                    <input
                      type="date"
                      value={formData.effective_date}
                      onChange={(e) => setFormData({ ...formData, effective_date: e.target.value })}
                      className="block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500"
                      required
                    />
                  </div>
                )}

                {(panelMode === 'edit' || panelMode === 'resign') && (
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      {panelMode === 'resign' ? 'Resignation Date' : 'End Date'}
                    </label>
                    <input
                      type="date"
                      value={formData.end_date}
                      onChange={(e) => setFormData({ ...formData, end_date: e.target.value })}
                      className="block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500"
                    />
                  </div>
                )}

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Remarks
                  </label>
                  <textarea
                    value={formData.remarks}
                    onChange={(e) => setFormData({ ...formData, remarks: e.target.value })}
                    rows={3}
                    className="block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500"
                  />
                </div>

                <div className="flex justify-end space-x-3 pt-4">
                  <button
                    onClick={handleClosePanel}
                    className="px-4 py-2 border border-gray-300 rounded-md shadow-sm text-sm font-medium text-gray-700 bg-white hover:bg-gray-50"
                  >
                    Cancel
                  </button>
                  <button
                    onClick={handleSave}
                    disabled={(panelMode !== 'resign' && !formData.relationship_type_id) || loading}
                    className="px-4 py-2 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 disabled:bg-gray-400 disabled:cursor-not-allowed"
                  >
                    {loading ? 'Saving...' : panelMode === 'resign' ? 'Resign' : 'Save'}
                  </button>
                </div>
              </div>
            )}
          </div>
        </SlideInPanel>
      )}

      {/* Delete Confirmation Modal */}
      {showDeleteModal && deletingRelation && (
        <ConfirmationModal
          isOpen={showDeleteModal}
          onClose={() => {
            setShowDeleteModal(false);
            setDeletingRelation(null);
          }}
          onConfirm={confirmDelete}
          title="Delete Relation"
          message={`Are you sure you want to delete the relation with ${deletingRelation.to_masterfile?.full_legal_name || 'this masterfile'}? This action cannot be undone.`}
          confirmText="Delete"
          type="danger"
        />
      )}
    </div>
  );
};

export default EntityDetailPageRelations;
