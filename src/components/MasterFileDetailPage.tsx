import React, { useState, useEffect } from 'react';
import {
  ArrowLeft,
  Bell,
  Clock,
  FileText,
  Users,
  AlertTriangle,
  CheckCircle,
  Edit,
  MessageSquare,
  Network,
  User,
  MapPin,
  Globe,
  ChevronRight,
  Building2,
  Phone,
  Shield,
  TrendingUp
} from 'lucide-react';
import { masterfileService, type MasterFile, type Relation } from '../services/masterfileService';
import { supabase } from '../lib/supabaseClient';
import MasterFileDetailGeneral from './MasterFileDetailGeneral';
import MasterFileDetailAddresses from './MasterFileDetailAddresses';
import MasterFileDetailContacts from './MasterFileDetailContacts';
import MasterFileDetailRelations from './MasterFileDetailRelations';
import MasterFileDetailCompliance from './MasterFileDetailCompliance';
import MasterFileDetailAEOI from './MasterFileDetailAEOI';

interface MasterFileDetailPageProps {
  masterFileId: number | string;
  onBack: () => void;
}

const MasterFileDetailPage: React.FC<MasterFileDetailPageProps> = ({ masterFileId, onBack }) => {
  const [activeSubSection, setActiveSubSection] = useState('dashboard');
  const [masterFile, setMasterFile] = useState<MasterFile | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [addresses, setAddresses] = useState<any[]>([]);
  const [contacts, setContacts] = useState<any[]>([]);
  const [contactTypes, setContactTypes] = useState<any[]>([]);
  const [relations, setRelations] = useState<any[]>([]);
  const [identityDetails, setIdentityDetails] = useState<any[]>([]);
  const [newNote, setNewNote] = useState('');
  const [notes, setNotes] = useState<{ text: string; time: string }[]>([]);

  // Fetch master file data from database
  useEffect(() => {
    const fetchMasterFile = async () => {
      try {
        setLoading(true);
        setError(null);
        const data = typeof masterFileId === 'string'
          ? await masterfileService.getMasterFileByCode(masterFileId)
          : await masterfileService.getMasterFileById(masterFileId.toString());

        setMasterFile(data);
      } catch (err) {
        console.error('Error fetching master file:', err);
        setError(err instanceof Error ? err.message : 'Failed to load master file');
      } finally {
        setLoading(false);
      }
    };

    if (masterFileId) {
      fetchMasterFile();
    }
  }, [masterFileId]);

  // Fetch addresses for dashboard
  useEffect(() => {
    const fetchAddresses = async () => {
      if (!masterFile?.id) return;

      try {
        const data = await masterfileService.getMasterFileAddresses(masterFile.id);
        setAddresses(data || []);
      } catch (err) {
        console.error('Error fetching addresses:', err);
      }
    };

    fetchAddresses();
  }, [masterFile?.id]);

  // Fetch contact types for display
  useEffect(() => {
    const fetchContactTypes = async () => {
      try {
        const types = await masterfileService.getLookupValues('LvContact');
        setContactTypes(types || []);
      } catch (err) {
        console.error('Error fetching contact types:', err);
      }
    };

    fetchContactTypes();
  }, []);

  // Fetch contacts for dashboard
  useEffect(() => {
    const fetchContacts = async () => {
      if (!masterFile?.id) return;

      try {
        const data = await masterfileService.getContacts(masterFile.id);
        setContacts(data || []);
      } catch (err) {
        console.error('Error fetching contacts:', err);
      }
    };

    fetchContacts();
  }, [masterFile?.id]);

  useEffect(() => {
    const fetchRelations = async () => {
      if (!masterFile?.id) return;
      try {
        const { data } = await supabase
          .from('relations')
          .select(`
            *,
            from_masterfile:from_entity_id(id, code, full_legal_name, master_file_type),
            to_masterfile:to_entity_id(id, code, full_legal_name, master_file_type),
            relationship_type:relationship_types(id, type_code, description, class)
          `)
          .or(`from_entity_id.eq.${masterFile.id},to_entity_id.eq.${masterFile.id}`)
          .eq('is_active', true)
          .order('effective_date', { ascending: false });
        setRelations(data || []);
      } catch (err) {
        console.error('Error fetching relations:', err);
      }
    };

    const fetchIdentityDetails = async () => {
      if (!masterFile?.id) return;
      try {
        const entityType = masterFile.master_file_type_lookup?.code === 'I' ? 'individual' : 'non-individual';
        const data = await masterfileService.getIdentityDetails(entityType, masterFile.id);
        setIdentityDetails(data || []);
      } catch (err) {
        console.error('Error fetching identity details:', err);
      }
    };

    fetchRelations();
    fetchIdentityDetails();
  }, [masterFile?.id]);

  // Helper function to get contact type name
  const getContactTypeName = (code: string): string => {
    const contactType = contactTypes.find((ct: any) => ct.code === code);
    return contactType ? contactType.name : code;
  };

  if (loading) {
    return (
      <div className="p-8 bg-gray-50 min-h-full">
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-8 text-center">
          <p className="text-gray-600">Loading master file...</p>
        </div>
      </div>
    );
  }

  if (error || !masterFile) {
    return (
      <div className="p-8 bg-gray-50 min-h-full">
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-8 text-center">
          <p className="text-red-600">{error || 'Master file not found'}</p>
          <button
            onClick={onBack}
            className="mt-4 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
          >
            Back to Master Files
          </button>
        </div>
      </div>
    );
  }

  const getStatusColor = (status: string) => {
    switch (status.toLowerCase()) {
      case 'active': return 'bg-green-100 text-green-800 border-green-200';
      case 'inactive': return 'bg-red-100 text-red-800 border-red-200';
      case 'pending': return 'bg-yellow-100 text-yellow-800 border-yellow-200';
      default: return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  const getTypeIcon = (typeCode?: string) => {
    if (!typeCode) return <FileText className="w-4 h-4" />;
    switch (typeCode.toUpperCase()) {
      case 'C': return <Building2 className="w-4 h-4" />;
      case 'I': return <User className="w-4 h-4" />;
      case 'T': return <Shield className="w-4 h-4" />;
      default: return <FileText className="w-4 h-4" />;
    }
  };

  const handleAddNote = () => {
    if (newNote.trim()) {
      setNotes(prev => [{ text: newNote.trim(), time: 'Just now' }, ...prev]);
      setNewNote('');
    }
  };

  const getLinkedEntities = () => {
    return relations.map(rel => {
      const isFrom = rel.from_entity_id === masterFile?.id;
      const linked = isFrom ? rel.to_masterfile : rel.from_masterfile;
      return {
        id: linked?.id,
        code: linked?.code,
        name: linked?.full_legal_name || 'Unknown',
        relationship: rel.relationship_type?.description || 'Related',
        type: linked?.master_file_type || 'Entity'
      };
    });
  };

  const getExpiringDocuments = () => {
    const now = new Date();
    const in90Days = new Date(now.getTime() + 90 * 24 * 60 * 60 * 1000);
    return identityDetails.filter((d: any) =>
      d.expiry_date && new Date(d.expiry_date) <= in90Days
    );
  };

  const subSections = [
    { id: 'dashboard', label: 'Dashboard' },
    { id: 'general', label: 'General' },
    { id: 'addresses', label: 'Addresses' },
    { id: 'contacts', label: 'Contacts' },
    { id: 'relations', label: 'Relations' },
    { id: 'compliance', label: 'Compliance' },
    { id: 'aeoi', label: 'AEOI' },
  ];

  const renderSubSectionContent = () => {
    if (activeSubSection === 'dashboard') {
      const activeAddresses = addresses.filter(a => a.is_active);
      const activeContacts = contacts.filter(c => c.is_active);
      const linkedEntities = getLinkedEntities();
      const expiringDocs = getExpiringDocuments();

      return (
        <div className="space-y-8">
          {/* Header Band */}
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-6">
                <div className="flex items-center space-x-3">
                  <div className="p-2 bg-blue-100 rounded-lg">
                    {getTypeIcon(masterFile.master_file_type_lookup?.code)}
                  </div>
                  <div>
                    <h2 className="text-2xl font-bold text-gray-900">
                      {masterFile.full_legal_name}
                    </h2>
                    <div className="flex items-center space-x-4 mt-2">
                      <div className="flex items-center text-gray-600">
                        <Globe className="w-4 h-4 mr-2" />
                        <span>{masterFile.jurisdiction_lookup?.name || 'Unknown'} - {masterFile.master_file_type_lookup?.name || 'Unknown'}</span>
                      </div>
                      <span className={`px-3 py-1 rounded-full text-sm font-medium border ${getStatusColor(masterFile.status_lookup?.name || 'Unknown')}`}>
                        {masterFile.status_lookup?.name || 'Unknown'}
                      </span>
                      <div className="flex items-center space-x-1">
                        {(masterFile.tags || []).map((tag, index) => (
                          <span key={index} className="px-2 py-1 bg-blue-100 text-blue-800 text-xs rounded-full">
                            #{tag}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="flex space-x-3">
                <button
                  onClick={() => setActiveSubSection('general')}
                  className="flex items-center space-x-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                >
                  <Edit className="w-4 h-4" />
                  <span>Edit General</span>
                </button>
                <button
                  onClick={() => setActiveSubSection('compliance')}
                  className="flex items-center space-x-2 px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors"
                >
                  <Shield className="w-4 h-4" />
                  <span>Compliance</span>
                </button>
              </div>
            </div>
          </div>

          {/* Section 1: At-a-Glance Summary */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Master File Stats */}
            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Master File Statistics</h3>
              <div className="space-y-3">
                <div className="flex items-center">
                  <FileText className="w-4 h-4 text-gray-400 mr-3" />
                  <div>
                    <p className="text-sm text-gray-600">Identification Number</p>
                    <p className="font-medium">{masterFile.business_registration_number || 'N/A'}</p>
                  </div>
                </div>
                <div className="flex items-center">
                  <Clock className="w-4 h-4 text-gray-400 mr-3" />
                  <div>
                    <p className="text-sm text-gray-600">Last Updated</p>
                    <p className="font-medium">{masterFile.updated_at ? new Date(masterFile.updated_at).toLocaleDateString('en-GB') : 'N/A'}</p>
                  </div>
                </div>
                <div className="flex items-start">
                  <TrendingUp className="w-4 h-4 text-gray-400 mr-3 mt-1" />
                  <div>
                    <p className="text-sm text-gray-600">Data Completeness</p>
                    <div className="flex items-center space-x-2 mt-1">
                      <div className="flex-1 bg-gray-200 rounded-full h-2">
                        <div
                          className="bg-green-500 h-2 rounded-full"
                          style={{ width: `${masterFile.data_completeness_score || 0}%` }}
                        ></div>
                      </div>
                      <span className="text-sm font-medium text-gray-900">{masterFile.data_completeness_score || 0}%</span>
                    </div>
                  </div>
                </div>
                <div className="flex items-start">
                  <Users className="w-4 h-4 text-gray-400 mr-3 mt-1" />
                  <div>
                    <p className="text-sm text-gray-600">Active Relations</p>
                    <p className="font-medium">{relations.length}</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Quick Access Overview */}
            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Quick Access</h3>
              <div className="space-y-4">
                <div>
                  <p className="text-sm text-gray-600 mb-2">Addresses ({activeAddresses.length})</p>
                  <div className="space-y-1">
                    {activeAddresses.slice(0, 2).map((address, index) => (
                      <button key={index} className="text-sm text-left w-full" onClick={() => setActiveSubSection('addresses')}>
                        <span className="font-medium text-blue-600 hover:text-blue-800 cursor-pointer">
                          {address.address_type}
                        </span>
                        <p className="text-gray-600 text-xs">
                          {address.address_card?.address_line_1 || 'N/A'}
                        </p>
                      </button>
                    ))}
                    {activeAddresses.length === 0 && (
                      <p className="text-xs text-gray-500">No addresses linked</p>
                    )}
                    {activeAddresses.length > 0 && (
                      <button
                        onClick={() => setActiveSubSection('addresses')}
                        className="text-xs text-blue-600 hover:text-blue-800 font-medium mt-1"
                      >
                        View all addresses →
                      </button>
                    )}
                  </div>
                </div>
                <div>
                  <p className="text-sm text-gray-600 mb-2">Contacts ({activeContacts.length})</p>
                  <div className="space-y-1">
                    {activeContacts.sort((a, b) => (b.is_preferred ? 1 : 0) - (a.is_preferred ? 1 : 0)).slice(0, 2).map((contact, index) => (
                      <button key={index} className="text-sm text-left w-full" onClick={() => setActiveSubSection('contacts')}>
                        <span className="font-medium text-blue-600 hover:text-blue-800 cursor-pointer">
                          {getContactTypeName(contact.contact_type)}
                        </span>
                        {contact.is_preferred && (
                          <span className="ml-1 text-xs text-green-600">(Preferred)</span>
                        )}
                        <p className="text-gray-600 text-xs">
                          {contact.contact_value}
                        </p>
                      </button>
                    ))}
                    {activeContacts.length === 0 && (
                      <p className="text-xs text-gray-500">No contacts linked</p>
                    )}
                    {activeContacts.length > 0 && (
                      <button
                        onClick={() => setActiveSubSection('contacts')}
                        className="text-xs text-blue-600 hover:text-blue-800 font-medium mt-1"
                      >
                        View all contacts →
                      </button>
                    )}
                  </div>
                </div>
              </div>
            </div>

            {/* Compliance Summary */}
            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Compliance Summary</h3>
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-600">Identity Documents</span>
                  <span className="text-sm font-semibold">{identityDetails.length}</span>
                </div>
                {expiringDocs.length > 0 && (
                  <div className="bg-amber-50 border border-amber-200 rounded-lg p-3">
                    <div className="flex items-center space-x-2 mb-1">
                      <AlertTriangle className="w-4 h-4 text-amber-600" />
                      <span className="text-sm font-medium text-amber-800">{expiringDocs.length} Expiring/Expired</span>
                    </div>
                    {expiringDocs.slice(0, 2).map((doc: any, i: number) => (
                      <p key={i} className="text-xs text-amber-700 ml-6">
                        {doc.identity_type?.description || 'Document'} - {doc.identity_number}
                      </p>
                    ))}
                  </div>
                )}
                {expiringDocs.length === 0 && identityDetails.length > 0 && (
                  <div className="bg-green-50 border border-green-200 rounded-lg p-3">
                    <div className="flex items-center space-x-2">
                      <CheckCircle className="w-4 h-4 text-green-600" />
                      <span className="text-sm text-green-800">All documents current</span>
                    </div>
                  </div>
                )}
                <button
                  onClick={() => setActiveSubSection('compliance')}
                  className="w-full px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors text-sm"
                >
                  View Compliance Details
                </button>
              </div>
            </div>
          </div>

          {/* Section 2: Core Widgets */}
          <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
            {/* Left Column */}
            <div className="xl:col-span-2 space-y-6">
              {/* Activity & Notes */}
              <div className="bg-white rounded-lg shadow-sm border border-gray-200">
                <div className="p-6 border-b border-gray-200">
                  <h3 className="text-lg font-semibold text-gray-900">Notes</h3>
                </div>
                <div className="p-6">
                  <div className="mb-6">
                    <div className="flex space-x-3">
                      <input
                        type="text"
                        placeholder="Add a quick note..."
                        value={newNote}
                        onChange={(e) => setNewNote(e.target.value)}
                        onKeyDown={(e) => e.key === 'Enter' && handleAddNote()}
                        className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                      />
                      <button
                        onClick={handleAddNote}
                        disabled={!newNote.trim()}
                        className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors disabled:bg-gray-400 disabled:cursor-not-allowed"
                      >
                        Add
                      </button>
                    </div>
                  </div>

                  {notes.length > 0 ? (
                    <div className="space-y-3">
                      {notes.map((note, index) => (
                        <div key={index} className="flex items-start space-x-3 p-3 bg-gray-50 rounded-lg">
                          <div className="p-2 rounded-full bg-blue-100">
                            <MessageSquare className="w-4 h-4 text-blue-600" />
                          </div>
                          <div className="flex-1">
                            <p className="text-sm text-gray-900">{note.text}</p>
                            <p className="text-xs text-gray-500 mt-1">{note.time}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <div className="text-center py-6 text-gray-400">
                      <MessageSquare className="w-8 h-8 mx-auto mb-2" />
                      <p className="text-sm">No notes yet. Add one above.</p>
                    </div>
                  )}

                  {masterFile.notes && (
                    <div className="mt-4 pt-4 border-t border-gray-200">
                      <p className="text-xs font-medium text-gray-500 mb-2">SAVED NOTES</p>
                      <p className="text-sm text-gray-700 whitespace-pre-wrap">{masterFile.notes}</p>
                    </div>
                  )}
                </div>
              </div>

              {/* Record Details Summary */}
              <div className="bg-white rounded-lg shadow-sm border border-gray-200">
                <div className="p-6 border-b border-gray-200">
                  <h3 className="text-lg font-semibold text-gray-900">Record Overview</h3>
                </div>
                <div className="p-6">
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    <button
                      onClick={() => setActiveSubSection('addresses')}
                      className="p-4 bg-gray-50 rounded-lg hover:bg-blue-50 hover:border-blue-200 border border-gray-200 transition-colors text-center group"
                    >
                      <MapPin className="w-6 h-6 text-gray-400 group-hover:text-blue-600 mx-auto mb-2" />
                      <p className="text-2xl font-bold text-gray-900">{activeAddresses.length}</p>
                      <p className="text-xs text-gray-500">Addresses</p>
                    </button>
                    <button
                      onClick={() => setActiveSubSection('contacts')}
                      className="p-4 bg-gray-50 rounded-lg hover:bg-blue-50 hover:border-blue-200 border border-gray-200 transition-colors text-center group"
                    >
                      <Phone className="w-6 h-6 text-gray-400 group-hover:text-blue-600 mx-auto mb-2" />
                      <p className="text-2xl font-bold text-gray-900">{activeContacts.length}</p>
                      <p className="text-xs text-gray-500">Contacts</p>
                    </button>
                    <button
                      onClick={() => setActiveSubSection('relations')}
                      className="p-4 bg-gray-50 rounded-lg hover:bg-blue-50 hover:border-blue-200 border border-gray-200 transition-colors text-center group"
                    >
                      <Users className="w-6 h-6 text-gray-400 group-hover:text-blue-600 mx-auto mb-2" />
                      <p className="text-2xl font-bold text-gray-900">{relations.length}</p>
                      <p className="text-xs text-gray-500">Relations</p>
                    </button>
                    <button
                      onClick={() => setActiveSubSection('compliance')}
                      className="p-4 bg-gray-50 rounded-lg hover:bg-blue-50 hover:border-blue-200 border border-gray-200 transition-colors text-center group"
                    >
                      <Shield className="w-6 h-6 text-gray-400 group-hover:text-blue-600 mx-auto mb-2" />
                      <p className="text-2xl font-bold text-gray-900">{identityDetails.length}</p>
                      <p className="text-xs text-gray-500">ID Documents</p>
                    </button>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Column */}
            <div className="space-y-6">
              {/* Linked Entities (Real Relations) */}
              <div className="bg-white rounded-lg shadow-sm border border-gray-200">
                <div className="p-6 border-b border-gray-200">
                  <div className="flex items-center justify-between">
                    <h3 className="text-lg font-semibold text-gray-900">Linked Entities</h3>
                    <span className="text-sm text-gray-500">{linkedEntities.length}</span>
                  </div>
                </div>
                <div className="p-6">
                  {linkedEntities.length > 0 ? (
                    <div className="space-y-3">
                      {linkedEntities.slice(0, 6).map((entity, index) => (
                        <div
                          key={index}
                          className="flex items-center justify-between p-2 hover:bg-gray-50 rounded cursor-pointer"
                          onClick={() => setActiveSubSection('relations')}
                        >
                          <div>
                            <p className="text-sm font-medium text-blue-600 hover:text-blue-800">
                              {entity.name}
                            </p>
                            <p className="text-xs text-gray-500">{entity.relationship}</p>
                          </div>
                          <ChevronRight className="w-4 h-4 text-gray-400" />
                        </div>
                      ))}
                      {linkedEntities.length > 6 && (
                        <button
                          onClick={() => setActiveSubSection('relations')}
                          className="text-xs text-blue-600 hover:text-blue-800 font-medium"
                        >
                          View all {linkedEntities.length} relations →
                        </button>
                      )}
                    </div>
                  ) : (
                    <div className="text-center py-4 text-gray-400">
                      <Network className="w-8 h-8 mx-auto mb-2" />
                      <p className="text-sm">No linked entities</p>
                      <button
                        onClick={() => setActiveSubSection('relations')}
                        className="mt-2 text-xs text-blue-600 hover:text-blue-800 font-medium"
                      >
                        Add a relation →
                      </button>
                    </div>
                  )}
                </div>
              </div>

              {/* Quick Actions */}
              <div className="bg-white rounded-lg shadow-sm border border-gray-200">
                <div className="p-6 border-b border-gray-200">
                  <h3 className="text-lg font-semibold text-gray-900">Quick Actions</h3>
                </div>
                <div className="p-6 space-y-2">
                  <button
                    onClick={() => setActiveSubSection('general')}
                    className="w-full text-left px-4 py-3 bg-gray-50 rounded-lg hover:bg-blue-50 transition-colors flex items-center space-x-3 group"
                  >
                    <Edit className="w-4 h-4 text-gray-400 group-hover:text-blue-600" />
                    <span className="text-sm text-gray-700 group-hover:text-blue-700">Edit General Information</span>
                  </button>
                  <button
                    onClick={() => setActiveSubSection('addresses')}
                    className="w-full text-left px-4 py-3 bg-gray-50 rounded-lg hover:bg-blue-50 transition-colors flex items-center space-x-3 group"
                  >
                    <MapPin className="w-4 h-4 text-gray-400 group-hover:text-blue-600" />
                    <span className="text-sm text-gray-700 group-hover:text-blue-700">Manage Addresses</span>
                  </button>
                  <button
                    onClick={() => setActiveSubSection('contacts')}
                    className="w-full text-left px-4 py-3 bg-gray-50 rounded-lg hover:bg-blue-50 transition-colors flex items-center space-x-3 group"
                  >
                    <Phone className="w-4 h-4 text-gray-400 group-hover:text-blue-600" />
                    <span className="text-sm text-gray-700 group-hover:text-blue-700">Manage Contacts</span>
                  </button>
                  <button
                    onClick={() => setActiveSubSection('relations')}
                    className="w-full text-left px-4 py-3 bg-gray-50 rounded-lg hover:bg-blue-50 transition-colors flex items-center space-x-3 group"
                  >
                    <Users className="w-4 h-4 text-gray-400 group-hover:text-blue-600" />
                    <span className="text-sm text-gray-700 group-hover:text-blue-700">Manage Relations</span>
                  </button>
                  <button
                    onClick={() => setActiveSubSection('compliance')}
                    className="w-full text-left px-4 py-3 bg-gray-50 rounded-lg hover:bg-blue-50 transition-colors flex items-center space-x-3 group"
                  >
                    <Shield className="w-4 h-4 text-gray-400 group-hover:text-blue-600" />
                    <span className="text-sm text-gray-700 group-hover:text-blue-700">Compliance & Identity</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      );
    }

    if (activeSubSection === 'general') {
      return <MasterFileDetailGeneral masterFileId={masterFileId} />;
    }

    if (activeSubSection === 'addresses') {
      return <MasterFileDetailAddresses masterFileId={masterFile.id} />;
    }

    if (activeSubSection === 'contacts') {
      return <MasterFileDetailContacts masterFileId={masterFile.id} />;
    }

    if (activeSubSection === 'relations') {
      return <MasterFileDetailRelations masterFileId={masterFile.id} />;
    }

    if (activeSubSection === 'compliance') {
      return <MasterFileDetailCompliance masterFileId={masterFile.id} />;
    }

    if (activeSubSection === 'aeoi') {
      return <MasterFileDetailAEOI masterFileId={masterFile.id} />;
    }

    return (
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-8">
        <h3 className="text-xl font-bold text-gray-900 mb-4">
          {activeSubSection.charAt(0).toUpperCase() + activeSubSection.slice(1)}
        </h3>
        <p className="text-gray-600">
          Content for {activeSubSection} will be displayed here.
        </p>
        <div className="mt-6 p-4 bg-gray-50 rounded-lg">
          <p className="text-sm text-gray-500">
            This section will contain detailed information about the {activeSubSection} for {masterFile.name}.
          </p>
        </div>
      </div>
    );
  };

  return (
    <div className="bg-gray-50 min-h-full">
      {/* Dark Top Bar */}
      <div className="bg-slate-700 text-white px-8 py-4 h-16 flex items-center">
        <div className="flex items-center justify-between w-full">
          <div className="flex items-center space-x-4">
            <div>
              <h1 className="text-xl font-semibold">{masterFile.full_legal_name}</h1>
              <p className="text-sm text-gray-300">{masterFile.master_file_type_lookup?.name || 'Unknown'} • {masterFile.jurisdiction_lookup?.name || 'Unknown'}</p>
            </div>
          </div>
          <div className="flex items-center space-x-4">
            <button
              onClick={onBack}
              className="flex items-center space-x-2 px-4 py-2 text-gray-300 hover:text-white hover:bg-slate-600 rounded-lg transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
              <span className="text-sm font-medium">Back to Master Files</span>
            </button>
            <button className="p-2 text-gray-300 hover:text-white hover:bg-slate-600 rounded-lg transition-colors">
              <Bell className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>

      {/* Horizontal Menu - Tab Style */}
      <div className="bg-white border-b border-gray-200">
        <div className="flex flex-wrap">
          {subSections.map((section) => (
            <button
              key={section.id}
              onClick={() => setActiveSubSection(section.id)}
              className={`px-6 py-4 text-sm font-medium transition-colors whitespace-nowrap border-b-2 ${
                activeSubSection === section.id
                  ? 'border-blue-600 text-blue-600 bg-blue-50'
                  : 'border-transparent text-gray-600 hover:text-gray-800 hover:border-gray-300'
              }`}
            >
              {section.label}
            </button>
          ))}
        </div>
      </div>

      {/* Main Content */}
      <div className="p-8">
        {renderSubSectionContent()}
      </div>
    </div>
  );
};

export default MasterFileDetailPage;