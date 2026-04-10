import React, { useState, useEffect } from 'react';
import {
  MapPin,
  Plus,
  ExternalLink,
  X,
  Search,
  Filter,
  Download,
  ChevronLeft,
  ChevronRight
} from 'lucide-react';
import { supabase } from '../lib/supabaseClient';
import { masterfileService, type LookupValue } from '../services/masterfileService';
import { useToast } from './shared/ToastContext';

interface MasterFileDetailAddressesProps {
  masterFileId: number | string;
}

interface AddressCard {
  id: string;
  name?: string;
  address_line_1?: string;
  address_line_2?: string;
  address_line_3?: string;
  city?: string;
  state?: string;
  postal_code?: string;
  country?: string;
}

interface MasterFileAddress {
  id: string;
  mf_code: string;
  address_type: string;
  effective_date?: string;
  end_date?: string;
  is_active: boolean;
  remarks?: string;
  address_card: AddressCard;
}

const MasterFileDetailAddresses: React.FC<MasterFileDetailAddressesProps> = ({ masterFileId }) => {
  const toast = useToast();
  const [showAddressHistory, setShowAddressHistory] = useState(false);
  const [showSlidePanel, setShowSlidePanel] = useState(false);
  const [showUnlinkModal, setShowUnlinkModal] = useState(false);
  const [unlinkingAddress, setUnlinkingAddress] = useState<any>(null);
  const [slideStep, setSlideStep] = useState(1);
  const [searchTerm, setSearchTerm] = useState('');
  const [showCreateForm, setShowCreateForm] = useState(false);
  const [selectedAddress, setSelectedAddress] = useState<any>(null);
  const [linkConfig, setLinkConfig] = useState({
    addressType: '',
    effectiveDate: '',
    reason: ''
  });
  const [selectedForms, setSelectedForms] = useState<string[]>([]);
  const [historyFilters, setHistoryFilters] = useState({
    addressType: 'All Types',
    dateRange: 'All Time'
  });
  const [addresses, setAddresses] = useState<MasterFileAddress[]>([]);
  const [globalAddresses, setGlobalAddresses] = useState<AddressCard[]>([]);
  const [countries, setCountries] = useState<LookupValue[]>([]);
  const [loading, setLoading] = useState(true);
  const [newAddressForm, setNewAddressForm] = useState({
    address_line_1: '',
    address_line_2: '',
    address_line_3: '',
    city: '',
    state: '',
    postal_code: '',
    country: 'Singapore'
  });

  useEffect(() => {
    fetchAddresses();
    fetchGlobalAddresses();
    fetchCountries();
  }, [masterFileId]);

  const fetchCountries = async () => {
    try {
      const data = await masterfileService.getLookupValues('LvCountry');
      setCountries(data || []);
    } catch (err) {
      console.error('Error fetching countries:', err);
    }
  };

  const fetchAddresses = async () => {
    try {
      setLoading(true);
      const { data, error } = await supabase
        .from('masterfile_addresses')
        .select(`
          id,
          mf_code,
          address_type,
          effective_date,
          end_date,
          is_active,
          remarks,
          address_card:address_cards(*)
        `)
        .eq('masterfile_id', masterFileId)
        .order('created_at', { ascending: false });

      if (error) throw error;
      setAddresses(data || []);
    } catch (error) {
      console.error('Error fetching addresses:', error);
    } finally {
      setLoading(false);
    }
  };

  const fetchGlobalAddresses = async () => {
    try {
      const { data, error } = await supabase
        .from('address_cards')
        .select('*')
        .eq('status', 'Active')
        .order('created_at', { ascending: false });

      if (error) throw error;
      setGlobalAddresses(data || []);
    } catch (error) {
      console.error('Error fetching global addresses:', error);
    }
  };

  const formatAddress = (addressCard: AddressCard) => {
    const parts = [
      addressCard.address_line_1,
      addressCard.address_line_2,
      addressCard.address_line_3,
      addressCard.city,
      addressCard.state,
      addressCard.postal_code,
      addressCard.country
    ].filter(Boolean);
    return parts.join('\n');
  };

  const formatDate = (dateString?: string) => {
    if (!dateString) return 'N/A';
    const date = new Date(dateString);
    return date.toLocaleDateString('en-GB', { day: '2-digit', month: '2-digit', year: 'numeric' });
  };

  const handleUnlink = (address: MasterFileAddress) => {
    setUnlinkingAddress(address);
    setShowUnlinkModal(true);
  };

  const confirmUnlink = async () => {
    if (!unlinkingAddress) return;

    try {
      const { error } = await supabase
        .from('masterfile_addresses')
        .delete()
        .eq('id', unlinkingAddress.id);

      if (error) throw error;

      await fetchAddresses();
      setShowUnlinkModal(false);
      setUnlinkingAddress(null);
    } catch (error) {
      console.error('Error unlinking address:', error);
      toast.error('Error', 'Failed to unlink address');
    }
  };

  const handleAddAddress = () => {
    setShowSlidePanel(true);
    setSlideStep(1);
    setSearchTerm('');
    setShowCreateForm(false);
    setSelectedAddress(null);
    setLinkConfig({ addressType: '', effectiveDate: '', reason: '' });
    setSelectedForms([]);
  };

  const handleChangeAddress = (address: MasterFileAddress) => {
    setShowSlidePanel(true);
    setSlideStep(1);
    setSearchTerm('');
    setShowCreateForm(false);
    setSelectedAddress(null);
    setLinkConfig({ addressType: address.address_type, effectiveDate: '', reason: '' });
    setSelectedForms([]);
  };

  const handleSelectAddress = (address: any) => {
    setSelectedAddress(address);
    setSlideStep(3);
  };

  const handleCreateNewAddress = () => {
    setShowCreateForm(true);
    setSlideStep(2);
  };

  const handleSaveNewAddress = async () => {
    try {
      const { data, error } = await supabase
        .from('address_cards')
        .insert([{
          ...newAddressForm,
          status: 'Active'
        }])
        .select()
        .single();

      if (error) throw error;

      setSelectedAddress(data);
      await fetchGlobalAddresses();
      setShowCreateForm(false);
      setSlideStep(3);
    } catch (error) {
      console.error('Error creating address:', error);
      toast.error('Error', 'Failed to create address');
    }
  };

  const handleConfigureLink = () => {
    const existingAddress = addresses.find(addr => addr.address_type === linkConfig.addressType);
    if (existingAddress) {
      setSlideStep(4);
    } else {
      handleFinalLink();
    }
  };

  const handleFinalLink = async () => {
    if (!selectedAddress || !linkConfig.addressType || !linkConfig.effectiveDate) {
      toast.warning('Warning', 'Please fill in all required fields');
      return;
    }

    try {
      const existingAddress = addresses.find(addr => addr.address_type === linkConfig.addressType && addr.is_active);
      if (existingAddress) {
        const { error: updateError } = await supabase
          .from('masterfile_addresses')
          .update({
            is_active: false,
            end_date: linkConfig.effectiveDate
          })
          .eq('id', existingAddress.id);

        if (updateError) {
          console.error('Error updating existing address:', updateError);
          throw updateError;
        }
      }

      const { data: masterfileData, error: masterfileError } = await supabase
        .from('masterfiles')
        .select('code')
        .eq('id', masterFileId)
        .single();

      if (masterfileError) {
        console.error('Error fetching masterfile code:', masterfileError);
        throw masterfileError;
      }

      const { error: insertError } = await supabase
        .from('masterfile_addresses')
        .insert([{
          masterfile_id: masterFileId,
          mf_code: masterfileData.code,
          address_card_id: selectedAddress.id,
          address_type: linkConfig.addressType,
          effective_date: linkConfig.effectiveDate,
          is_active: true,
          remarks: linkConfig.reason
        }]);

      if (insertError) {
        console.error('Error inserting new address link:', insertError);
        throw insertError;
      }

      await fetchAddresses();
      setShowSlidePanel(false);
      setSelectedAddress(null);
      setLinkConfig({ addressType: '', effectiveDate: '', reason: '' });
    } catch (error: any) {
      console.error('Error linking address:', error);
      const errorMessage = error?.message || 'Failed to link address';
      toast.error('Error', `Failed to link address: ${errorMessage}`);
    }
  };

  const handleFormToggle = (formId: string) => {
    setSelectedForms(prev =>
      prev.includes(formId)
        ? prev.filter(id => id !== formId)
        : [...prev, formId]
    );
  };

  const formatGlobalAddressDisplay = (addr: AddressCard) => {
    const parts = [
      addr.address_line_1,
      addr.address_line_2,
      addr.address_line_3,
      addr.city,
      addr.state,
      addr.postal_code,
      addr.country
    ].filter(Boolean);
    return parts.join(', ');
  };

  const filteredGlobalAddresses = globalAddresses.filter(addr => {
    const addressText = formatGlobalAddressDisplay(addr);
    return addressText.toLowerCase().includes(searchTerm.toLowerCase());
  });

  const filteredHistory = addresses.filter(item => {
    const matchesType = historyFilters.addressType === 'All Types' || item.address_type === historyFilters.addressType;
    return matchesType;
  });

  if (loading) {
    return (
      <div className="flex items-center justify-center py-12">
        <div className="text-gray-500">Loading addresses...</div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header with View Full History Button */}
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-semibold text-gray-900">Statutory Addresses</h3>
        <button
          onClick={() => setShowAddressHistory(true)}
          className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
        >
          View Full History
        </button>
      </div>

      {/* Address Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {addresses.filter(addr => addr.is_active).map((address) => (
          <div key={address.id} className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
            <div className="flex items-start justify-between mb-4">
              <div className="flex items-center space-x-2">
                <MapPin className="w-5 h-5 text-blue-600" />
                <h4 className="font-semibold text-gray-900">{address.address_type}</h4>
              </div>
              <span className="px-2 py-1 rounded-full text-xs font-medium bg-green-100 text-green-800">
                Active
              </span>
            </div>

            <div className="mb-4">
              <p className="text-gray-900 whitespace-pre-line text-sm">
                {formatAddress(address.address_card)}
              </p>
            </div>

            <div className="mb-4 text-sm text-gray-600">
              <p>Effective: {formatDate(address.effective_date)}</p>
            </div>

            <div className="flex space-x-2">
              <button
                onClick={() => handleChangeAddress(address)}
                className="flex-1 px-3 py-2 bg-blue-600 text-white text-sm rounded-lg hover:bg-blue-700 transition-colors"
              >
                Change
              </button>
              <button
                onClick={() => handleUnlink(address)}
                className="flex-1 px-3 py-2 bg-red-600 text-white text-sm rounded-lg hover:bg-red-700 transition-colors"
              >
                Unlink
              </button>
            </div>
          </div>
        ))}

        {/* Add Address Card */}
        <div
          onClick={handleAddAddress}
          className="bg-white rounded-lg shadow-sm border-2 border-dashed border-gray-300 p-6 flex flex-col items-center justify-center cursor-pointer hover:border-blue-400 hover:bg-blue-50 transition-colors"
        >
          <Plus className="w-8 h-8 text-gray-400 mb-2" />
          <p className="text-gray-600 font-medium">Add Address</p>
        </div>
      </div>

      {/* Address History Modal */}
      {showAddressHistory && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg shadow-xl max-w-6xl w-full mx-4 max-h-[90vh] overflow-hidden">
            <div className="flex items-center justify-between p-6 border-b border-gray-200">
              <h3 className="text-lg font-semibold text-gray-900">Address History</h3>
              <button
                onClick={() => setShowAddressHistory(false)}
                className="p-2 text-gray-400 hover:text-gray-600 transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            
            {/* Filters */}
            <div className="p-6 border-b border-gray-200 bg-gray-50">
              <div className="flex flex-wrap gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Address Type</label>
                  <select
                    value={historyFilters.addressType}
                    onChange={(e) => setHistoryFilters(prev => ({ ...prev, addressType: e.target.value }))}
                    className="px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  >
                    <option>All Types</option>
                    <option>Mailing Address</option>
                    <option>Correspondence Address</option>
                    <option>Business Address</option>
                    <option>Residential Address</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Date Range</label>
                  <select
                    value={historyFilters.dateRange}
                    onChange={(e) => setHistoryFilters(prev => ({ ...prev, dateRange: e.target.value }))}
                    className="px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  >
                    <option>All Time</option>
                    <option>Last 30 Days</option>
                    <option>Last 90 Days</option>
                    <option>Last Year</option>
                  </select>
                </div>
                <div className="flex items-end">
                  <button className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors flex items-center space-x-2">
                    <Download className="w-4 h-4" />
                    <span>Export PDF</span>
                  </button>
                </div>
              </div>
            </div>
            
            {/* History Table */}
            <div className="overflow-auto max-h-96">
              <table className="w-full">
                <thead className="bg-gray-50 sticky top-0">
                  <tr>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">MF Code</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Address Type</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Full Address</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Effective Period</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Changed By</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Reason</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Supporting Document</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200">
                  {filteredHistory.map((item) => (
                    <tr key={item.id} className="hover:bg-gray-50">
                      <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-blue-600">
                        {item.mf_code}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                        {item.address_type}
                      </td>
                      <td className="px-6 py-4 text-sm text-gray-900 max-w-xs">
                        {formatGlobalAddressDisplay(item.address_card)}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                        {formatDate(item.effective_date)} → {item.end_date ? formatDate(item.end_date) : 'Current'}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                        N/A
                      </td>
                      <td className="px-6 py-4 text-sm text-gray-900">
                        {item.remarks || 'N/A'}
                      </td>
                      <td className="px-6 py-4 text-sm text-gray-900">
                        N/A
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* Slide-in Panel */}
      {showSlidePanel && (
        <div className="fixed inset-0 bg-black bg-opacity-50 z-50">
          <div className="absolute right-0 top-0 h-full w-full max-w-2xl bg-white shadow-xl transform transition-transform duration-300 ease-in-out">
            <div className="flex flex-col h-full">
              {/* Header */}
              <div className="flex items-center justify-between p-6 border-b border-gray-200">
                <h3 className="text-lg font-semibold text-gray-900">
                  {slideStep === 1 ? 'Search & Select Address' :
                   slideStep === 2 ? 'Create New Address' :
                   slideStep === 3 ? 'Configure Link' :
                   'Required Compliance Actions'}
                </h3>
                <button
                  onClick={() => setShowSlidePanel(false)}
                  className="p-2 text-gray-400 hover:text-gray-600 transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Content */}
              <div className="flex-1 overflow-auto p-6">
                {/* Step 1: Search & Select */}
                {slideStep === 1 && (
                  <div className="space-y-6">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Search Global Address Book
                      </label>
                      <div className="relative">
                        <Search className="w-5 h-5 text-gray-400 absolute left-3 top-1/2 transform -translate-y-1/2" />
                        <input
                          type="text"
                          value={searchTerm}
                          onChange={(e) => setSearchTerm(e.target.value)}
                          placeholder="Search addresses..."
                          className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                        />
                      </div>
                    </div>

                    <div className="space-y-3">
                      {filteredGlobalAddresses.map((address) => (
                        <div
                          key={address.id}
                          onClick={() => handleSelectAddress(address)}
                          className="p-4 border border-gray-200 rounded-lg cursor-pointer hover:border-blue-400 hover:bg-blue-50 transition-colors"
                        >
                          <p className="text-gray-900 font-medium">{formatGlobalAddressDisplay(address)}</p>
                        </div>
                      ))}
                    </div>

                    <button
                      onClick={handleCreateNewAddress}
                      className="w-full p-4 border-2 border-dashed border-gray-300 rounded-lg text-gray-600 hover:border-blue-400 hover:text-blue-600 transition-colors"
                    >
                      + Create New Address Card
                    </button>
                  </div>
                )}

                {/* Step 2: Create New Address */}
                {slideStep === 2 && showCreateForm && (
                  <div className="space-y-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Address Line 1</label>
                      <input
                        type="text"
                        value={newAddressForm.address_line_1}
                        onChange={(e) => setNewAddressForm(prev => ({ ...prev, address_line_1: e.target.value }))}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Address Line 2</label>
                      <input
                        type="text"
                        value={newAddressForm.address_line_2}
                        onChange={(e) => setNewAddressForm(prev => ({ ...prev, address_line_2: e.target.value }))}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Address Line 3</label>
                      <input
                        type="text"
                        value={newAddressForm.address_line_3}
                        onChange={(e) => setNewAddressForm(prev => ({ ...prev, address_line_3: e.target.value }))}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                      />
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">City</label>
                        <input
                          type="text"
                          value={newAddressForm.city}
                          onChange={(e) => setNewAddressForm(prev => ({ ...prev, city: e.target.value }))}
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">State</label>
                        <input
                          type="text"
                          value={newAddressForm.state}
                          onChange={(e) => setNewAddressForm(prev => ({ ...prev, state: e.target.value }))}
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                        />
                      </div>
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Country</label>
                        <select
                          value={newAddressForm.country}
                          onChange={(e) => setNewAddressForm(prev => ({ ...prev, country: e.target.value }))}
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                        >
                          <option value="">Select country...</option>
                          {countries.map(c => (
                            <option key={c.id} value={c.name}>{c.name}</option>
                          ))}
                        </select>
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Postal Code</label>
                        <input
                          type="text"
                          value={newAddressForm.postal_code}
                          onChange={(e) => setNewAddressForm(prev => ({ ...prev, postal_code: e.target.value }))}
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                        />
                      </div>
                    </div>
                  </div>
                )}

                {/* Step 3: Configure Link */}
                {slideStep === 3 && (
                  <div className="space-y-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Address Type</label>
                      <select
                        value={linkConfig.addressType}
                        onChange={(e) => setLinkConfig(prev => ({ ...prev, addressType: e.target.value }))}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                      >
                        <option value="">Select address type</option>
                        <option value="Mailing Address">Mailing Address</option>
                        <option value="Correspondence Address">Correspondence Address</option>
                        <option value="Business Address">Business Address</option>
                        <option value="Residential Address">Residential Address</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Effective Date</label>
                      <input
                        type="date"
                        value={linkConfig.effectiveDate}
                        onChange={(e) => setLinkConfig(prev => ({ ...prev, effectiveDate: e.target.value }))}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Reason for Change</label>
                      <textarea
                        value={linkConfig.reason}
                        onChange={(e) => setLinkConfig(prev => ({ ...prev, reason: e.target.value }))}
                        rows={3}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                      />
                    </div>
                  </div>
                )}

                {/* Step 4: Form Generation */}
                {slideStep === 4 && (
                  <div className="space-y-4">
                    <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
                      <h4 className="font-medium text-yellow-800 mb-2">Required Compliance Actions</h4>
                      <p className="text-sm text-yellow-700">
                        Replacing an existing address of the same type may require statutory filings in the relevant jurisdiction.
                      </p>
                    </div>

                    <div className="space-y-3">
                      <div className="flex items-center space-x-3">
                        <input
                          type="checkbox"
                          id="form-nnc1"
                          checked={selectedForms.includes('nnc1')}
                          onChange={() => handleFormToggle('nnc1')}
                          className="w-4 h-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
                        />
                        <label htmlFor="form-nnc1" className="text-sm font-medium text-gray-900">
                          Form ND2B - Change of Particulars
                        </label>
                      </div>
                      <div className="flex items-center space-x-3">
                        <input
                          type="checkbox"
                          id="form-nnc2"
                          checked={selectedForms.includes('nnc2')}
                          onChange={() => handleFormToggle('nnc2')}
                          className="w-4 h-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
                        />
                        <label htmlFor="form-nnc2" className="text-sm font-medium text-gray-900">
                          Form ND7 - Change of Particulars
                        </label>
                      </div>
                    </div>
                  </div>
                )}
              </div>

              {/* Footer */}
              <div className="border-t border-gray-200 p-6">
                <div className="flex justify-between">
                  {slideStep > 1 && (
                    <button
                      onClick={() => {
                        if (slideStep === 3) {
                          setSlideStep(1);
                        } else {
                          setSlideStep(slideStep - 1);
                        }
                      }}
                      className="flex items-center space-x-2 px-4 py-2 text-gray-600 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
                    >
                      <ChevronLeft className="w-4 h-4" />
                      <span>Back</span>
                    </button>
                  )}
                  <div className="ml-auto">
                    {slideStep === 2 && showCreateForm && (
                      <button
                        onClick={handleSaveNewAddress}
                        className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                      >
                        Save & Select
                      </button>
                    )}
                    {slideStep === 3 && (
                      <button
                        onClick={handleConfigureLink}
                        className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                      >
                        Link Address
                      </button>
                    )}
                    {slideStep === 4 && (
                      <button
                        onClick={handleFinalLink}
                        className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                      >
                        {selectedForms.length > 0 ? 'Link Address & Generate Forms' : 'Link Address'}
                      </button>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Unlink Confirmation Modal */}
      {showUnlinkModal && unlinkingAddress && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg shadow-xl max-w-md w-full mx-4">
            <div className="p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Confirm Unlink</h3>
              <p className="text-gray-600 mb-6">
                Unlinking this address may require statutory filings in the relevant jurisdiction. 
                This action will be recorded in the entity's address history.
              </p>
              <div className="flex space-x-3">
                <button
                  onClick={confirmUnlink}
                  className="flex-1 px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors"
                >
                  Confirm Unlink
                </button>
                <button
                  onClick={() => setShowUnlinkModal(false)}
                  className="flex-1 px-4 py-2 bg-gray-300 text-gray-700 rounded-lg hover:bg-gray-400 transition-colors"
                >
                  Cancel
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default MasterFileDetailAddresses;