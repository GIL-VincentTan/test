import React, { useState, useEffect } from 'react';
import { Plus, Search, Eye, CreditCard as Edit, Bell, Loader2 } from 'lucide-react';
import { masterfileService, type MasterFile, type LookupValue } from '../services/masterfileService';
import Pagination from './shared/Pagination';

interface ClientsPageProps {
  onSectionChange: (section: string, clientId?: string) => void;
}

const ClientsPage: React.FC<ClientsPageProps> = ({ onSectionChange }) => {
  const [clients, setClients] = useState<MasterFile[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [typeFilter, setTypeFilter] = useState('');
  const [statusFilter, setStatusFilter] = useState('');
  const [masterFileTypes, setMasterFileTypes] = useState<LookupValue[]>([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [rowsPerPage, setRowsPerPage] = useState(25);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      setLoading(true);
      const [allMasterfiles, mfTypes] = await Promise.all([
        masterfileService.getAllMasterFiles(),
        masterfileService.getLookupValues('LvMasterFileType'),
      ]);
      const clientMasterfiles = allMasterfiles.filter(
        (mf: MasterFile) => mf.master_file_type === 'L'
      );
      setClients(clientMasterfiles);
      setMasterFileTypes(mfTypes);
    } catch (error) {
      console.error('Error loading clients:', error);
    } finally {
      setLoading(false);
    }
  };

  const activeClients = clients.filter(c => c.status === 'A');
  const inactiveClients = clients.filter(c => c.status === 'I');

  const stats = [
    { title: 'Total Clients', value: clients.length.toString(), color: 'bg-green-100 text-green-800' },
    { title: 'Active', value: activeClients.length.toString(), color: 'bg-blue-100 text-blue-800' },
    { title: 'Inactive', value: inactiveClients.length.toString(), color: 'bg-gray-100 text-gray-800' },
  ];

  const filteredClients = clients.filter(client => {
    const matchesSearch = (client.name || '').toLowerCase().includes(searchTerm.toLowerCase()) ||
                         (client.full_legal_name || '').toLowerCase().includes(searchTerm.toLowerCase()) ||
                         (client.code || '').toLowerCase().includes(searchTerm.toLowerCase());
    const matchesType = !typeFilter || client.master_file_type === typeFilter;
    const matchesStatus = !statusFilter ||
                         (statusFilter === 'Active' && client.status === 'A') ||
                         (statusFilter === 'Inactive' && client.status === 'I');
    return matchesSearch && matchesType && matchesStatus;
  });

  const paginatedClients = filteredClients.slice(
    (currentPage - 1) * rowsPerPage,
    currentPage * rowsPerPage
  );

  const handleReset = () => {
    setSearchTerm('');
    setTypeFilter('');
    setStatusFilter('');
    setCurrentPage(1);
  };

  const handlePageChange = (page: number) => {
    setCurrentPage(page);
  };

  const handleRowsPerPageChange = (rows: number) => {
    setRowsPerPage(rows);
    setCurrentPage(1);
  };

  useEffect(() => {
    setCurrentPage(1);
  }, [searchTerm, typeFilter, statusFilter]);

  const getMasterFileTypeName = (mf: MasterFile) => {
    if (mf.master_file_type_lookup?.name) return mf.master_file_type_lookup.name;
    const lookup = masterFileTypes.find(t => t.code === mf.master_file_type);
    return lookup?.name || mf.master_file_type || 'N/A';
  };

  return (
    <div className="bg-gray-50 min-h-full">
      <div className="bg-slate-700 text-white px-8 py-4 h-16 flex items-center">
        <div className="flex items-center justify-between w-full">
          <h1 className="text-xl font-semibold">Clients</h1>
          <div className="flex items-center space-x-4">
            <button className="flex items-center space-x-2 px-4 py-2 text-gray-300 hover:text-white hover:bg-slate-600 rounded-lg transition-colors">
              <Plus className="w-4 h-4" />
              <span>New Client</span>
            </button>
            <button className="p-2 text-gray-300 hover:text-white hover:bg-slate-600 rounded-lg transition-colors">
              <Bell className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>

      <div className="p-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          {stats.map((stat, index) => (
            <div key={index} className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
              <div className="text-3xl font-bold text-gray-900 mb-2">{stat.value}</div>
              <div className={`inline-block px-3 py-1 rounded-full text-sm font-medium ${stat.color}`}>
                {stat.title}
              </div>
            </div>
          ))}
        </div>

        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 mb-6">
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between space-y-4 lg:space-y-0">
            <div className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-4 flex-1">
              <div className="relative flex-1 max-w-md">
                <Search className="w-5 h-5 text-gray-400 absolute left-3 top-1/2 transform -translate-y-1/2" />
                <input
                  type="text"
                  placeholder="Filter by client name or code"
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
                <option value="">All Types</option>
                {masterFileTypes.map(t => (
                  <option key={t.id} value={t.code}>{t.name}</option>
                ))}
              </select>

              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                <option value="">All Statuses</option>
                <option>Active</option>
                <option>Inactive</option>
              </select>
            </div>

            <div className="flex space-x-2">
              <button
                onClick={handleReset}
                className="px-4 py-2 text-gray-600 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
              >
                Reset
              </button>
              <button className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">
                Export
              </button>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50 border-b border-gray-200">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Client Name</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Master File Type</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Jurisdiction</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Since</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {loading ? (
                  <tr>
                    <td colSpan={6} className="px-6 py-8 text-center text-gray-500">
                      <div className="flex items-center justify-center">
                        <Loader2 className="w-5 h-5 animate-spin mr-2" />
                        Loading clients...
                      </div>
                    </td>
                  </tr>
                ) : paginatedClients.length === 0 ? (
                  <tr>
                    <td colSpan={6} className="px-6 py-8 text-center text-gray-500">
                      No clients found
                    </td>
                  </tr>
                ) : (
                  paginatedClients.map((client) => (
                    <tr
                      key={client.id}
                      className="hover:bg-gray-50 transition-colors cursor-pointer"
                      onClick={() => onSectionChange('client-detail', client.id)}
                    >
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="text-sm font-medium text-blue-600 hover:text-blue-800">
                          {client.name || client.full_legal_name}
                        </div>
                        <div className="text-xs text-gray-500">{client.code}</div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <span className="inline-flex px-2 py-1 text-xs font-medium bg-blue-100 text-blue-800 rounded-full">
                          {getMasterFileTypeName(client)}
                        </span>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                        {(client.jurisdiction_lookup as { name: string } | null)?.name || 'N/A'}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <span className={`inline-flex px-2 py-1 text-xs font-medium rounded-full ${
                          client.status === 'A' ? 'bg-green-100 text-green-800' : 'bg-gray-100 text-gray-800'
                        }`}>
                          {client.status === 'A' ? 'Active' : 'Inactive'}
                        </span>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                        {client.client_since
                          ? new Date(client.client_since).toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' })
                          : 'N/A'}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                        <div className="flex space-x-2">
                          <button className="text-blue-600 hover:text-blue-800 transition-colors">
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

          <Pagination
            currentPage={currentPage}
            totalItems={filteredClients.length}
            rowsPerPage={rowsPerPage}
            onPageChange={handlePageChange}
            onRowsPerPageChange={handleRowsPerPageChange}
          />
        </div>
      </div>
    </div>
  );
};

export default ClientsPage;
