import React, { useState, useEffect } from 'react';
import {
  Plus,
  Search,
  Filter,
  Eye,
  Edit,
  MoreHorizontal,
  ChevronLeft,
  ChevronRight,
  Bell
} from 'lucide-react';
import { masterfileService } from '../services/masterfileService';

interface EntitiesPageProps {
  onSectionChange: (section: string, entityId?: number | string) => void;
}

interface Entity {
  id: string;
  code: string;
  full_legal_name: string;
  master_file_type: string;
  incorporation_date: string | null;
  status: string;
}

const EntitiesPage: React.FC<EntitiesPageProps> = ({ onSectionChange }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [typeFilter, setTypeFilter] = useState('All Types');
  const [statusFilter, setStatusFilter] = useState('All Statuses');
  const [entities, setEntities] = useState<Entity[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchEntities();
  }, []);

  const fetchEntities = async () => {
    try {
      setLoading(true);
      const data = await masterfileService.getEntities();
      setEntities(data || []);
    } catch (err) {
      console.error('Error fetching entities:', err);
    } finally {
      setLoading(false);
    }
  };

  const getEntityType = (type: string) => {
    switch (type) {
      case 'C': return 'Company';
      case 'L': return 'Legal Entity';
      case 'Trust': return 'Trust';
      default: return type;
    }
  };

  const getStatusLabel = (status: string) => {
    switch (status) {
      case 'A': return 'Active';
      case 'I': return 'Inactive';
      default: return status;
    }
  };

  const stats = [
    {
      title: 'Total Entities',
      value: entities.length.toString(),
      color: 'bg-green-100 text-green-800'
    },
    {
      title: 'Active',
      value: entities.filter(e => e.status === 'A').length.toString(),
      color: 'bg-blue-100 text-blue-800'
    },
    {
      title: 'Companies',
      value: entities.filter(e => e.master_file_type === 'C').length.toString(),
      color: 'bg-yellow-100 text-yellow-800'
    },
    {
      title: 'Trusts',
      value: entities.filter(e => e.master_file_type === 'Trust').length.toString(),
      color: 'bg-purple-100 text-purple-800'
    }
  ];

  const filteredEntities = entities.filter(entity => {
    const matchesSearch = entity.full_legal_name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          entity.code.toLowerCase().includes(searchTerm.toLowerCase());
    const entityType = getEntityType(entity.master_file_type);
    const entityStatus = getStatusLabel(entity.status);
    const matchesType = typeFilter === 'All Types' || entityType === typeFilter;
    const matchesStatus = statusFilter === 'All Statuses' || entityStatus === statusFilter;
    return matchesSearch && matchesType && matchesStatus;
  });

  return (
    <div className="bg-gray-50 min-h-full">
      {/* Dark Top Bar */}
      <div className="bg-slate-700 text-white px-8 py-4 h-16 flex items-center">
        <div className="flex items-center justify-between w-full">
          <h1 className="text-xl font-semibold">Entities Management</h1>
          <div className="flex items-center space-x-4">
            <button className="flex items-center space-x-2 px-4 py-2 text-gray-300 hover:text-white hover:bg-slate-600 rounded-lg transition-colors">
              <Plus className="w-4 h-4" />
              <span>New Entity</span>
            </button>
            <button className="p-2 text-gray-300 hover:text-white hover:bg-slate-600 rounded-lg transition-colors">
              <Bell className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="p-8">
      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {stats.map((stat, index) => (
          <div key={index} className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
            <div className="text-3xl font-bold text-gray-900 mb-2">{stat.value}</div>
            <div className={`inline-block px-3 py-1 rounded-full text-sm font-medium ${stat.color}`}>
              {stat.title}
            </div>
          </div>
        ))}
      </div>

      {/* Filters and Search */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 mb-6">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between space-y-4 lg:space-y-0">
          <div className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-4 flex-1">
            {/* Search */}
            <div className="relative flex-1 max-w-md">
              <Search className="w-5 h-5 text-gray-400 absolute left-3 top-1/2 transform -translate-y-1/2" />
              <input
                type="text"
                placeholder="Filter by name"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent w-full"
              />
            </div>

            {/* Type Filter */}
            <select
              value={typeFilter}
              onChange={(e) => setTypeFilter(e.target.value)}
              className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              <option>All Types</option>
              <option>Private Limited Company</option>
              <option>Trust</option>
              <option>Limited Partnership</option>
            </select>

            {/* Status Filter */}
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              <option>All Statuses</option>
              <option>Active</option>
              <option>Pending</option>
              <option>Archived</option>
            </select>
          </div>

          <div className="flex space-x-2">
            <button className="px-4 py-2 text-gray-600 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors">
              Reset
            </button>
            <button className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">
              Export
            </button>
          </div>
        </div>
      </div>

      {/* Entities Table */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50 border-b border-gray-200">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Entity Name
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Type
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Inc. Date
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Status
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Officers
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Next Filing
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {loading ? (
                <tr>
                  <td colSpan={7} className="px-6 py-8 text-center text-gray-500">
                    Loading entities...
                  </td>
                </tr>
              ) : filteredEntities.length === 0 ? (
                <tr>
                  <td colSpan={7} className="px-6 py-8 text-center text-gray-500">
                    No entities found
                  </td>
                </tr>
              ) : (
                filteredEntities.map((entity) => (
                  <tr key={entity.id} className="hover:bg-gray-50 transition-colors">
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div>
                        <div
                          className="text-sm font-medium text-blue-600 hover:text-blue-800 cursor-pointer"
                          onClick={() => onSectionChange('entity-detail', entity.id)}
                        >
                          {entity.full_legal_name}
                        </div>
                        <div className="text-sm text-gray-500">{entity.code}</div>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className="inline-flex px-2 py-1 text-xs font-medium bg-blue-100 text-blue-800 rounded-full">
                        {getEntityType(entity.master_file_type)}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                      {entity.incorporation_date ? new Date(entity.incorporation_date).toLocaleDateString() : '-'}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className={`inline-flex px-2 py-1 text-xs font-medium rounded-full ${
                        entity.status === 'A' ? 'bg-green-100 text-green-800' : 'bg-gray-100 text-gray-800'
                      }`}>
                        {getStatusLabel(entity.status)}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                      -
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                      -
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                      <div className="flex space-x-2">
                        <button
                          className="text-blue-600 hover:text-blue-800 transition-colors"
                          onClick={() => onSectionChange('entity-detail', entity.id)}
                        >
                          <Eye className="w-4 h-4" />
                        </button>
                        <button className="text-gray-600 hover:text-gray-800 transition-colors">
                          <Edit className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        <div className="bg-white px-6 py-3 border-t border-gray-200 flex items-center justify-between">
          <div className="text-sm text-gray-500">
            Showing 1 to 3 of 1,247 entities
          </div>
          <div className="flex items-center space-x-2">
            <button className="px-3 py-1 text-sm text-gray-600 hover:text-gray-800 transition-colors flex items-center">
              <ChevronLeft className="w-4 h-4 mr-1" />
              Previous
            </button>
            <button className="px-3 py-1 text-sm text-gray-600 hover:text-gray-800 transition-colors flex items-center">
              Next
              <ChevronRight className="w-4 h-4 ml-1" />
            </button>
          </div>
        </div>
      </div>
      </div>
    </div>
  );
};

export default EntitiesPage;