import React, { useState, useEffect } from 'react';
import { Search, CreditCard as Edit } from 'lucide-react';
import {
  getLookupTables,
  getLookupValueCounts,
  LookupTable
} from '../../services/configurationService';
import Pagination from '../shared/Pagination';

interface LookupTablesTabProps {
  onNavigateToEdit?: (table: LookupTable) => void;
}

const LookupTablesTab: React.FC<LookupTablesTabProps> = ({ onNavigateToEdit }) => {
  const [lookupTables, setLookupTables] = useState<LookupTable[]>([]);
  const [valueCounts, setValueCounts] = useState<Record<string, number>>({});
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const [rowsPerPage, setRowsPerPage] = useState(25);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      setLoading(true);
      const [tablesData, counts] = await Promise.all([
        getLookupTables(),
        getLookupValueCounts()
      ]);
      setLookupTables(tablesData);
      setValueCounts(counts);
    } catch (error) {
      console.error('Error loading data:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleSelectTable = (table: LookupTable) => {
    if (onNavigateToEdit) {
      onNavigateToEdit(table);
    }
  };

  const getRecordCount = (tableId: string) => {
    return valueCounts[tableId] || 0;
  };

  const filteredTables = lookupTables.filter(table =>
    table.table_name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    (table.description && table.description.toLowerCase().includes(searchTerm.toLowerCase()))
  );

  useEffect(() => {
    setCurrentPage(1);
  }, [searchTerm]);

  const paginatedTables = filteredTables.slice(
    (currentPage - 1) * rowsPerPage,
    currentPage * rowsPerPage
  );

  if (loading) {
    return <div className="p-8">Loading...</div>;
  }

  return (
    <div className="p-8">
      <div className="mb-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Lookup Tables Management</h3>

        <div className="flex items-center space-x-4 mb-4">
          <div className="flex-1 relative">
            <Search className="w-5 h-5 text-gray-400 absolute left-3 top-1/2 transform -translate-y-1/2" />
            <input
              type="text"
              placeholder="Search Lookup..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 w-full"
            />
          </div>


        </div>
      </div>

      <div className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Table Name</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Description</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">User Tab</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Where Used</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Customized</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Records</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {paginatedTables.map((table) => (
                <tr key={table.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4 text-sm font-medium text-gray-900">{table.table_name}</td>
                  <td className="px-6 py-4 text-sm text-gray-900">{table.description || '-'}</td>
                  <td className="px-6 py-4 text-sm text-gray-900">{table.user_editable ? 'Yes' : 'No'}</td>
                  <td className="px-6 py-4 text-sm text-gray-900">{table.where_used || '-'}</td>
                  <td className="px-6 py-4 text-sm text-gray-900">{table.customized ? 'Yes' : 'No'}</td>
                  <td className="px-6 py-4 text-sm text-gray-900">{getRecordCount(table.id)}</td>
                  <td className="px-6 py-4">
                    <div className="flex space-x-2">
                      <button
                        onClick={() => handleSelectTable(table)}
                        className="text-blue-600 hover:text-blue-800"
                        title="Edit"
                      >
                        <Edit className="w-4 h-4" />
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
          totalItems={filteredTables.length}
          rowsPerPage={rowsPerPage}
          onPageChange={setCurrentPage}
          onRowsPerPageChange={(rows) => { setRowsPerPage(rows); setCurrentPage(1); }}
        />
      </div>
    </div>
  );
};

export default LookupTablesTab;
