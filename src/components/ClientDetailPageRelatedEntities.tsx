import React, { useState, useEffect } from 'react';
import { Search, Eye, Building2, CheckCircle, Hourglass, XCircle, Filter, Download, Loader2 } from 'lucide-react';
import { masterfileService } from '../services/masterfileService';

interface RelatedEntity {
  id: string;
  code: string;
  name: string;
  type: string;
  status: string;
  statusLabel: string;
  jurisdiction: string;
  relationshipType: string;
  isActive: boolean;
  effectiveDate: string;
}

interface ClientDetailPageRelatedEntitiesProps {
  clientId: string;
  onSectionChange: (section: string, entityId?: string) => void;
}

const ClientDetailPageRelatedEntities: React.FC<ClientDetailPageRelatedEntitiesProps> = ({ clientId, onSectionChange }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [typeFilter, setTypeFilter] = useState('All Types');
  const [statusFilter, setStatusFilter] = useState('All Statuses');
  const [entities, setEntities] = useState<RelatedEntity[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    loadRelatedEntities();
  }, [clientId]);

  const getStatusLabel = (statusCode: string | null, statusLookup: { name: string } | null) => {
    if (statusLookup?.name) return statusLookup.name;
    switch (statusCode) {
      case 'A': return 'Active';
      case 'I': return 'Inactive';
      case 'CL': return 'Closing';
      case 'CD': return 'Closed';
      default: return statusCode || 'Unknown';
    }
  };

  const getEntityTypeLabel = (masterFileType: string | null, category: string | null) => {
    if (category) return category;
    switch (masterFileType) {
      case 'C': return 'Company';
      case 'L': return 'Limited';
      case 'I': return 'Individual';
      default: return masterFileType || 'Unknown';
    }
  };

  const loadRelatedEntities = async () => {
    try {
      setLoading(true);
      setError(null);
      const allRelations = await masterfileService.getAllRelationsForMasterfile(clientId);

      const entityRelations: RelatedEntity[] = [];
      const seen = new Set<string>();

      for (const rel of allRelations) {
        const isFrom = rel.from_entity_id === clientId;
        const targetMf = isFrom ? rel.to_masterfile : rel.from_masterfile;

        if (!targetMf) continue;
        if (targetMf.master_file_type === 'R') continue;
        if (targetMf.id === clientId) continue;
        if (seen.has(targetMf.id)) continue;
        seen.add(targetMf.id);

        const statusLookup = targetMf.status_lookup as { name: string } | null;
        const jurisdictionLookup = targetMf.jurisdiction_lookup as { name: string } | null;

        entityRelations.push({
          id: targetMf.id,
          code: targetMf.code,
          name: targetMf.full_legal_name,
          type: getEntityTypeLabel(targetMf.master_file_type, targetMf.category),
          status: targetMf.status || '',
          statusLabel: getStatusLabel(targetMf.status, statusLookup),
          jurisdiction: jurisdictionLookup?.name || 'N/A',
          relationshipType: rel.relationship_type?.description || 'N/A',
          isActive: rel.is_active,
          effectiveDate: rel.effective_date
        });
      }

      setEntities(entityRelations);
    } catch (err) {
      console.error('Error loading related entities:', err);
      setError('Failed to load related entities');
    } finally {
      setLoading(false);
    }
  };

  const entityTypes = [...new Set(entities.map(e => e.type).filter(Boolean))];

  const filteredEntities = entities.filter(entity => {
    const matchesSearch = entity.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         entity.code.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesType = typeFilter === 'All Types' || entity.type === typeFilter;
    const matchesStatus = statusFilter === 'All Statuses' || entity.statusLabel === statusFilter;
    return matchesSearch && matchesType && matchesStatus;
  });

  const activeEntities = entities.filter(e => e.status === 'A');
  const closingEntities = entities.filter(e => e.status === 'CL');
  const closedEntities = entities.filter(e => e.status === 'CD' || e.status === 'I');

  const getStatusColor = (statusLabel: string) => {
    switch (statusLabel.toLowerCase()) {
      case 'active': return 'bg-green-100 text-green-800';
      case 'closing': return 'bg-amber-100 text-amber-800';
      case 'closed':
      case 'inactive': return 'bg-gray-100 text-gray-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const handleEntityClick = (entityId: string) => {
    onSectionChange('entity-detail', entityId);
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
        <span className="text-gray-600">Loading related entities...</span>
      </div>
    );
  }

  if (error) {
    return (
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-8 text-center">
        <p className="text-red-600">{error}</p>
        <button
          onClick={loadRelatedEntities}
          className="mt-4 px-4 py-2 text-blue-600 hover:text-blue-800 transition-colors"
        >
          Retry
        </button>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="bg-white rounded-lg shadow-sm border-l-4 border-blue-600 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600 mb-1">Total Entities</p>
              <p className="text-3xl font-bold text-gray-900">{entities.length}</p>
            </div>
            <div className="p-3 bg-blue-100 rounded-lg">
              <Building2 className="w-8 h-8 text-blue-700" />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-sm border-l-4 border-green-600 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600 mb-1">Active Entities</p>
              <p className="text-3xl font-bold text-gray-900">{activeEntities.length}</p>
            </div>
            <div className="p-3 bg-green-100 rounded-lg">
              <CheckCircle className="w-8 h-8 text-green-700" />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-sm border-l-4 border-amber-500 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600 mb-1">Closing Entities</p>
              <p className="text-3xl font-bold text-gray-900">{closingEntities.length}</p>
            </div>
            <div className="p-3 bg-amber-100 rounded-lg">
              <Hourglass className="w-8 h-8 text-amber-700" />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-sm border-l-4 border-gray-400 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600 mb-1">Closed / Inactive</p>
              <p className="text-3xl font-bold text-gray-900">{closedEntities.length}</p>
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
                placeholder="Search by entity name or code"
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
              {entityTypes.map(type => (
                <option key={type}>{type}</option>
              ))}
            </select>

            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              <option>All Statuses</option>
              <option>Active</option>
              <option>Closing</option>
              <option>Closed</option>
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
            <button className="flex items-center space-x-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">
              <Download className="w-4 h-4" />
              <span>Export</span>
            </button>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50 border-b border-gray-200">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Entity Name
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Code
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Type
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Jurisdiction
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Relationship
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
              {filteredEntities.map((entity) => (
                <tr key={entity.id} className="hover:bg-gray-50 transition-colors">
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div
                      className="text-sm font-medium text-blue-600 hover:text-blue-800 cursor-pointer"
                      onClick={() => handleEntityClick(entity.id)}
                    >
                      {entity.name}
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                    {entity.code}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className="inline-flex px-2 py-1 text-xs font-medium bg-blue-100 text-blue-800 rounded-full">
                      {entity.type}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                    {entity.jurisdiction}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className="inline-flex px-2 py-1 text-xs font-medium bg-teal-100 text-teal-800 rounded-full">
                      {entity.relationshipType}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className={`inline-flex px-2 py-1 text-xs font-medium rounded-full ${getStatusColor(entity.statusLabel)}`}>
                      {entity.statusLabel}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                    <button
                      onClick={() => handleEntityClick(entity.id)}
                      className="text-blue-600 hover:text-blue-800 transition-colors"
                    >
                      <Eye className="w-4 h-4" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {filteredEntities.length === 0 && (
          <div className="text-center py-12">
            <Building2 className="w-12 h-12 text-gray-400 mx-auto mb-4" />
            <p className="text-gray-600">
              {entities.length === 0
                ? 'No related entities found for this client'
                : 'No entities found matching your filters'}
            </p>
          </div>
        )}

        {entities.length > 0 && (
          <div className="mt-6 flex items-center justify-between border-t pt-4">
            <div className="text-sm text-gray-500">
              Showing {filteredEntities.length} of {entities.length} entities
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default ClientDetailPageRelatedEntities;
