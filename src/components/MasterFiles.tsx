import React, { useState, useEffect, useCallback } from 'react';
import { Plus, Search, Filter, CreditCard as Edit, Eye, Trash2, Bell, X, ChevronLeft, ChevronRight, Building2, User, Shield, Briefcase, MapPin, Phone, Mail, Globe, AlertTriangle, CheckCircle, Clock, Tag, Link, Loader2 } from 'lucide-react';
import { masterfileService, type LookupValue } from '../services/masterfileService';
import { addressCardService } from '../services/addressCardService';
import { useToast } from './shared/ToastContext';

interface MasterFilesProps {
  onSectionChange: (section: string, entityId?: number | string) => void;
}

const MasterFiles: React.FC<MasterFilesProps> = ({ onSectionChange }) => {
  const toast = useToast();
  const [masterFilesData, setMasterFilesData] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [typeOptions, setTypeOptions] = useState<LookupValue[]>([]);
  const [statusOptions, setStatusOptions] = useState<LookupValue[]>([]);
  const [jurisdictionOptions, setJurisdictionOptions] = useState<LookupValue[]>([]);
  const [validationErrors, setValidationErrors] = useState<Record<string, string>>({});
  const [hasSearched, setHasSearched] = useState(false);
  const [filters, setFilters] = useState({
    search: '',
    type: 'All',
    status: 'All',
    tags: ''
  });
  const [showSlidePanel, setShowSlidePanel] = useState(false);
  const [showProfilePanel, setShowProfilePanel] = useState(false);
  const [panelType, setPanelType] = useState<'create' | 'profile' | null>(null);
  const [slideStep, setSlideStep] = useState(1);
  const [selectedRecord, setSelectedRecord] = useState<any>(null);
  const [showDuplicateAlert, setShowDuplicateAlert] = useState(false);
  const [duplicateMatches, setDuplicateMatches] = useState<any[]>([]);
  const [showAddressModal, setShowAddressModal] = useState(false);
  const [searchResults, setSearchResults] = useState('');
  const [formData, setFormData] = useState({
    type: '',
    fullName: '',
    firstName: '',
    lastName: '',
    chineseName: '',
    identificationNumber: '',
    jurisdiction: '',
    status: 'Active',
    addresses: [] as any[],
    contacts: {
      phones: [{ type: '', number: '', notes: '' }],
      emails: [{ type: '', email: '' }],
      website: '',
      notes: ''
    },
    tags: [] as string[],
    assignedGroup: ''
  });
  const [selectedExistingAddressId, setSelectedExistingAddressId] = useState<string | null>(null);
  const [addressFormData, setAddressFormData] = useState({
    addressLine1: '',
    addressLine2: '',
    city: '',
    state: '',
    postalCode: '',
    country: '',
    type: '',
    effectiveDate: new Date().toISOString().split('T')[0],
    remarks: ''
  });

  const [globalAddresses, setGlobalAddresses] = useState<any[]>([]);

  const fetchGlobalAddresses = useCallback(async () => {
    try {
      const cards = await addressCardService.getAllAddressCards();
      const mapped = (cards || []).filter(c => c.status === 'Active').map(c => ({
        id: c.id,
        address: [c.address_line_1, c.address_line_2, c.city, c.state, c.postal_code, c.country]
          .filter(Boolean).join(', '),
        raw: c,
      }));
      setGlobalAddresses(mapped);
    } catch {
      setGlobalAddresses([]);
    }
  }, []);

  const fetchMasterFiles = useCallback(async () => {
    try {
      setLoading(true);
      const data = await masterfileService.getAllMasterFiles();
      setMasterFilesData(data || []);
    } catch (error) {
      console.error('Error fetching master files:', error);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchMasterFiles();
    fetchGlobalAddresses();
  }, [fetchMasterFiles, fetchGlobalAddresses]);

  useEffect(() => {
    const loadLookups = async () => {
      try {
        const [types, statuses, jurisdictions] = await Promise.all([
          masterfileService.getLookupValues('LvMasterFileType'),
          masterfileService.getLookupValues('LvMasterFileStatus'),
          masterfileService.getLookupValues('LvCountry'),
        ]);
        setTypeOptions(types);
        setStatusOptions(statuses);
        setJurisdictionOptions(jurisdictions);
      } catch (error) {
        console.error('Error loading lookups:', error);
      }
    };
    loadLookups();
  }, []);

  // Transform database data to match component format
  const masterFiles = masterFilesData.map(mf => ({
    code: mf.code,
    name: mf.full_legal_name || mf.name,
    type: mf.master_file_type_lookup?.name || mf.master_file_type || 'Unknown',
    typeCode: mf.master_file_type_lookup?.code,
    identificationNumber: mf.code,
    primaryContact: mf.office_email || mf.primary_contact_person,
    status: mf.status_lookup?.name || mf.status || 'Unknown',
    jurisdiction: mf.jurisdiction_lookup?.name,
    lastUpdated: new Date(mf.updated_at).toISOString().split('T')[0],
    completenessScore: mf.data_completeness_score || 0,
    tags: mf.tags || [],
    linkedEntities: [],
    relationshipManager: mf.relationship_manager ? `${mf.relationship_manager.first_name} ${mf.relationship_manager.last_name}` : null
  }));

  // Calculate statistics from actual data
  const statistics = {
    totalRecords: masterFiles.length,
    breakdown: {
      companies: masterFiles.filter(m => m.typeCode === 'C').length,
      individuals: masterFiles.filter(m => m.typeCode === 'I').length,
      trusts: masterFiles.filter(m => m.typeCode === 'T').length,
      funds: masterFiles.filter(m => m.typeCode === 'F').length,
      clients: masterFiles.filter(m => m.typeCode === 'L').length,
      projects: masterFiles.filter(m => m.typeCode === 'P').length
    },
    health: {
      incompleteProfiles: masterFiles.filter(m => m.completenessScore < 70).length,
      recentlyUpdated: masterFiles.filter(m => {
        const daysSinceUpdate = (Date.now() - new Date(m.lastUpdated).getTime()) / (1000 * 60 * 60 * 24);
        return daysSinceUpdate <= 7;
      }).length
    }
  };

  const handleOpenPanel = (type: 'create' | 'profile', record?: any) => {
    setPanelType(type);
    setSelectedRecord(record || null);
    
    if (type === 'create') {
      setShowSlidePanel(true);
      setSlideStep(1);
      setShowDuplicateAlert(false);
      setDuplicateMatches([]);
      setHasSearched(false);
      setValidationErrors({});
      setFormData({
        type: '',
        fullName: '',
        firstName: '',
        lastName: '',
        chineseName: '',
        identificationNumber: '',
        jurisdiction: '',
        status: 'Active',
        addresses: [],
        contacts: {
          phones: [{ type: '', number: '', notes: '' }],
          emails: [{ type: '', email: '' }],
          website: '',
          notes: ''
        },
        tags: [],
        assignedGroup: ''
      });
    } else if (type === 'profile') {
      setShowProfilePanel(true);
    }
  };

  const duplicateTimerRef = React.useRef<ReturnType<typeof setTimeout>>();

  const handleSearchDuplicates = (searchTerm: string) => {
    if (duplicateTimerRef.current) clearTimeout(duplicateTimerRef.current);
    if (searchTerm.trim().length >= 2) {
      setHasSearched(true);
    }
    if (searchTerm.trim().length < 2) {
      setDuplicateMatches([]);
      setShowDuplicateAlert(false);
      return;
    }
    duplicateTimerRef.current = setTimeout(async () => {
      try {
        const results = await masterfileService.searchMasterFiles(searchTerm, 5);
        if (results && results.length > 0) {
          const matches = results.map((r) => {
            const nameLC = (r.full_legal_name || '').toLowerCase();
            const termLC = searchTerm.toLowerCase();
            const isExact = nameLC === termLC;
            const isHigh = nameLC.includes(termLC) || termLC.includes(nameLC);
            return {
              id: r.id,
              name: r.full_legal_name,
              code: r.code,
              type: r.master_file_type_id ? 'Company' : 'Unknown',
              jurisdiction: '',
              confidence: isExact ? 'High' : isHigh ? 'High' : 'Medium',
            };
          });
          setDuplicateMatches(matches);
          setShowDuplicateAlert(true);
        } else {
          setDuplicateMatches([]);
          setShowDuplicateAlert(false);
        }
      } catch {
        setDuplicateMatches([]);
        setShowDuplicateAlert(false);
      }
    }, 400);
  };

  const handleFormChange = (field: string, value: any) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handleContactChange = (section: string, index: number, field: string, value: string) => {
    setFormData(prev => ({
      ...prev,
      contacts: {
        ...prev.contacts,
        [section]: section === 'phones' || section === 'emails' 
          ? prev.contacts[section as keyof typeof prev.contacts].map((item: any, i: number) => 
              i === index ? { ...item, [field]: value } : item
            )
          : value
      }
    }));
  };

  const addContactField = (section: 'phones' | 'emails') => {
    const newField = section === 'phones' 
      ? { type: '', number: '', notes: '' }
      : { type: '', email: '' };
    
    setFormData(prev => ({
      ...prev,
      contacts: {
        ...prev.contacts,
        [section]: [...prev.contacts[section], newField]
      }
    }));
  };

  const handleAddressSearch = (term: string) => {
    setSearchResults(term);
  };

  const handleSelectAddress = (address: any) => {
    setSelectedExistingAddressId(address.id || null);
    const raw = address.raw;
    if (raw) {
      setAddressFormData(prev => ({
        ...prev,
        addressLine1: raw.address_line_1 || '',
        addressLine2: raw.address_line_2 || '',
        city: raw.city || '',
        state: raw.state || '',
        postalCode: raw.postal_code || '',
        country: raw.country || '',
      }));
    } else {
      setAddressFormData(prev => ({
        ...prev,
        addressLine1: address.address.split(',')[0] || '',
        addressLine2: address.address.split(',')[1] || '',
        city: '',
        country: '',
      }));
    }
  };

  const handleSaveAddress = () => {
    const newAddress = {
      ...addressFormData,
      id: Date.now(),
      existingAddressCardId: selectedExistingAddressId || null,
    };
    setFormData(prev => ({
      ...prev,
      addresses: [...prev.addresses, newAddress]
    }));
    setShowAddressModal(false);
    setSelectedExistingAddressId(null);
    setAddressFormData({
      addressLine1: '',
      addressLine2: '',
      city: '',
      state: '',
      postalCode: '',
      country: '',
      type: '',
      effectiveDate: new Date().toISOString().split('T')[0],
      remarks: ''
    });
  };

  const validateForm = (): boolean => {
    const errors: Record<string, string> = {};
    if (!formData.type) errors.type = 'Master File Type is required';
    if (!formData.fullName.trim()) errors.fullName = 'Full Name is required';
    setValidationErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleSave = async () => {
    if (!validateForm()) {
      toast.error('Validation Error', 'Please fill in all required fields');
      setSlideStep(2);
      return;
    }

    try {
      setSaving(true);

      const typeOption = typeOptions.find(t => t.name === formData.type || t.code === formData.type);
      const typeCode = typeOption?.code || 'C';
      const typeId = typeOption?.id || null;

      const statusOption = statusOptions.find(s =>
        s.name === formData.status || s.code === formData.status
      );
      const statusId = statusOption?.id || null;

      const jurisdictionOption = jurisdictionOptions.find(j =>
        j.name === formData.jurisdiction || j.code === formData.jurisdiction
      );
      const jurisdictionId = jurisdictionOption?.id || null;

      const code = await masterfileService.generateNextCode(typeCode);

      const payload: Record<string, unknown> = {
        code,
        full_legal_name: formData.fullName.trim(),
        name: formData.fullName.trim(),
        master_file_type: typeCode,
        master_file_type_id: typeId,
        status: formData.status === 'Active' ? 'Active' : 'Inactive',
        status_id: statusId,
        jurisdiction_id: jurisdictionId,
        chinese_name: formData.chineseName || null,
        business_registration_number: formData.identificationNumber || null,
        tags: formData.tags.length > 0 ? formData.tags : [],
        notes: formData.contacts.notes || null,
        website: formData.contacts.website || null,
        client_since: new Date().toISOString().split('T')[0],
      };

      if (typeCode === 'I') {
        payload.first_name = formData.firstName || null;
        payload.last_name = formData.lastName || null;
        payload.category = 'Individual';
      }

      const created = await masterfileService.createMasterFile(payload as any);

      const phoneContacts = formData.contacts.phones
        .filter(p => p.number.trim())
        .map(p => ({
          masterfile_id: created.id,
          contact_type: p.type === 'Mobile' ? 'TM' : p.type === 'Office' ? 'TO' : p.type === 'Fax' ? 'TD' : 'TO',
          contact_value: p.number.trim(),
          is_preferred: false,
          is_active: true,
          effective_date: new Date().toISOString().split('T')[0],
          remarks: p.notes || null,
        }));

      const emailContacts = formData.contacts.emails
        .filter(e => e.email.trim())
        .map(e => ({
          masterfile_id: created.id,
          contact_type: 'EB' as const,
          contact_value: e.email.trim(),
          is_preferred: e.type === 'Primary',
          is_active: true,
          effective_date: new Date().toISOString().split('T')[0],
          remarks: null,
        }));

      const allContacts = [...phoneContacts, ...emailContacts];
      for (const contact of allContacts) {
        await masterfileService.addContact(contact);
      }

      for (const addr of formData.addresses) {
        let addressCardId = addr.existingAddressCardId;

        if (!addressCardId) {
          const newCard = await addressCardService.createAddressCard({
            name: [addr.addressLine1, addr.city, addr.country].filter(Boolean).join(', ') || 'New Address',
            address_line_1: addr.addressLine1,
            address_line_2: addr.addressLine2 || undefined,
            city: addr.city,
            state: addr.state || undefined,
            postal_code: addr.postalCode || '',
            country: addr.country,
            statutory: false,
            restricted: false,
            status: 'Active',
          });
          addressCardId = newCard.id;
        }

        await masterfileService.addMasterFileAddress({
          masterfile_id: created.id,
          address_card_id: addressCardId,
          address_type: addr.type || 'Mailing Address',
          effective_date: addr.effectiveDate || new Date().toISOString().split('T')[0],
          is_active: true,
          remarks: addr.remarks || null,
        });
      }

      setShowSlidePanel(false);
      toast.success('Master File Created', `${formData.fullName} has been created with code ${code}`);
      await fetchMasterFiles();
    } catch (err: any) {
      console.error('Error creating master file:', err);
      toast.error('Creation Failed', err.message || 'Failed to create master file');
    } finally {
      setSaving(false);
    }
  };

  const getTypeIcon = (typeCode: string | undefined) => {
    switch (typeCode) {
      case 'C': return <Building2 className="w-4 h-4" />;
      case 'I': return <User className="w-4 h-4" />;
      case 'T': return <Shield className="w-4 h-4" />;
      case 'F': return <Briefcase className="w-4 h-4" />;
      case 'L': return <User className="w-4 h-4" />;
      case 'P': return <Briefcase className="w-4 h-4" />;
      default: return <Building2 className="w-4 h-4" />;
    }
  };

  const getTypeColor = (typeCode: string | undefined) => {
    switch (typeCode) {
      case 'C': return 'bg-blue-100 text-blue-800';
      case 'I': return 'bg-green-100 text-green-800';
      case 'T': return 'bg-purple-100 text-purple-800';
      case 'F': return 'bg-orange-100 text-orange-800';
      case 'L': return 'bg-pink-100 text-pink-800';
      case 'P': return 'bg-slate-100 text-slate-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  // Type label is now directly from lookup
  const getTypeLabel = (type: string) => type;

  const getCompletenessColor = (score: number) => {
    if (score >= 90) return 'bg-green-500';
    if (score >= 70) return 'bg-yellow-500';
    return 'bg-red-500';
  };

  const [currentPage, setCurrentPage] = useState(1);
  const pageSize = 25;

  useEffect(() => {
    setCurrentPage(1);
  }, [filters]);

  const filteredMasterFiles = masterFiles.filter(file => {
    const matchesSearch = file.name.toLowerCase().includes(filters.search.toLowerCase()) ||
      file.identificationNumber.toLowerCase().includes(filters.search.toLowerCase()) ||
      file.tags.some(tag => tag.toLowerCase().includes(filters.search.toLowerCase()));

    const matchesType = filters.type === 'All' || file.type === filters.type;
    const matchesStatus = filters.status === 'All' || file.status === filters.status;

    return matchesSearch && matchesType && matchesStatus;
  });

  const totalPages = Math.max(1, Math.ceil(filteredMasterFiles.length / pageSize));
  const paginatedMasterFiles = filteredMasterFiles.slice(
    (currentPage - 1) * pageSize,
    currentPage * pageSize
  );

  const getPageNumbers = () => {
    const pages: (number | string)[] = [];
    if (totalPages <= 7) {
      for (let i = 1; i <= totalPages; i++) pages.push(i);
    } else {
      pages.push(1);
      if (currentPage > 3) pages.push('...');
      const start = Math.max(2, currentPage - 1);
      const end = Math.min(totalPages - 1, currentPage + 1);
      for (let i = start; i <= end; i++) pages.push(i);
      if (currentPage < totalPages - 2) pages.push('...');
      pages.push(totalPages);
    }
    return pages;
  };

  const filteredAddresses = globalAddresses
    .filter(addr => addr.address.toLowerCase().includes(searchResults.toLowerCase()))
    .slice(0, searchResults.trim() ? undefined : 3);

  return (
    <div className="bg-gray-50 min-h-full">
      {/* Dark Top Bar */}
      <div className="bg-slate-700 text-white px-8 py-4 h-16 flex items-center">
        <div className="flex items-center justify-between w-full">
          <h1 className="text-xl font-semibold">Master Files Management</h1>
          <div className="flex items-center space-x-4">
            <button
              onClick={() => handleOpenPanel('create')}
              className="flex items-center space-x-2 px-4 py-2 text-gray-300 hover:text-white hover:bg-slate-600 rounded-lg transition-colors"
            >
              <Plus className="w-4 h-4" />
              <span>New Master File</span>
            </button>
            <button className="p-2 text-gray-300 hover:text-white hover:bg-slate-600 rounded-lg transition-colors">
              <Bell className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="p-8">
        {/* Section 1: Global Statistics Dashboard */}
        <div className="mb-8">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Global Statistics Dashboard</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-6">
            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
              <div className="text-3xl font-bold text-gray-900 mb-2">{statistics.totalRecords.toLocaleString()}</div>
              <div className="text-sm font-medium text-gray-600">Total Records</div>
            </div>
            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
              <div className="text-3xl font-bold text-blue-600 mb-2">{statistics.breakdown.companies}</div>
              <div className="text-sm font-medium text-gray-600">Companies</div>
            </div>
            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
              <div className="text-3xl font-bold text-green-600 mb-2">{statistics.breakdown.individuals.toLocaleString()}</div>
              <div className="text-sm font-medium text-gray-600">Individuals</div>
            </div>
            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
              <div className="text-3xl font-bold text-purple-600 mb-2">{statistics.breakdown.clients}</div>
              <div className="text-sm font-medium text-gray-600">Clients</div>
            </div>
          </div>

          {/* Breakdown Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
              <h3 className="font-semibold text-gray-900 mb-4">Record Breakdown</h3>
              <div className="space-y-3">
                <div className="flex justify-between">
                  <span className="text-sm text-gray-600">Trusts</span>
                  <span className="text-sm font-medium">{statistics.breakdown.trusts}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm text-gray-600">Funds</span>
                  <span className="text-sm font-medium">{statistics.breakdown.funds}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm text-gray-600">Projects</span>
                  <span className="text-sm font-medium">{statistics.breakdown.projects}</span>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
              <h3 className="font-semibold text-gray-900 mb-4">Record Health</h3>
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-600">Incomplete Profiles</span>
                  <div className="flex items-center space-x-2">
                    <AlertTriangle className="w-4 h-4 text-orange-500" />
                    <span className="text-sm font-medium text-orange-600">{statistics.health.incompleteProfiles}</span>
                  </div>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-600">Recently Updated</span>
                  <div className="flex items-center space-x-2">
                    <CheckCircle className="w-4 h-4 text-green-500" />
                    <span className="text-sm font-medium text-green-600">{statistics.health.recentlyUpdated}</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
              <h3 className="font-semibold text-gray-900 mb-4">Quick Actions</h3>
              <div className="space-y-2">
                <button className="w-full text-left px-3 py-2 text-sm text-blue-600 hover:bg-blue-50 rounded">
                  Review Incomplete Profiles
                </button>
                <button className="w-full text-left px-3 py-2 text-sm text-blue-600 hover:bg-blue-50 rounded">
                  Export Master Files
                </button>
                <button className="w-full text-left px-3 py-2 text-sm text-blue-600 hover:bg-blue-50 rounded">
                  Bulk Update Records
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Section 2: Search & Filter Bar */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 mb-6">
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between space-y-4 lg:space-y-0">
            <div className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-4 flex-1">
              {/* Global Search */}
              <div className="flex-1 max-w-md">
                <div className="relative">
                  <Search className="w-5 h-5 text-gray-400 absolute left-3 top-1/2 transform -translate-y-1/2" />
                  <input
                    type="text"
                    placeholder="Search by name, identifier, or keyword..."
                    value={filters.search}
                    onChange={(e) => setFilters(prev => ({ ...prev, search: e.target.value }))}
                    className="pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 w-full"
                  />
                </div>
              </div>

              {/* Type Filter */}
              <div>
                <select
                  value={filters.type}
                  onChange={(e) => setFilters(prev => ({ ...prev, type: e.target.value }))}
                  className="px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  <option value="All">All Types</option>
                  {typeOptions.map(opt => (
                    <option key={opt.id} value={opt.name}>{opt.name}</option>
                  ))}
                </select>
              </div>

              {/* Status Filter */}
              <div>
                <select
                  value={filters.status}
                  onChange={(e) => setFilters(prev => ({ ...prev, status: e.target.value }))}
                  className="px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  <option>All</option>
                  <option>Active</option>
                  <option>Inactive</option>
                </select>
              </div>

              {/* Tag Filter */}
              <div>
                <input
                  type="text"
                  placeholder="Filter by tags..."
                  value={filters.tags}
                  onChange={(e) => setFilters(prev => ({ ...prev, tags: e.target.value }))}
                  className="px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
            </div>

            <div className="flex space-x-2">
              <button
                onClick={() => setFilters({ search: '', type: 'All', status: 'All', tags: '' })}
                className="px-4 py-2 text-gray-600 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
              >
                Reset
              </button>
              <button className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors">
                Export
              </button>
            </div>
          </div>
        </div>

        {/* Section 3: Directory Table */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Name</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Type</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Identification Number</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Primary Contact</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Status</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Last Updated</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Completeness</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {paginatedMasterFiles.map((file) => (
                  <tr key={file.code} className="hover:bg-gray-50">
                    <td className="px-6 py-4">
                      <div className="flex items-center space-x-3">
                        <div className={`p-2 rounded-full ${getTypeColor(file.typeCode)}`}>
                          {getTypeIcon(file.typeCode)}
                        </div>
                        <div>
                          <div
                            className="text-sm font-medium text-blue-600 hover:text-blue-800 cursor-pointer"
                            onClick={() => onSectionChange('master-file-detail', file.code)}
                          >
                            {file.name}
                          </div>
                          <div className="flex flex-wrap gap-1 mt-1">
                            {file.tags.map((tag, index) => (
                              <span key={index} className="inline-flex items-center px-2 py-0.5 rounded text-xs font-medium bg-gray-100 text-gray-800">
                                <Tag className="w-3 h-3 mr-1" />
                                {tag}
                              </span>
                            ))}
                          </div>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${getTypeColor(file.typeCode)}`}>
                        {file.type}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-sm text-gray-900">{file.identificationNumber}</td>
                    <td className="px-6 py-4 text-sm text-gray-900">{file.primaryContact}</td>
                    <td className="px-6 py-4">
                      <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${
                        file.status === 'Active' ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'
                      }`}>
                        {file.status === 'Active' ? '🟢' : '🔴'} {file.status}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-sm text-gray-900">{file.lastUpdated}</td>
                    <td className="px-6 py-4">
                      <div className="flex items-center space-x-2">
                        <div className="w-16 bg-gray-200 rounded-full h-2">
                          <div 
                            className={`h-2 rounded-full ${getCompletenessColor(file.completenessScore)}`}
                            style={{ width: `${file.completenessScore}%` }}
                          />
                        </div>
                        <span className="text-xs text-gray-600">{file.completenessScore}%</span>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex space-x-2">
                        <button
                          onClick={() => handleOpenPanel('profile', file)}
                          className="text-blue-600 hover:text-blue-800 transition-colors"
                          title="View Profile"
                        >
                          <Eye className="w-4 h-4" />
                        </button>
                        <button
                          className="text-gray-600 hover:text-gray-800 transition-colors"
                          title="Edit"
                        >
                          <Edit className="w-4 h-4" />
                        </button>
                        <button
                          className="text-red-600 hover:text-red-800 transition-colors"
                          title="Delete"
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

          {/* Pagination */}
          <div className="px-6 py-4 border-t border-gray-200 flex items-center justify-between">
            <div className="text-sm text-gray-600">
              Showing {filteredMasterFiles.length === 0 ? 0 : (currentPage - 1) * pageSize + 1}
              {' '}-{' '}
              {Math.min(currentPage * pageSize, filteredMasterFiles.length)}
              {' '}of {filteredMasterFiles.length} records
            </div>
            <div className="flex items-center space-x-1">
              <button
                onClick={() => setCurrentPage(p => Math.max(1, p - 1))}
                disabled={currentPage === 1}
                className="p-2 rounded-lg border border-gray-300 text-gray-600 hover:bg-gray-50 disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              {getPageNumbers().map((page, idx) =>
                typeof page === 'string' ? (
                  <span key={`ellipsis-${idx}`} className="px-2 text-gray-400">...</span>
                ) : (
                  <button
                    key={page}
                    onClick={() => setCurrentPage(page)}
                    className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-colors ${
                      currentPage === page
                        ? 'bg-blue-600 text-white'
                        : 'text-gray-600 hover:bg-gray-100'
                    }`}
                  >
                    {page}
                  </button>
                )
              )}
              <button
                onClick={() => setCurrentPage(p => Math.min(totalPages, p + 1))}
                disabled={currentPage === totalPages}
                className="p-2 rounded-lg border border-gray-300 text-gray-600 hover:bg-gray-50 disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Create Master File Slide-in Panel */}
      {showSlidePanel && panelType === 'create' && (
        <div className="fixed inset-0 bg-black bg-opacity-50 z-50">
          <div className="absolute right-0 top-0 h-full w-full max-w-3xl bg-white shadow-xl">
            <div className="flex flex-col h-full">
              {/* Header */}
              <div className="flex items-center justify-between p-6 border-b border-gray-200">
                <h3 className="text-lg font-semibold text-gray-900">Create New Master File</h3>
                <button
                  onClick={() => setShowSlidePanel(false)}
                  className="p-2 text-gray-400 hover:text-gray-600"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Content */}
              <div className="flex-1 overflow-auto p-6">
                {/* Step 1: Search & Duplicate Check */}
                {slideStep === 1 && (
                  <div className="space-y-6">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Search by name, registration number, or identifier...
                      </label>
                      <div className="relative">
                        <Search className="w-5 h-5 text-gray-400 absolute left-3 top-1/2 transform -translate-y-1/2" />
                        <input
                          type="text"
                          value={formData.fullName}
                          onChange={(e) => {
                            handleFormChange('fullName', e.target.value);
                            handleSearchDuplicates(e.target.value);
                          }}
                          placeholder="Enter name or identifier..."
                          className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                        />
                      </div>
                    </div>

                    {/* Duplicate Alerts */}
                    {showDuplicateAlert && duplicateMatches.length > 0 && (
                      <div className="space-y-3">
                        {duplicateMatches.some(match => match.confidence === 'High') && (
                          <div className="bg-red-50 border border-red-200 rounded-lg p-4">
                            <div className="flex items-center">
                              <AlertTriangle className="w-5 h-5 text-red-600 mr-2" />
                              <span className="font-medium text-red-800">⚠️ Potential duplicate found</span>
                            </div>
                            <div className="mt-2 space-y-2">
                              {duplicateMatches.filter(match => match.confidence === 'High').map((match) => (
                                <div key={match.id} className="flex items-center justify-between bg-white p-3 rounded border">
                                  <div>
                                    <p className="font-medium text-gray-900">{match.name}</p>
                                    <p className="text-sm text-gray-600">{match.type} • {match.jurisdiction}</p>
                                  </div>
                                  <button
                                    className="text-blue-600 hover:text-blue-800 text-sm"
                                    onClick={() => {
                                      setShowSlidePanel(false);
                                      onSectionChange('master-file-detail', match.code);
                                    }}
                                  >
                                    View Existing
                                  </button>
                                </div>
                              ))}
                            </div>
                          </div>
                        )}

                        {duplicateMatches.some(match => match.confidence === 'Medium') && (
                          <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
                            <div className="flex items-center">
                              <AlertTriangle className="w-5 h-5 text-yellow-600 mr-2" />
                              <span className="font-medium text-yellow-800">ℹ️ Similar records exist</span>
                            </div>
                            <p className="text-sm text-yellow-700 mt-1">Please review before creating.</p>
                          </div>
                        )}
                      </div>
                    )}

                    <button
                      onClick={() => setSlideStep(2)}
                      className={`w-full px-4 py-2 rounded-lg transition-colors ${
                        hasSearched
                          ? 'bg-blue-600 text-white hover:bg-blue-700'
                          : 'bg-gray-200 text-gray-400 cursor-not-allowed'
                      }`}
                      disabled={!hasSearched}
                    >
                      Continue Creating New Record
                    </button>
                  </div>
                )}

                {/* Step 2: Basic Information Form */}
                {slideStep === 2 && (
                  <div className="space-y-6">
                    <div>
                      <h4 className="text-md font-semibold text-gray-900 mb-4">Core Identity</h4>
                      <div className="space-y-4">
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">Master File Type *</label>
                          <select
                            value={formData.type}
                            onChange={(e) => {
                              handleFormChange('type', e.target.value);
                              setValidationErrors(prev => ({ ...prev, type: '' }));
                            }}
                            className={`w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 ${validationErrors.type ? 'border-red-400' : 'border-gray-300'}`}
                          >
                            <option value="">Select type</option>
                            {typeOptions.map(opt => (
                              <option key={opt.id} value={opt.name}>{opt.name}</option>
                            ))}
                          </select>
                          {validationErrors.type && <p className="text-xs text-red-500 mt-1">{validationErrors.type}</p>}
                        </div>

                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">Full Name *</label>
                          <input
                            type="text"
                            value={formData.fullName}
                            onChange={(e) => {
                              handleFormChange('fullName', e.target.value);
                              setValidationErrors(prev => ({ ...prev, fullName: '' }));
                            }}
                            className={`w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 ${validationErrors.fullName ? 'border-red-400' : 'border-gray-300'}`}
                          />
                          {validationErrors.fullName && <p className="text-xs text-red-500 mt-1">{validationErrors.fullName}</p>}
                        </div>

                        {formData.type === 'Individual' && (
                          <div className="grid grid-cols-2 gap-4">
                            <div>
                              <label className="block text-sm font-medium text-gray-700 mb-2">First Name</label>
                              <input
                                type="text"
                                value={formData.firstName}
                                onChange={(e) => handleFormChange('firstName', e.target.value)}
                                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                              />
                            </div>
                            <div>
                              <label className="block text-sm font-medium text-gray-700 mb-2">Last Name</label>
                              <input
                                type="text"
                                value={formData.lastName}
                                onChange={(e) => handleFormChange('lastName', e.target.value)}
                                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                              />
                            </div>
                          </div>
                        )}

                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">Chinese Name</label>
                          <input
                            type="text"
                            value={formData.chineseName}
                            onChange={(e) => handleFormChange('chineseName', e.target.value)}
                            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                          />
                        </div>

                        <div className="grid grid-cols-2 gap-4">
                          <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">Identification Number</label>
                            <input
                              type="text"
                              value={formData.identificationNumber}
                              onChange={(e) => handleFormChange('identificationNumber', e.target.value)}
                              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                            />
                          </div>
                          <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">Jurisdiction / Country</label>
                            <select
                              value={formData.jurisdiction}
                              onChange={(e) => handleFormChange('jurisdiction', e.target.value)}
                              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                            >
                              <option value="">Select jurisdiction</option>
                              {jurisdictionOptions.map(opt => (
                                <option key={opt.id} value={opt.name}>{opt.name}</option>
                              ))}
                            </select>
                          </div>
                        </div>

                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">Status</label>
                          <select
                            value={formData.status}
                            onChange={(e) => handleFormChange('status', e.target.value)}
                            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                          >
                            {statusOptions.map(opt => (
                              <option key={opt.id} value={opt.name}>{opt.name}</option>
                            ))}
                            {statusOptions.length === 0 && (
                              <>
                                <option value="Active">Active</option>
                                <option value="Inactive">Inactive</option>
                              </>
                            )}
                          </select>
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {/* Step 3: Address Management */}
                {slideStep === 3 && (
                  <div className="space-y-6">
                    <div>
                      <h4 className="text-md font-semibold text-gray-900 mb-4">Addresses</h4>
                      
                      {formData.addresses.length > 0 && (
                        <div className="space-y-3 mb-4">
                          {formData.addresses.map((address, index) => (
                            <div key={index} className="border border-gray-200 rounded-lg p-4">
                              <div className="flex items-start justify-between">
                                <div>
                                  <p className="font-medium text-gray-900">{address.type}</p>
                                  <p className="text-sm text-gray-600">
                                    {address.addressLine1}
                                    {address.addressLine2 && `, ${address.addressLine2}`}
                                    <br />
                                    {address.city}, {address.state} {address.postalCode}
                                    <br />
                                    {address.country}
                                  </p>
                                  <p className="text-xs text-gray-500 mt-1">Effective: {address.effectiveDate}</p>
                                </div>
                                <button
                                  onClick={() => {
                                    setFormData(prev => ({
                                      ...prev,
                                      addresses: prev.addresses.filter((_: any, i: number) => i !== index)
                                    }));
                                  }}
                                  className="text-red-600 hover:text-red-800"
                                >
                                  <X className="w-4 h-4" />
                                </button>
                              </div>
                            </div>
                          ))}
                        </div>
                      )}

                      <button
                        onClick={() => {
                          setSelectedExistingAddressId(null);
                          setSearchResults('');
                          setAddressFormData({
                            addressLine1: '',
                            addressLine2: '',
                            city: '',
                            state: '',
                            postalCode: '',
                            country: '',
                            type: '',
                            effectiveDate: new Date().toISOString().split('T')[0],
                            remarks: ''
                          });
                          setShowAddressModal(true);
                        }}
                        className="w-full p-4 border-2 border-dashed border-gray-300 rounded-lg text-gray-600 hover:border-blue-400 hover:text-blue-600 transition-colors"
                      >
                        <Plus className="w-5 h-5 mx-auto mb-2" />
                        Link Address
                      </button>
                    </div>
                  </div>
                )}

                {/* Step 4: Contact Information */}
                {slideStep === 4 && (
                  <div className="space-y-6">
                    <div>
                      <h4 className="text-md font-semibold text-gray-900 mb-4">Contact Details</h4>
                      
                      {/* Phone Numbers */}
                      <div className="mb-6">
                        <label className="block text-sm font-medium text-gray-700 mb-2">Phone Numbers</label>
                        {formData.contacts.phones.map((phone, index) => (
                          <div key={index} className="grid grid-cols-3 gap-2 mb-2">
                            <select
                              value={phone.type}
                              onChange={(e) => handleContactChange('phones', index, 'type', e.target.value)}
                              className="px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                            >
                              <option value="">Type</option>
                              <option value="Mobile">Mobile</option>
                              <option value="Office">Office</option>
                              <option value="Home">Home</option>
                              <option value="Fax">Fax</option>
                            </select>
                            <input
                              type="text"
                              placeholder="Phone number"
                              value={phone.number}
                              onChange={(e) => handleContactChange('phones', index, 'number', e.target.value)}
                              className="px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                            />
                            <input
                              type="text"
                              placeholder="Notes"
                              value={phone.notes}
                              onChange={(e) => handleContactChange('phones', index, 'notes', e.target.value)}
                              className="px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                            />
                          </div>
                        ))}
                        <button
                          onClick={() => addContactField('phones')}
                          className="text-blue-600 hover:text-blue-800 text-sm"
                        >
                          + Add Phone Number
                        </button>
                      </div>

                      {/* Email Addresses */}
                      <div className="mb-6">
                        <label className="block text-sm font-medium text-gray-700 mb-2">Email Addresses</label>
                        {formData.contacts.emails.map((email, index) => (
                          <div key={index} className="grid grid-cols-2 gap-2 mb-2">
                            <select
                              value={email.type}
                              onChange={(e) => handleContactChange('emails', index, 'type', e.target.value)}
                              className="px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                            >
                              <option value="">Type</option>
                              <option value="Primary">Primary</option>
                              <option value="Work">Work</option>
                              <option value="Personal">Personal</option>
                            </select>
                            <input
                              type="email"
                              placeholder="Email address"
                              value={email.email}
                              onChange={(e) => handleContactChange('emails', index, 'email', e.target.value)}
                              className="px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                            />
                          </div>
                        ))}
                        <button
                          onClick={() => addContactField('emails')}
                          className="text-blue-600 hover:text-blue-800 text-sm"
                        >
                          + Add Email Address
                        </button>
                      </div>

                      {/* Website */}
                      <div className="mb-6">
                        <label className="block text-sm font-medium text-gray-700 mb-2">Website</label>
                        <input
                          type="url"
                          value={formData.contacts.website}
                          onChange={(e) => handleContactChange('website', 0, '', e.target.value)}
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                          placeholder="https://example.com"
                        />
                      </div>

                      {/* Notes */}
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Notes</label>
                        <textarea
                          value={formData.contacts.notes}
                          onChange={(e) => handleContactChange('notes', 0, '', e.target.value)}
                          rows={3}
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                          placeholder="Additional contact information or notes..."
                        />
                      </div>
                    </div>
                  </div>
                )}

                {/* Step 5: Additional Categorization */}
                {slideStep === 5 && (
                  <div className="space-y-6">
                    <div>
                      <h4 className="text-md font-semibold text-gray-900 mb-4">Categorization</h4>
                      
                      <div className="space-y-4">
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">Tags</label>
                          <input
                            type="text"
                            placeholder="Enter tags separated by commas (e.g., VIP, Supplier, HighRisk)"
                            value={formData.tags.join(', ')}
                            onChange={(e) => handleFormChange('tags', e.target.value.split(',').map(t => t.trim()).filter(Boolean))}
                            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                          />
                          <p className="text-xs text-gray-500 mt-1">
                            Common tags: #VIP, #Supplier, #HighRisk, #KYC-Expired, #Bank, #Client
                          </p>
                        </div>

                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">Assigned Client/Project</label>
                          <select
                            value={formData.assignedGroup}
                            onChange={(e) => handleFormChange('assignedGroup', e.target.value)}
                            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                          >
                            <option value="">Select client or project</option>
                            <option value="TechCorp Group">TechCorp Group</option>
                            <option value="Financial Services">Financial Services</option>
                            <option value="Real Estate">Real Estate</option>
                            <option value="Investment Funds">Investment Funds</option>
                          </select>
                        </div>
                      </div>
                    </div>

                    {/* Completion Indicator */}
                    <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                      <h5 className="font-medium text-blue-800 mb-2">Sections Completed: 5/5</h5>
                      <div className="w-full bg-blue-200 rounded-full h-2">
                        <div className="bg-blue-600 h-2 rounded-full" style={{ width: '100%' }} />
                      </div>
                      <p className="text-sm text-blue-700 mt-2">All required sections completed. Ready to save.</p>
                    </div>
                  </div>
                )}
              </div>

              {/* Footer */}
              <div className="border-t border-gray-200 p-6">
                <div className="flex justify-between">
                  {slideStep > 1 && (
                    <button
                      onClick={() => setSlideStep(slideStep - 1)}
                      className="flex items-center space-x-2 px-4 py-2 text-gray-600 border border-gray-300 rounded-lg hover:bg-gray-50"
                    >
                      <ChevronLeft className="w-4 h-4" />
                      <span>Back</span>
                    </button>
                  )}
                  <div className="ml-auto flex space-x-3">
                    <button
                      onClick={() => setShowSlidePanel(false)}
                      className="px-4 py-2 text-gray-600 border border-gray-300 rounded-lg hover:bg-gray-50"
                    >
                      Cancel
                    </button>
                    {slideStep < 5 ? (
                      <button
                        onClick={() => setSlideStep(slideStep + 1)}
                        className="flex items-center space-x-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
                      >
                        <span>Next</span>
                        <ChevronRight className="w-4 h-4" />
                      </button>
                    ) : (
                      <div className="flex space-x-2">
                        <button
                          onClick={handleSave}
                          disabled={saving}
                          className="flex items-center space-x-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:bg-gray-400 disabled:cursor-not-allowed"
                        >
                          {saving && <Loader2 className="w-4 h-4 animate-spin" />}
                          <span>{saving ? 'Saving...' : 'Save Master File'}</span>
                        </button>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Address Modal */}
      {showAddressModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-60">
          <div className="bg-white rounded-lg shadow-xl max-w-2xl w-full mx-4 max-h-[90vh] overflow-hidden">
            <div className="flex items-center justify-between p-6 border-b border-gray-200">
              <h3 className="text-lg font-semibold text-gray-900">Address Search & Link</h3>
              <button
                onClick={() => setShowAddressModal(false)}
                className="p-2 text-gray-400 hover:text-gray-600"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            
            <div className="p-6 max-h-96 overflow-auto">
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Search existing address cards</label>
                  <div className="relative">
                    <Search className="w-5 h-5 text-gray-400 absolute left-3 top-1/2 transform -translate-y-1/2" />
                    <input
                      type="text"
                      value={searchResults}
                      onChange={(e) => handleAddressSearch(e.target.value)}
                      placeholder="Search addresses..."
                      className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  {filteredAddresses.map((address) => (
                    <div
                      key={address.id}
                      onClick={() => handleSelectAddress(address)}
                      className="p-3 border border-gray-200 rounded-lg cursor-pointer hover:border-blue-400 hover:bg-blue-50"
                    >
                      <p className="text-sm text-gray-900">{address.address}</p>
                    </div>
                  ))}
                </div>

                <div className="border-t pt-4">
                  <h4 className="font-medium text-gray-900 mb-3">Or Create New Address Card</h4>
                  <div className="space-y-3">
                    <div className="grid grid-cols-2 gap-3">
                      <input
                        type="text"
                        placeholder="Address Line 1"
                        value={addressFormData.addressLine1}
                        onChange={(e) => { setSelectedExistingAddressId(null); setAddressFormData(prev => ({ ...prev, addressLine1: e.target.value })); }}
                        className="px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                      />
                      <input
                        type="text"
                        placeholder="Address Line 2"
                        value={addressFormData.addressLine2}
                        onChange={(e) => { setSelectedExistingAddressId(null); setAddressFormData(prev => ({ ...prev, addressLine2: e.target.value })); }}
                        className="px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                      />
                    </div>
                    <div className="grid grid-cols-3 gap-3">
                      <input
                        type="text"
                        placeholder="City"
                        value={addressFormData.city}
                        onChange={(e) => { setSelectedExistingAddressId(null); setAddressFormData(prev => ({ ...prev, city: e.target.value })); }}
                        className="px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                      />
                      <input
                        type="text"
                        placeholder="State"
                        value={addressFormData.state}
                        onChange={(e) => { setSelectedExistingAddressId(null); setAddressFormData(prev => ({ ...prev, state: e.target.value })); }}
                        className="px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                      />
                      <input
                        type="text"
                        placeholder="Postal Code"
                        value={addressFormData.postalCode}
                        onChange={(e) => { setSelectedExistingAddressId(null); setAddressFormData(prev => ({ ...prev, postalCode: e.target.value })); }}
                        className="px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                      />
                    </div>
                    <select
                      value={addressFormData.country}
                      onChange={(e) => { setSelectedExistingAddressId(null); setAddressFormData(prev => ({ ...prev, country: e.target.value })); }}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    >
                      <option value="">Select Country</option>
                      {jurisdictionOptions.map(opt => (
                        <option key={opt.id} value={opt.name}>{opt.name}</option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="border-t pt-4">
                  <h4 className="font-medium text-gray-900 mb-3">Post-Selection Fields</h4>
                  <div className="space-y-3">
                    <select
                      value={addressFormData.type}
                      onChange={(e) => setAddressFormData(prev => ({ ...prev, type: e.target.value }))}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    >
                      <option value="">Address Type</option>
                      <option value="Registered Office">Registered Office</option>
                      <option value="Headquarters">Headquarters</option>
                      <option value="Mailing Address">Mailing Address</option>
                      <option value="Branch Office">Branch Office</option>
                    </select>
                    <input
                      type="date"
                      value={addressFormData.effectiveDate}
                      onChange={(e) => setAddressFormData(prev => ({ ...prev, effectiveDate: e.target.value }))}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                    <textarea
                      placeholder="Remarks"
                      value={addressFormData.remarks}
                      onChange={(e) => setAddressFormData(prev => ({ ...prev, remarks: e.target.value }))}
                      rows={2}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                  </div>
                </div>
              </div>
            </div>

            <div className="border-t border-gray-200 p-6">
              <div className="flex justify-end space-x-3">
                <button
                  onClick={() => setShowAddressModal(false)}
                  className="px-4 py-2 text-gray-600 border border-gray-300 rounded-lg hover:bg-gray-50"
                >
                  Cancel
                </button>
                <button
                  onClick={handleSaveAddress}
                  className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
                >
                  Save & Select
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Quick Profile Slide-in Panel */}
      {showProfilePanel && panelType === 'profile' && selectedRecord && (
        <div className="fixed inset-0 bg-black bg-opacity-50 z-50">
          <div className="absolute right-0 top-0 h-full w-full max-w-2xl bg-white shadow-xl">
            <div className="flex flex-col h-full">
              {/* Header */}
              <div className="flex items-center justify-between p-6 border-b border-gray-200">
                <h3 className="text-lg font-semibold text-gray-900">Profile - {selectedRecord.name}</h3>
                <button
                  onClick={() => setShowProfilePanel(false)}
                  className="p-2 text-gray-400 hover:text-gray-600"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Content */}
              <div className="flex-1 overflow-auto p-6">
                {/* Summary Card */}
                <div className="bg-gray-50 rounded-lg p-6 mb-6">
                  <div className="flex items-start space-x-4">
                    <div className={`p-3 rounded-full ${getTypeColor(selectedRecord.typeCode || selectedRecord.type)}`}>
                      {getTypeIcon(selectedRecord.typeCode || selectedRecord.type)}
                    </div>
                    <div className="flex-1">
                      <h4 className="text-lg font-semibold text-gray-900">{selectedRecord.name}</h4>
                      <div className="flex items-center space-x-4 mt-2 text-sm text-gray-600">
                        <span>{selectedRecord.type}</span>
                        <span>•</span>
                        <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                          selectedRecord.status === 'Active' ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'
                        }`}>
                          {selectedRecord.status}
                        </span>
                      </div>
                      <div className="mt-2 text-sm text-gray-600">
                        <p>ID: {selectedRecord.identificationNumber}</p>
                        <p>Contact: {selectedRecord.primaryContact}</p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Contact Details */}
                <div className="mb-6">
                  <h5 className="font-medium text-gray-900 mb-3">Contact Details</h5>
                  <div className="space-y-3">
                    <div className="flex items-center space-x-3">
                      <MapPin className="w-4 h-4 text-gray-400" />
                      <span className="text-sm text-gray-600">123 Marina Bay Street, Singapore 018936</span>
                    </div>
                    <div className="flex items-center space-x-3">
                      <Phone className="w-4 h-4 text-gray-400" />
                      <span className="text-sm text-gray-600">+65 6123 4567</span>
                    </div>
                    <div className="flex items-center space-x-3">
                      <Mail className="w-4 h-4 text-gray-400" />
                      <span className="text-sm text-gray-600">{selectedRecord.primaryContact}</span>
                    </div>
                    <div className="flex items-center space-x-3">
                      <Globe className="w-4 h-4 text-gray-400" />
                      <span className="text-sm text-gray-600">www.example.com</span>
                    </div>
                  </div>
                </div>

                {/* Linked Entities Section */}
                <div className="mb-6">
                  <h5 className="font-medium text-gray-900 mb-3">Linked Entities</h5>
                  <div className="space-y-3">
                    {selectedRecord.linkedEntities.map((entity: string, index: number) => (
                      <div key={index} className="flex items-center justify-between p-3 bg-blue-50 rounded-lg">
                        <div className="flex items-center space-x-3">
                          <Link className="w-4 h-4 text-blue-600" />
                          <div>
                            <p className="text-sm font-medium text-blue-900">{entity}</p>
                            <p className="text-xs text-blue-700">
                              {selectedRecord.type === 'Individual' ? 'Director of' : 
                               selectedRecord.type === 'Company' ? 'Service provider for' : 'Related to'}
                            </p>
                          </div>
                        </div>
                        <ChevronRight className="w-4 h-4 text-blue-600" />
                      </div>
                    ))}
                  </div>
                </div>

                {/* Tags */}
                <div>
                  <h5 className="font-medium text-gray-900 mb-3">Tags</h5>
                  <div className="flex flex-wrap gap-2">
                    {selectedRecord.tags.map((tag: string, index: number) => (
                      <span key={index} className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-gray-100 text-gray-800">
                        <Tag className="w-3 h-3 mr-1" />
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Footer */}
              <div className="border-t border-gray-200 p-6">
                <div className="flex justify-end space-x-3">
                  <button className="px-4 py-2 text-gray-600 border border-gray-300 rounded-lg hover:bg-gray-50">
                    Edit Profile
                  </button>
                  <button
                    onClick={() => onSectionChange('master-file-detail', selectedRecord.code)}
                    className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
                  >
                    View Full Details
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default MasterFiles;