import React, { useState, useEffect } from 'react';
import { Plus, Search, Filter, CreditCard as Edit, Trash2, Eye, Download, Link2, AlertTriangle, CheckCircle, X, MapPin, Building2, User, ChevronRight } from 'lucide-react';
import { addressCardService } from '../services/addressCardService';
import { AddressCard, AddressUsage } from '../lib/supabaseClient';
import ConfirmationModal from './shared/ConfirmationModal';
import Pagination from './shared/Pagination';

const GeneralAddrCardMaintenance: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'address-cards' | 'data-quality'>('address-cards');
  const [addressCards, setAddressCards] = useState<AddressCard[]>([]);
  const [filteredCards, setFilteredCards] = useState<AddressCard[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const [searchTerm, setSearchTerm] = useState('');
  const [countryFilter, setCountryFilter] = useState('All');
  const [usageFilter, setUsageFilter] = useState('All');
  const [currentPage, setCurrentPage] = useState(1);
  const [rowsPerPage, setRowsPerPage] = useState(25);

  const [showCreatePanel, setShowCreatePanel] = useState(false);
  const [showEditPanel, setShowEditPanel] = useState(false);
  const [showUsagePanel, setShowUsagePanel] = useState(false);
  const [showMergePanel, setShowMergePanel] = useState(false);

  const [selectedCard, setSelectedCard] = useState<AddressCard | null>(null);
  const [selectedCards, setSelectedCards] = useState<string[]>([]);
  const [usageDetails, setUsageDetails] = useState<AddressUsage[]>([]);

  const [formData, setFormData] = useState<Partial<AddressCard>>({
    address_line_1: '',
    city: '',
    postal_code: '',
    country: '',
    formatting: 'postcode-city',
    statutory: false,
    restricted: false,
    status: 'Active'
  });

  const [duplicates, setDuplicates] = useState<Array<{ cards: AddressCard[]; confidence: string }>>([]);
  const [countryStats, setCountryStats] = useState<Record<string, number>>({});
  const [orphanedAddresses, setOrphanedAddresses] = useState<AddressCard[]>([]);

  useEffect(() => {
    loadAddressCards();
  }, []);

  useEffect(() => {
    filterAddressCards();
  }, [searchTerm, countryFilter, usageFilter, addressCards]);

  const loadAddressCards = async () => {
    try {
      setLoading(true);
      setError(null);
      const cards = await addressCardService.getAllAddressCards();
      setAddressCards(cards);
      setFilteredCards(cards);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to load address cards');
    } finally {
      setLoading(false);
    }
  };

  const loadDataQuality = async () => {
    try {
      const [dups, stats, orphaned] = await Promise.all([
        addressCardService.detectDuplicates(),
        addressCardService.getCountryStats(),
        addressCardService.getOrphanedAddresses()
      ]);
      setDuplicates(dups);
      setCountryStats(stats);
      setOrphanedAddresses(orphaned);
    } catch (err) {
      console.error('Failed to load data quality metrics:', err);
    }
  };

  useEffect(() => {
    if (activeTab === 'data-quality') {
      loadDataQuality();
    }
  }, [activeTab]);

  const filterAddressCards = () => {
    let filtered = addressCards;

    if (searchTerm) {
      const term = searchTerm.toLowerCase();
      filtered = filtered.filter(card =>
        card.address_line_1.toLowerCase().includes(term) ||
        card.city.toLowerCase().includes(term) ||
        card.postal_code.toLowerCase().includes(term) ||
        card.country.toLowerCase().includes(term) ||
        (card.name && card.name.toLowerCase().includes(term))
      );
    }

    if (countryFilter !== 'All') {
      filtered = filtered.filter(card => card.country === countryFilter);
    }

    if (usageFilter !== 'All') {
      if (usageFilter === 'In Use') {
        filtered = filtered.filter(card => (card.usage_count || 0) > 0);
      } else if (usageFilter === 'Unused') {
        filtered = filtered.filter(card => (card.usage_count || 0) === 0);
      }
    }

    setFilteredCards(filtered);
    setCurrentPage(1);
  };

  const paginatedCards = filteredCards.slice(
    (currentPage - 1) * rowsPerPage,
    currentPage * rowsPerPage
  );

  const handleCreateCard = async () => {
    try {
      await addressCardService.createAddressCard({
        ...formData as Omit<AddressCard, 'id' | 'created_at' | 'updated_at' | 'usage_count'>,
        created_by: 'Current User',
        updated_by: 'Current User'
      });
      setShowCreatePanel(false);
      resetForm();
      await loadAddressCards();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to create address card');
    }
  };

  const handleUpdateCard = async () => {
    if (!selectedCard) return;

    try {
      await addressCardService.updateAddressCard(selectedCard.id, {
        ...formData,
        updated_by: 'Current User'
      });
      setShowEditPanel(false);
      resetForm();
      setSelectedCard(null);
      await loadAddressCards();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to update address card');
    }
  };

  const [deleteConfirmId, setDeleteConfirmId] = useState<string | null>(null);

  const handleDeleteCard = async () => {
    if (!deleteConfirmId) return;
    try {
      await addressCardService.deleteAddressCard(deleteConfirmId, 'Current User');
      await loadAddressCards();
      setDeleteConfirmId(null);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to delete address card');
    }
  };

  const handleViewUsage = async (card: AddressCard) => {
    try {
      const usage = await addressCardService.getUsageDetails(card.id);
      setUsageDetails(usage);
      setSelectedCard(card);
      setShowUsagePanel(true);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to load usage details');
    }
  };

  const handleMerge = async () => {
    if (selectedCards.length < 2) {
      setError('Please select at least 2 address cards to merge');
      return;
    }

    const targetId = selectedCards[0];
    const sourceIds = selectedCards.slice(1);

    try {
      await addressCardService.mergeAddressCards(
        sourceIds,
        targetId,
        'Manual merge operation',
        'Current User'
      );
      setShowMergePanel(false);
      setSelectedCards([]);
      await loadAddressCards();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to merge address cards');
    }
  };

  const openEditPanel = (card: AddressCard) => {
    setSelectedCard(card);
    setFormData({
      name: card.name,
      address_line_1: card.address_line_1,
      address_line_2: card.address_line_2,
      address_line_3: card.address_line_3,
      address_line_4: card.address_line_4,
      address_line_5: card.address_line_5,
      city: card.city,
      state: card.state,
      postal_code: card.postal_code,
      country: card.country,
      formatting: card.formatting,
      statutory: card.statutory,
      restricted: card.restricted,
      status: card.status
    });
    setShowEditPanel(true);
  };

  const resetForm = () => {
    setFormData({
      address_line_1: '',
      city: '',
      postal_code: '',
      country: '',
      formatting: 'postcode-city',
      statutory: false,
      restricted: false,
      status: 'Active'
    });
  };

  const toggleCardSelection = (id: string) => {
    setSelectedCards(prev =>
      prev.includes(id) ? prev.filter(cid => cid !== id) : [...prev, id]
    );
  };

  const uniqueCountries = Array.from(new Set(addressCards.map(card => card.country)));

  const statistics = {
    total: addressCards.length,
    active: addressCards.filter(card => card.status === 'Active').length,
    inUse: addressCards.filter(card => (card.usage_count || 0) > 0).length,
    duplicates: duplicates.length
  };

  return (
    <div className="space-y-6">
      <div className="border-b border-gray-200">
        <div className="px-8">
          <nav className="flex space-x-8">
            <button
              onClick={() => setActiveTab('address-cards')}
              className={`py-2 px-1 border-b-2 font-medium text-sm ${
                activeTab === 'address-cards'
                  ? 'border-blue-500 text-blue-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
              }`}
            >
              Address Cards
            </button>
            <button
              onClick={() => setActiveTab('data-quality')}
              className={`py-2 px-1 border-b-2 font-medium text-sm ${
                activeTab === 'data-quality'
                  ? 'border-blue-500 text-blue-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
              }`}
            >
              Data Quality
            </button>
          </nav>
        </div>
      </div>

      {error && (
        <div className="mx-8 mt-6 bg-red-50 border border-red-200 rounded-lg p-4 flex items-center justify-between">
          <div className="flex items-center">
            <AlertTriangle className="w-5 h-5 text-red-600 mr-2" />
            <span className="text-red-800">{error}</span>
          </div>
          <button onClick={() => setError(null)} className="text-red-600 hover:text-red-800">
            <X className="w-5 h-5" />
          </button>
        </div>
      )}

      <div className="p-8">
        {activeTab === 'address-cards' && (
          <>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-6">
              <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
                <div className="text-3xl font-bold text-gray-900 mb-2">{statistics.total}</div>
                <div className="text-sm font-medium text-gray-600">Total Address Cards</div>
              </div>
              <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
                <div className="text-3xl font-bold text-green-600 mb-2">{statistics.active}</div>
                <div className="text-sm font-medium text-gray-600">Active</div>
              </div>
              <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
                <div className="text-3xl font-bold text-blue-600 mb-2">{statistics.inUse}</div>
                <div className="text-sm font-medium text-gray-600">In Use</div>
              </div>
              <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
                <div className="text-3xl font-bold text-orange-600 mb-2">{statistics.duplicates}</div>
                <div className="text-sm font-medium text-gray-600">Duplicates Detected</div>
              </div>
            </div>

            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 mb-6">
              <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between space-y-4 lg:space-y-0 gap-4">
                <div className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-4 flex-1">
                  <div className="flex-1 max-w-md">
                    <div className="relative">
                      <Search className="w-5 h-5 text-gray-400 absolute left-3 top-1/2 transform -translate-y-1/2" />
                      <input
                        type="text"
                        placeholder="Search addresses..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 w-full"
                      />
                    </div>
                  </div>

                  <select
                    value={countryFilter}
                    onChange={(e) => setCountryFilter(e.target.value)}
                    className="px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  >
                    <option>All</option>
                    {uniqueCountries.map(country => (
                      <option key={country}>{country}</option>
                    ))}
                  </select>

                  <select
                    value={usageFilter}
                    onChange={(e) => setUsageFilter(e.target.value)}
                    className="px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  >
                    <option>All</option>
                    <option>In Use</option>
                    <option>Unused</option>
                  </select>
                </div>

                <div className="flex space-x-2">
                  <button
                    onClick={() => setShowCreatePanel(true)}
                    className="flex items-center space-x-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                  >
                    <Plus className="w-4 h-4" />
                    <span>Create New</span>
                  </button>
                  {selectedCards.length > 1 && (
                    <button
                      onClick={() => setShowMergePanel(true)}
                      className="flex items-center space-x-2 px-4 py-2 bg-orange-600 text-white rounded-lg hover:bg-orange-700 transition-colors"
                    >
                      <Link2 className="w-4 h-4" />
                      <span>Merge ({selectedCards.length})</span>
                    </button>
                  )}
                  <button className="flex items-center space-x-2 px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors">
                    <Download className="w-4 h-4" />
                    <span>Export</span>
                  </button>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
              {loading ? (
                <div className="p-8 text-center">
                  <div className="text-gray-600">Loading address cards...</div>
                </div>
              ) : filteredCards.length === 0 ? (
                <div className="p-8 text-center">
                  <MapPin className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                  <p className="text-gray-600">No address cards found</p>
                </div>
              ) : (
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead className="bg-gray-50">
                      <tr>
                        <th className="px-6 py-3 text-left">
                          <input
                            type="checkbox"
                            onChange={(e) => {
                              if (e.target.checked) {
                                setSelectedCards(filteredCards.map(c => c.id));
                              } else {
                                setSelectedCards([]);
                              }
                            }}
                            checked={selectedCards.length === filteredCards.length && filteredCards.length > 0}
                            className="rounded"
                          />
                        </th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Address</th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Country</th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Usage Count</th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Last Updated</th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Status</th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Actions</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-200">
                      {paginatedCards.map((card) => (
                        <tr key={card.id} className="hover:bg-gray-50">
                          <td className="px-6 py-4">
                            <input
                              type="checkbox"
                              checked={selectedCards.includes(card.id)}
                              onChange={() => toggleCardSelection(card.id)}
                              className="rounded"
                            />
                          </td>
                          <td className="px-6 py-4">
                            <div>
                              {card.name && (
                                <div className="text-sm font-medium text-gray-900 mb-1">{card.name}</div>
                              )}
                              <div className="text-sm text-gray-900">{addressCardService.formatAddress(card)}</div>
                              <div className="flex gap-2 mt-1">
                                {card.statutory && (
                                  <span className="inline-flex items-center px-2 py-0.5 rounded text-xs font-medium bg-blue-100 text-blue-800">
                                    Statutory
                                  </span>
                                )}
                                {card.restricted && (
                                  <span className="inline-flex items-center px-2 py-0.5 rounded text-xs font-medium bg-red-100 text-red-800">
                                    Restricted
                                  </span>
                                )}
                              </div>
                            </div>
                          </td>
                          <td className="px-6 py-4 text-sm text-gray-900">{card.country}</td>
                          <td className="px-6 py-4">
                            <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${
                              (card.usage_count || 0) > 0 ? 'bg-green-100 text-green-800' : 'bg-gray-100 text-gray-800'
                            }`}>
                              {card.usage_count || 0}
                            </span>
                          </td>
                          <td className="px-6 py-4 text-sm text-gray-900">
                            {new Date(card.updated_at).toLocaleDateString()}
                          </td>
                          <td className="px-6 py-4">
                            <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${
                              card.status === 'Active' ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'
                            }`}>
                              {card.status}
                            </span>
                          </td>
                          <td className="px-6 py-4">
                            <div className="flex space-x-2">
                              <button
                                onClick={() => handleViewUsage(card)}
                                className="text-blue-600 hover:text-blue-800 transition-colors"
                                title="View Usage"
                              >
                                <Eye className="w-4 h-4" />
                              </button>
                              <button
                                onClick={() => openEditPanel(card)}
                                className="text-gray-600 hover:text-gray-800 transition-colors"
                                title="Edit"
                              >
                                <Edit className="w-4 h-4" />
                              </button>
                              <button
                                onClick={() => setDeleteConfirmId(card.id)}
                                className="text-red-600 hover:text-red-800 transition-colors"
                                title="Delete"
                                disabled={(card.usage_count || 0) > 0}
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
              )}

              {!loading && filteredCards.length > 0 && (
                <Pagination
                  currentPage={currentPage}
                  totalItems={filteredCards.length}
                  rowsPerPage={rowsPerPage}
                  onPageChange={setCurrentPage}
                  onRowsPerPageChange={(rows) => { setRowsPerPage(rows); setCurrentPage(1); }}
                />
              )}
            </div>
          </>
        )}

        {activeTab === 'data-quality' && (
          <div className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
                <h3 className="font-semibold text-gray-900 mb-4">Duplicate Detection</h3>
                <div className="text-3xl font-bold text-orange-600 mb-2">{duplicates.length}</div>
                <div className="text-sm text-gray-600">Potential duplicate groups detected</div>
              </div>

              <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
                <h3 className="font-semibold text-gray-900 mb-4">Orphaned Addresses</h3>
                <div className="text-3xl font-bold text-red-600 mb-2">{orphanedAddresses.length}</div>
                <div className="text-sm text-gray-600">Address cards with zero usage</div>
              </div>

              <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
                <h3 className="font-semibold text-gray-900 mb-4">Most Used Address</h3>
                <div className="text-sm text-gray-600">
                  {addressCards.length > 0 && addressCards.sort((a, b) => (b.usage_count || 0) - (a.usage_count || 0))[0] && (
                    <>
                      <div className="font-medium text-gray-900 mb-1">
                        {addressCards.sort((a, b) => (b.usage_count || 0) - (a.usage_count || 0))[0].name || 'Unnamed'}
                      </div>
                      <div className="text-xs">
                        Used by {addressCards.sort((a, b) => (b.usage_count || 0) - (a.usage_count || 0))[0].usage_count || 0} records
                      </div>
                    </>
                  )}
                </div>
              </div>
            </div>

            {duplicates.length > 0 && (
              <div className="bg-white rounded-lg shadow-sm border border-gray-200">
                <div className="p-6 border-b border-gray-200">
                  <h3 className="text-lg font-semibold text-gray-900">Duplicate Groups</h3>
                </div>
                <div className="p-6 space-y-4">
                  {duplicates.map((group, index) => (
                    <div key={index} className="border border-orange-200 rounded-lg p-4 bg-orange-50">
                      <div className="flex items-center justify-between mb-3">
                        <div className="flex items-center">
                          <AlertTriangle className="w-5 h-5 text-orange-600 mr-2" />
                          <span className="font-medium text-orange-800">
                            {group.confidence} Confidence Match
                          </span>
                        </div>
                        <button className="text-sm text-blue-600 hover:text-blue-800">
                          Review & Merge
                        </button>
                      </div>
                      <div className="space-y-2">
                        {group.cards.map(card => (
                          <div key={card.id} className="bg-white p-3 rounded border">
                            <div className="text-sm font-medium text-gray-900">{card.name || 'Unnamed'}</div>
                            <div className="text-xs text-gray-600">{addressCardService.formatAddress(card)}</div>
                            <div className="text-xs text-gray-500 mt-1">
                              Used by {card.usage_count || 0} records
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {Object.keys(countryStats).length > 0 && (
              <div className="bg-white rounded-lg shadow-sm border border-gray-200">
                <div className="p-6 border-b border-gray-200">
                  <h3 className="text-lg font-semibold text-gray-900">Country Distribution</h3>
                </div>
                <div className="p-6">
                  <div className="space-y-3">
                    {Object.entries(countryStats)
                      .sort(([, a], [, b]) => b - a)
                      .map(([country, count]) => (
                        <div key={country} className="flex items-center justify-between">
                          <span className="text-sm text-gray-900">{country}</span>
                          <div className="flex items-center space-x-3">
                            <div className="w-48 bg-gray-200 rounded-full h-2">
                              <div
                                className="bg-blue-600 h-2 rounded-full"
                                style={{ width: `${(count / addressCards.length) * 100}%` }}
                              />
                            </div>
                            <span className="text-sm font-medium text-gray-900 w-12 text-right">{count}</span>
                          </div>
                        </div>
                      ))}
                  </div>
                </div>
              </div>
            )}

            {orphanedAddresses.length > 0 && (
              <div className="bg-white rounded-lg shadow-sm border border-gray-200">
                <div className="p-6 border-b border-gray-200">
                  <h3 className="text-lg font-semibold text-gray-900">Orphaned Addresses (Cleanup Candidates)</h3>
                </div>
                <div className="p-6">
                  <div className="space-y-2">
                    {orphanedAddresses.map(card => (
                      <div key={card.id} className="flex items-center justify-between p-3 border border-gray-200 rounded-lg hover:bg-gray-50">
                        <div>
                          <div className="text-sm font-medium text-gray-900">{card.name || 'Unnamed'}</div>
                          <div className="text-xs text-gray-600">{addressCardService.formatAddress(card)}</div>
                        </div>
                        <button
                          onClick={() => handleDeleteCard(card.id)}
                          className="text-red-600 hover:text-red-800 text-sm"
                        >
                          Delete
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </div>
        )}
      </div>

      {(showCreatePanel || showEditPanel) && (
        <div className="fixed inset-0 bg-black bg-opacity-50 z-50">
          <div className="absolute right-0 top-0 h-full w-full max-w-2xl bg-white shadow-xl overflow-y-auto">
            <div className="flex flex-col h-full">
              <div className="flex items-center justify-between p-6 border-b border-gray-200">
                <h3 className="text-lg font-semibold text-gray-900">
                  {showCreatePanel ? 'Create New Address Card' : 'Edit Address Card'}
                </h3>
                <button
                  onClick={() => {
                    setShowCreatePanel(false);
                    setShowEditPanel(false);
                    resetForm();
                    setSelectedCard(null);
                  }}
                  className="p-2 text-gray-400 hover:text-gray-600"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="flex-1 overflow-auto p-6">
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Address Name (Optional)
                    </label>
                    <input
                      type="text"
                      value={formData.name || ''}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      placeholder="e.g., HQ Building, Marina Office"
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Address Line 1 *
                    </label>
                    <input
                      type="text"
                      value={formData.address_line_1 || ''}
                      onChange={(e) => setFormData({ ...formData, address_line_1: e.target.value })}
                      required
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Address Line 2
                    </label>
                    <input
                      type="text"
                      value={formData.address_line_2 || ''}
                      onChange={(e) => setFormData({ ...formData, address_line_2: e.target.value })}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Address Line 3
                    </label>
                    <input
                      type="text"
                      value={formData.address_line_3 || ''}
                      onChange={(e) => setFormData({ ...formData, address_line_3: e.target.value })}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        City *
                      </label>
                      <input
                        type="text"
                        value={formData.city || ''}
                        onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                        required
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        State/Province
                      </label>
                      <input
                        type="text"
                        value={formData.state || ''}
                        onChange={(e) => setFormData({ ...formData, state: e.target.value })}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Postal Code *
                      </label>
                      <input
                        type="text"
                        value={formData.postal_code || ''}
                        onChange={(e) => setFormData({ ...formData, postal_code: e.target.value })}
                        required
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Country *
                      </label>
                      <select
                        value={formData.country || ''}
                        onChange={(e) => setFormData({ ...formData, country: e.target.value })}
                        required
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                      >
                        <option value="">Select Country</option>
                        <option value="Singapore">Singapore</option>
                        <option value="Hong Kong">Hong Kong</option>
                        <option value="United Kingdom">United Kingdom</option>
                        <option value="United States">United States</option>
                        <option value="Malaysia">Malaysia</option>
                        <option value="China">China</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Formatting
                    </label>
                    <select
                      value={formData.formatting || 'postcode-city'}
                      onChange={(e) => setFormData({ ...formData, formatting: e.target.value })}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    >
                      <option value="postcode-city">Postcode - City</option>
                      <option value="postcode-country">Postcode - Country</option>
                      <option value="postcode-state">Postcode - State</option>
                      <option value="city-state">City - State</option>
                      <option value="city-postcode">City - Postcode</option>
                      <option value="country-postcode">Country - Postcode</option>
                      <option value="state-postcode">State - Postcode</option>
                    </select>
                  </div>

                  <div className="flex space-x-6">
                    <label className="flex items-center">
                      <input
                        type="checkbox"
                        checked={formData.statutory || false}
                        onChange={(e) => setFormData({ ...formData, statutory: e.target.checked })}
                        className="rounded mr-2"
                      />
                      <span className="text-sm text-gray-700">Statutory</span>
                    </label>

                    <label className="flex items-center">
                      <input
                        type="checkbox"
                        checked={formData.restricted || false}
                        onChange={(e) => setFormData({ ...formData, restricted: e.target.checked })}
                        className="rounded mr-2"
                      />
                      <span className="text-sm text-gray-700">Restricted</span>
                    </label>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Status
                    </label>
                    <select
                      value={formData.status || 'Active'}
                      onChange={(e) => setFormData({ ...formData, status: e.target.value })}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    >
                      <option value="Active">Active</option>
                      <option value="Inactive">Inactive</option>
                    </select>
                  </div>
                </div>
              </div>

              <div className="border-t border-gray-200 p-6">
                <div className="flex justify-end space-x-3">
                  <button
                    onClick={() => {
                      setShowCreatePanel(false);
                      setShowEditPanel(false);
                      resetForm();
                      setSelectedCard(null);
                    }}
                    className="px-4 py-2 text-gray-600 border border-gray-300 rounded-lg hover:bg-gray-50"
                  >
                    Cancel
                  </button>
                  <button
                    onClick={showCreatePanel ? handleCreateCard : handleUpdateCard}
                    className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
                  >
                    {showCreatePanel ? 'Create Address Card' : 'Save Changes'}
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {showUsagePanel && selectedCard && (
        <div className="fixed inset-0 bg-black bg-opacity-50 z-50">
          <div className="absolute right-0 top-0 h-full w-full max-w-2xl bg-white shadow-xl overflow-y-auto">
            <div className="flex flex-col h-full">
              <div className="flex items-center justify-between p-6 border-b border-gray-200">
                <h3 className="text-lg font-semibold text-gray-900">Usage Details</h3>
                <button
                  onClick={() => {
                    setShowUsagePanel(false);
                    setSelectedCard(null);
                    setUsageDetails([]);
                  }}
                  className="p-2 text-gray-400 hover:text-gray-600"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="flex-1 overflow-auto p-6">
                <div className="bg-gray-50 rounded-lg p-4 mb-6">
                  <div className="font-medium text-gray-900 mb-2">{selectedCard.name || 'Unnamed Address'}</div>
                  <div className="text-sm text-gray-600">{addressCardService.formatAddress(selectedCard)}</div>
                  <div className="mt-3 text-sm font-medium text-blue-600">
                    Used by {selectedCard.usage_count || 0} record(s)
                  </div>
                </div>

                {usageDetails.length === 0 ? (
                  <div className="text-center py-8">
                    <MapPin className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                    <p className="text-gray-600">This address is not currently in use</p>
                  </div>
                ) : (
                  <div className="space-y-3">
                    <h4 className="font-medium text-gray-900 mb-3">Breakdown by Usage:</h4>
                    {usageDetails.map((usage) => (
                      <div key={usage.id} className="border border-gray-200 rounded-lg p-4 hover:bg-gray-50">
                        <div className="flex items-center justify-between">
                          <div className="flex items-center space-x-3">
                            {usage.entity_type === 'Entity' ? (
                              <Building2 className="w-5 h-5 text-blue-600" />
                            ) : (
                              <User className="w-5 h-5 text-green-600" />
                            )}
                            <div>
                              <div className="font-medium text-gray-900">
                                {usage.entity_type} #{usage.entity_id}
                              </div>
                              <div className="text-sm text-gray-600">{usage.usage_type}</div>
                              {usage.remarks && (
                                <div className="text-xs text-gray-500 mt-1">{usage.remarks}</div>
                              )}
                            </div>
                          </div>
                          <ChevronRight className="w-5 h-5 text-gray-400" />
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      )}

      {showMergePanel && (
        <div className="fixed inset-0 bg-black bg-opacity-50 z-50">
          <div className="absolute right-0 top-0 h-full w-full max-w-2xl bg-white shadow-xl overflow-y-auto">
            <div className="flex flex-col h-full">
              <div className="flex items-center justify-between p-6 border-b border-gray-200">
                <h3 className="text-lg font-semibold text-gray-900">Merge Address Cards</h3>
                <button
                  onClick={() => {
                    setShowMergePanel(false);
                  }}
                  className="p-2 text-gray-400 hover:text-gray-600"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="flex-1 overflow-auto p-6">
                <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-6">
                  <p className="text-sm text-blue-800">
                    You are merging {selectedCards.length} address cards. The first selected card will be kept as the master record.
                  </p>
                </div>

                <div className="space-y-3">
                  {selectedCards.map((cardId, index) => {
                    const card = addressCards.find(c => c.id === cardId);
                    if (!card) return null;

                    return (
                      <div
                        key={cardId}
                        className={`border rounded-lg p-4 ${
                          index === 0 ? 'border-green-300 bg-green-50' : 'border-gray-200'
                        }`}
                      >
                        {index === 0 && (
                          <div className="flex items-center text-green-700 mb-2">
                            <CheckCircle className="w-4 h-4 mr-2" />
                            <span className="text-sm font-medium">Master Record (will be kept)</span>
                          </div>
                        )}
                        <div className="font-medium text-gray-900">{card.name || 'Unnamed'}</div>
                        <div className="text-sm text-gray-600">{addressCardService.formatAddress(card)}</div>
                        <div className="text-xs text-gray-500 mt-1">
                          Used by {card.usage_count || 0} records
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              <div className="border-t border-gray-200 p-6">
                <div className="flex justify-end space-x-3">
                  <button
                    onClick={() => setShowMergePanel(false)}
                    className="px-4 py-2 text-gray-600 border border-gray-300 rounded-lg hover:bg-gray-50"
                  >
                    Cancel
                  </button>
                  <button
                    onClick={handleMerge}
                    className="px-4 py-2 bg-orange-600 text-white rounded-lg hover:bg-orange-700"
                  >
                    Merge Address Cards
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      <ConfirmationModal
        isOpen={!!deleteConfirmId}
        onClose={() => setDeleteConfirmId(null)}
        onConfirm={handleDeleteCard}
        title="Delete Address Card"
        message="Are you sure you want to delete this address card? This action cannot be undone."
        confirmText="Delete"
        type="danger"
      />
    </div>
  );
};

export default GeneralAddrCardMaintenance;
