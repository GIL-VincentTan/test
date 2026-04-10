import React, { useState, useEffect } from 'react';
import { Plus, Search, CreditCard as Edit, X, ChevronLeft, ChevronRight, Phone, Mail, MessageSquare, Trash2, CheckCircle, XCircle, Globe } from 'lucide-react';
import { masterfileService, type Contact, type ContactType } from '../services/masterfileService';
import { getLookupValuesByTableName, type LookupValue } from '../services/configurationService';
import ConfirmationModal from './shared/ConfirmationModal';
import { useToast } from './shared/ToastContext';

interface MasterFileDetailContactsProps {
  masterFileId: number | string;
}

const MasterFileDetailContacts: React.FC<MasterFileDetailContactsProps> = ({ masterFileId }) => {
  const toast = useToast();
  const [filters, setFilters] = useState({
    status: 'Current',
    search: ''
  });
  const [showSlidePanel, setShowSlidePanel] = useState(false);
  const [panelType, setPanelType] = useState<'add' | 'edit'>('add');
  const [selectedContact, setSelectedContact] = useState<Contact | null>(null);
  const [contactData, setContactData] = useState({
    phoneNumbers: [{ type: 'Mobile', number: '', preferred: false }],
    emailAddresses: [{ type: 'Primary', email: '', preferred: false }],
    otherMethods: [] as { type: string; value: string; preferred: boolean }[],
    notes: '',
    effectiveDate: new Date().toISOString().split('T')[0],
    endDate: ''
  });

  const [contacts, setContacts] = useState<Contact[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);
  const [validationErrors, setValidationErrors] = useState<Record<string, string>>({});
  const [contactTypes, setContactTypes] = useState<LookupValue[]>([]);
  const [showConfirmModal, setShowConfirmModal] = useState(false);
  const [contactToSetPast, setContactToSetPast] = useState<Contact | null>(null);

  useEffect(() => {
    fetchContacts();
    fetchContactTypes();
  }, [masterFileId]);

  const fetchContactTypes = async () => {
    try {
      const types = await getLookupValuesByTableName('LvContact');
      setContactTypes(types);
    } catch (err) {
      console.error('Error fetching contact types:', err);
    }
  };

  const fetchContacts = async () => {
    try {
      setLoading(true);
      setError(null);
      const data = await masterfileService.getContacts(masterFileId.toString());
      setContacts(data || []);
    } catch (err) {
      console.error('Error fetching contacts:', err);
      setError(err instanceof Error ? err.message : 'Failed to load contacts');
    } finally {
      setLoading(false);
    }
  };

  const getContactTypeName = (code: string): string => {
    const contactType = contactTypes.find(ct => ct.code === code);
    return contactType ? contactType.name : code;
  };

  const categorizeContactType = (code: string): 'phone' | 'email' | 'other' => {
    if (code.startsWith('T')) return 'phone';
    if (code.startsWith('E')) return 'email';
    return 'other';
  };

  const getPhoneContactTypes = () => contactTypes.filter(ct => ct.code.startsWith('T'));
  const getEmailContactTypes = () => contactTypes.filter(ct => ct.code.startsWith('E'));
  const getOtherContactTypes = () => contactTypes.filter(ct => !ct.code.startsWith('T') && !ct.code.startsWith('E'));

  const formatDateForDisplay = (dateStr: string) => {
    if (!dateStr) return '';
    const date = new Date(dateStr);
    const day = String(date.getDate()).padStart(2, '0');
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const year = date.getFullYear();
    return `${day}/${month}/${year}`;
  };

  const handleOpenPanel = (type: 'add' | 'edit', contact?: Contact) => {
    setPanelType(type);
    setSelectedContact(contact || null);
    setShowSlidePanel(true);
    setValidationErrors({});

    if (type === 'edit' && contact) {
      const category = categorizeContactType(contact.contact_type);
      setContactData({
        phoneNumbers: category === 'phone' ?
          [{ type: contact.contact_type, number: contact.contact_value, preferred: contact.is_preferred }] :
          [{ type: 'TM', number: '', preferred: false }],
        emailAddresses: category === 'email' ?
          [{ type: contact.contact_type, email: contact.contact_value, preferred: contact.is_preferred }] :
          [{ type: 'EB', email: '', preferred: false }],
        otherMethods: category === 'other' ?
          [{ type: contact.contact_type, value: contact.contact_value, preferred: contact.is_preferred }] :
          [],
        notes: contact.remarks || '',
        effectiveDate: contact.effective_date,
        endDate: contact.end_date || ''
      });
    } else {
      setContactData({
        phoneNumbers: [{ type: 'TM', number: '', preferred: false }],
        emailAddresses: [{ type: 'EB', email: '', preferred: false }],
        otherMethods: [],
        notes: '',
        effectiveDate: new Date().toISOString().split('T')[0],
        endDate: ''
      });
    }
  };

  const validateContact = (categoryOrType: string, value: string): boolean => {
    const phoneRegex = /^[\+]?[(]?[0-9]{1,4}[)]?[-\s\.]?[(]?[0-9]{1,4}[)]?[-\s\.]?[0-9]{1,9}$/;
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const urlRegex = /^(https?:\/\/)?(www\.)?[-a-zA-Z0-9@:%._\+~#=]{1,256}\.[a-zA-Z0-9()]{1,6}\b([-a-zA-Z0-9()@:%_\+.~#?&//=]*)$/;

    switch (categoryOrType) {
      case 'phone':
      case 'Phone':
        return phoneRegex.test(value);
      case 'email':
      case 'Email':
        return emailRegex.test(value);
      case 'WS':
      case 'Website':
        return urlRegex.test(value);
      default:
        return value.trim().length > 0;
    }
  };

  const handleSetAsPast = (contact: Contact) => {
    setContactToSetPast(contact);
    setShowConfirmModal(true);
  };

  const confirmSetAsPast = async () => {
    if (!contactToSetPast) return;

    try {
      await masterfileService.updateContact(contactToSetPast.id, {
        is_active: false,
        end_date: new Date().toISOString().split('T')[0]
      });
      await fetchContacts();
    } catch (err) {
      console.error('Error setting contact as past:', err);
      toast.error('Error', 'Failed to update contact. Please try again.');
    }
  };

  const handleSave = async () => {
    setValidationErrors({});
    const errors: Record<string, string> = {};

    if (!contactData.effectiveDate) {
      errors.effectiveDate = 'Effective date is required';
    }

    if (contactData.endDate && contactData.endDate < contactData.effectiveDate) {
      errors.endDate = 'End date must be after effective date';
    }

    if (panelType === 'add') {
      const allPhones = contactData.phoneNumbers.filter(p => p.number.trim());
      const allEmails = contactData.emailAddresses.filter(e => e.email.trim());
      const allOthers = contactData.otherMethods.filter(m => m.value.trim());

      if (allPhones.length === 0 && allEmails.length === 0 && allOthers.length === 0) {
        errors.general = 'Please add at least one contact method';
      }

      allPhones.forEach((phone, index) => {
        if (!validateContact('phone', phone.number)) {
          errors[`phone_${index}`] = 'Invalid phone number format';
        }
      });

      allEmails.forEach((email, index) => {
        if (!validateContact('email', email.email)) {
          errors[`email_${index}`] = 'Invalid email address';
        }
      });

      allOthers.forEach((method, index) => {
        if (method.type === 'WS' && !validateContact('WS', method.value)) {
          errors[`other_${index}`] = 'Invalid website URL';
        } else if (!method.value.trim()) {
          errors[`other_${index}`] = 'Contact value is required';
        }
      });
    } else if (panelType === 'edit' && selectedContact) {
      let contactValue = '';
      const category = categorizeContactType(selectedContact.contact_type);

      if (category === 'phone') {
        contactValue = contactData.phoneNumbers[0]?.number || '';
      } else if (category === 'email') {
        contactValue = contactData.emailAddresses[0]?.email || '';
      } else {
        contactValue = contactData.otherMethods[0]?.value || '';
      }

      if (!contactValue.trim()) {
        errors.contactValue = 'Contact value is required';
      } else if (!validateContact(category, contactValue)) {
        errors.contactValue = `Invalid ${getContactTypeName(selectedContact.contact_type).toLowerCase()} format`;
      }
    }

    if (Object.keys(errors).length > 0) {
      setValidationErrors(errors);
      return;
    }

    try {
      setSaving(true);

      if (panelType === 'add') {
        const contactsToCreate: Partial<Contact>[] = [];

        contactData.phoneNumbers.filter(p => p.number.trim()).forEach(phone => {
          contactsToCreate.push({
            masterfile_id: masterFileId.toString(),
            contact_type: phone.type as ContactType,
            contact_value: phone.number.trim(),
            is_preferred: phone.preferred,
            effective_date: contactData.effectiveDate,
            end_date: contactData.endDate || null,
            is_active: !contactData.endDate,
            remarks: contactData.notes || null
          });
        });

        contactData.emailAddresses.filter(e => e.email.trim()).forEach(email => {
          contactsToCreate.push({
            masterfile_id: masterFileId.toString(),
            contact_type: email.type as ContactType,
            contact_value: email.email.trim(),
            is_preferred: email.preferred,
            effective_date: contactData.effectiveDate,
            end_date: contactData.endDate || null,
            is_active: !contactData.endDate,
            remarks: contactData.notes || null
          });
        });

        contactData.otherMethods.filter(m => m.value.trim()).forEach(method => {
          contactsToCreate.push({
            masterfile_id: masterFileId.toString(),
            contact_type: method.type as ContactType,
            contact_value: method.value.trim(),
            is_preferred: method.preferred,
            effective_date: contactData.effectiveDate,
            end_date: contactData.endDate || null,
            is_active: !contactData.endDate,
            remarks: contactData.notes || null
          });
        });

        for (const contact of contactsToCreate) {
          await masterfileService.addContact(contact);
        }
      } else if (panelType === 'edit' && selectedContact) {
        let contactValue = '';
        let isPreferred = false;
        let contactType = selectedContact.contact_type;
        const category = categorizeContactType(selectedContact.contact_type);

        if (category === 'phone') {
          contactValue = contactData.phoneNumbers[0]?.number || '';
          isPreferred = contactData.phoneNumbers[0]?.preferred || false;
          contactType = contactData.phoneNumbers[0]?.type || selectedContact.contact_type;
        } else if (category === 'email') {
          contactValue = contactData.emailAddresses[0]?.email || '';
          isPreferred = contactData.emailAddresses[0]?.preferred || false;
          contactType = contactData.emailAddresses[0]?.type || selectedContact.contact_type;
        } else {
          contactValue = contactData.otherMethods[0]?.value || '';
          isPreferred = contactData.otherMethods[0]?.preferred || false;
          contactType = contactData.otherMethods[0]?.type || selectedContact.contact_type;
        }

        await masterfileService.updateContact(selectedContact.id, {
          contact_type: contactType as ContactType,
          contact_value: contactValue.trim(),
          is_preferred: isPreferred,
          effective_date: contactData.effectiveDate,
          end_date: contactData.endDate || null,
          is_active: !contactData.endDate,
          remarks: contactData.notes || null
        });
      }

      await fetchContacts();
      setShowSlidePanel(false);
      setSelectedContact(null);
    } catch (err) {
      console.error('Error saving contact:', err);
      setValidationErrors({ general: 'Failed to save contact. Please try again.' });
    } finally {
      setSaving(false);
    }
  };

  const addPhoneNumber = () => {
    setContactData(prev => ({
      ...prev,
      phoneNumbers: [...prev.phoneNumbers, { type: 'TM', number: '', preferred: false }]
    }));
  };

  const removePhoneNumber = (index: number) => {
    setContactData(prev => ({
      ...prev,
      phoneNumbers: prev.phoneNumbers.filter((_, i) => i !== index)
    }));
  };

  const updatePhoneNumber = (index: number, field: string, value: string | boolean) => {
    setContactData(prev => ({
      ...prev,
      phoneNumbers: prev.phoneNumbers.map((phone, i) => 
        i === index ? { ...phone, [field]: value } : phone
      )
    }));
  };

  const addEmailAddress = () => {
    setContactData(prev => ({
      ...prev,
      emailAddresses: [...prev.emailAddresses, { type: 'EB', email: '', preferred: false }]
    }));
  };

  const removeEmailAddress = (index: number) => {
    setContactData(prev => ({
      ...prev,
      emailAddresses: prev.emailAddresses.filter((_, i) => i !== index)
    }));
  };

  const updateEmailAddress = (index: number, field: string, value: string | boolean) => {
    setContactData(prev => ({
      ...prev,
      emailAddresses: prev.emailAddresses.map((email, i) => 
        i === index ? { ...email, [field]: value } : email
      )
    }));
  };

  const addOtherMethod = () => {
    setContactData(prev => ({
      ...prev,
      otherMethods: [...prev.otherMethods, { type: 'WA', value: '', preferred: false }]
    }));
  };

  const removeOtherMethod = (index: number) => {
    setContactData(prev => ({
      ...prev,
      otherMethods: prev.otherMethods.filter((_, i) => i !== index)
    }));
  };

  const updateOtherMethod = (index: number, field: string, value: string | boolean) => {
    setContactData(prev => ({
      ...prev,
      otherMethods: prev.otherMethods.map((method, i) => 
        i === index ? { ...method, [field]: value } : method
      )
    }));
  };

  const getStatusIcon = (status: string) => {
    return status === 'Current' 
      ? <CheckCircle className="w-4 h-4 text-green-600" />
      : <XCircle className="w-4 h-4 text-red-600" />;
  };

  const getStatusColor = (status: string) => {
    return status === 'Current' 
      ? 'bg-green-100 text-green-800' 
      : 'bg-red-100 text-red-800';
  };

  const getContactTypeIcon = (type: string) => {
    const category = categorizeContactType(type);
    switch (category) {
      case 'phone':
        return <Phone className="w-4 h-4 text-blue-600" />;
      case 'email':
        return <Mail className="w-4 h-4 text-green-600" />;
      case 'other':
        if (type === 'WS') {
          return <Globe className="w-4 h-4 text-gray-600" />;
        }
        return <MessageSquare className="w-4 h-4 text-purple-600" />;
      default:
        return <MessageSquare className="w-4 h-4 text-gray-600" />;
    }
  };

  const filteredContacts = contacts.filter(contact => {
    const status = contact.is_active ? 'Current' : 'Past';
    const matchesStatus = filters.status === 'All' || status === filters.status;
    const matchesSearch = filters.search === '' ||
      contact.contact_value.toLowerCase().includes(filters.search.toLowerCase()) ||
      contact.contact_type.toLowerCase().includes(filters.search.toLowerCase()) ||
      (contact.remarks && contact.remarks.toLowerCase().includes(filters.search.toLowerCase()));

    return matchesStatus && matchesSearch;
  });

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-semibold text-gray-900">Contacts</h3>
        <button
          onClick={() => handleOpenPanel('add')}
          className="flex items-center space-x-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
        >
          <Plus className="w-4 h-4" />
          <span>Add Contact</span>
        </button>
      </div>

      {/* Filters & Search */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between space-y-4 sm:space-y-0">
          <div className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-4">
            {/* Status Filter */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Status</label>
              <select
                value={filters.status}
                onChange={(e) => setFilters(prev => ({ ...prev, status: e.target.value }))}
                className="px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option>Current</option>
                <option>Past</option>
                <option>All</option>
              </select>
            </div>

            {/* Search Bar */}
            <div className="flex-1 max-w-md">
              <label className="block text-sm font-medium text-gray-700 mb-1">Search</label>
              <div className="relative">
                <Search className="w-5 h-5 text-gray-400 absolute left-3 top-1/2 transform -translate-y-1/2" />
                <input
                  type="text"
                  placeholder="Search contacts by name, role, or department..."
                  value={filters.search}
                  onChange={(e) => setFilters(prev => ({ ...prev, search: e.target.value }))}
                  className="pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 w-full"
                />
              </div>
            </div>
          </div>

          <div className="flex space-x-2">
            <button className="px-4 py-2 text-gray-600 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors">
              Reset
            </button>
            <button className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors">
              Export
            </button>
          </div>
        </div>
      </div>

      {/* Contacts Table */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Contact Type</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Contact Value</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Preferred</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Effective Date</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">End Date</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Status</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Remarks</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {loading ? (
                <tr>
                  <td colSpan={8} className="px-6 py-8 text-center text-gray-500">
                    Loading contacts...
                  </td>
                </tr>
              ) : error ? (
                <tr>
                  <td colSpan={8} className="px-6 py-8 text-center text-red-600">
                    {error}
                  </td>
                </tr>
              ) : filteredContacts.length === 0 ? (
                <tr>
                  <td colSpan={8} className="px-6 py-8 text-center text-gray-500">
                    No contacts found. Click "Add Contact" to get started.
                  </td>
                </tr>
              ) : (
                filteredContacts.map((contact) => {
                  const status = contact.is_active ? 'Current' : 'Past';
                  return (
                    <tr
                      key={contact.id}
                      onClick={() => handleOpenPanel('edit', contact)}
                      className="hover:bg-gray-50 cursor-pointer"
                    >
                      <td className="px-6 py-4">
                        <div className="flex items-center space-x-2">
                          {getContactTypeIcon(contact.contact_type)}
                          <span className="text-sm font-medium text-gray-900">{getContactTypeName(contact.contact_type)}</span>
                        </div>
                      </td>
                      <td className="px-6 py-4 text-sm text-gray-900">{contact.contact_value}</td>
                      <td className="px-6 py-4 text-sm text-gray-900">
                        {contact.is_preferred ? (
                          <span className="text-green-600 font-medium">Yes</span>
                        ) : (
                          <span className="text-gray-500">No</span>
                        )}
                      </td>
                      <td className="px-6 py-4 text-sm text-gray-900">{formatDateForDisplay(contact.effective_date)}</td>
                      <td className="px-6 py-4 text-sm text-gray-900">{contact.end_date ? formatDateForDisplay(contact.end_date) : '-'}</td>
                      <td className="px-6 py-4">
                        <div className="flex items-center space-x-2">
                          {getStatusIcon(status)}
                          <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(status)}`}>
                            {status}
                          </span>
                        </div>
                      </td>
                      <td className="px-6 py-4 text-sm text-gray-900 max-w-xs truncate" title={contact.remarks || ''}>
                        {contact.remarks || '-'}
                      </td>
                      <td className="px-6 py-4">
                        <div className="flex space-x-2">
                          <button
                            onClick={(e) => {
                              e.stopPropagation();
                              handleOpenPanel('edit', contact);
                            }}
                            className="text-blue-600 hover:text-blue-800 transition-colors"
                            title="Edit"
                          >
                            <Edit className="w-4 h-4" />
                          </button>
                          {contact.is_active && (
                            <button
                              onClick={(e) => {
                                e.stopPropagation();
                                handleSetAsPast(contact);
                              }}
                              className="text-red-600 hover:text-red-800 transition-colors"
                              title="Set as Past"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          )}
                        </div>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Slide-in Panel */}
      {showSlidePanel && (
        <div className="fixed inset-0 bg-black bg-opacity-50 z-50">
          <div className="absolute right-0 top-0 h-full w-full max-w-2xl bg-white shadow-xl">
            <div className="flex flex-col h-full">
              {/* Header */}
              <div className="flex items-center justify-between p-6 border-b border-gray-200">
                <h3 className="text-lg font-semibold text-gray-900">
                  {panelType === 'add' ? 'Add Contact' : `Edit Contact: ${selectedContact?.contact_value}`}
                </h3>
                <button
                  onClick={() => setShowSlidePanel(false)}
                  className="p-2 text-gray-400 hover:text-gray-600"
                  disabled={saving}
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Content */}
              <div className="flex-1 overflow-auto p-6">
                {validationErrors.general && (
                  <div className="mb-4 p-3 bg-red-50 border border-red-200 rounded-lg text-red-700 text-sm">
                    {validationErrors.general}
                  </div>
                )}
                <div className="space-y-8">
                  {/* Section 1: Contact Details */}
                  <div>
                    <h4 className="text-md font-semibold text-gray-900 mb-4">Contact Details</h4>

                    {/* Phone Numbers - Show if adding or editing Phone contact */}
                    {(panelType === 'add' || (panelType === 'edit' && selectedContact && categorizeContactType(selectedContact.contact_type) === 'phone')) && (
                      <div className="mb-6">
                        <div className="flex items-center justify-between mb-3">
                          <label className="block text-sm font-medium text-gray-700">Phone Numbers</label>
                          {panelType === 'add' && (
                            <button
                              onClick={addPhoneNumber}
                              className="flex items-center space-x-1 text-blue-600 hover:text-blue-800 text-sm"
                            >
                              <Plus className="w-4 h-4" />
                              <span>Add Phone Number</span>
                            </button>
                          )}
                        </div>
                      <div className="space-y-3">
                        {contactData.phoneNumbers.map((phone, index) => (
                          <div key={index} className="flex items-center space-x-3 p-3 border border-gray-200 rounded-lg">
                            <select
                              value={phone.type}
                              onChange={(e) => updatePhoneNumber(index, 'type', e.target.value)}
                              className="px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                            >
                              {getPhoneContactTypes().map(type => (
                                <option key={type.code} value={type.code}>{type.name}</option>
                              ))}
                            </select>
                            <input
                              type="text"
                              value={phone.number}
                              onChange={(e) => updatePhoneNumber(index, 'number', e.target.value)}
                              placeholder="Phone number"
                              className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                            />
                            <div className="flex items-center space-x-2">
                              <input
                                type="checkbox"
                                id={`phone-preferred-${index}`}
                                checked={phone.preferred}
                                onChange={(e) => updatePhoneNumber(index, 'preferred', e.target.checked)}
                                className="w-4 h-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
                              />
                              <label htmlFor={`phone-preferred-${index}`} className="text-sm text-gray-700">
                                Preferred
                              </label>
                            </div>
                            {contactData.phoneNumbers.length > 1 && (
                              <button
                                onClick={() => removePhoneNumber(index)}
                                className="text-red-600 hover:text-red-800"
                              >
                                <Trash2 className="w-4 h-4" />
                              </button>
                            )}
                          </div>
                        ))}
                      </div>
                      </div>
                    )}

                    {/* Email Addresses - Show if adding or editing Email contact */}
                    {(panelType === 'add' || (panelType === 'edit' && selectedContact && categorizeContactType(selectedContact.contact_type) === 'email')) && (
                      <div className="mb-6">
                        <div className="flex items-center justify-between mb-3">
                          <label className="block text-sm font-medium text-gray-700">Email Addresses</label>
                          {panelType === 'add' && (
                            <button
                              onClick={addEmailAddress}
                              className="flex items-center space-x-1 text-blue-600 hover:text-blue-800 text-sm"
                            >
                              <Plus className="w-4 h-4" />
                              <span>Add Email Address</span>
                            </button>
                          )}
                        </div>
                      <div className="space-y-3">
                        {contactData.emailAddresses.map((email, index) => (
                          <div key={index} className="flex items-center space-x-3 p-3 border border-gray-200 rounded-lg">
                            <select
                              value={email.type}
                              onChange={(e) => updateEmailAddress(index, 'type', e.target.value)}
                              className="px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                            >
                              {getEmailContactTypes().map(type => (
                                <option key={type.code} value={type.code}>{type.name}</option>
                              ))}
                            </select>
                            <input
                              type="email"
                              value={email.email}
                              onChange={(e) => updateEmailAddress(index, 'email', e.target.value)}
                              placeholder="Email address"
                              className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                            />
                            <div className="flex items-center space-x-2">
                              <input
                                type="checkbox"
                                id={`email-preferred-${index}`}
                                checked={email.preferred}
                                onChange={(e) => updateEmailAddress(index, 'preferred', e.target.checked)}
                                className="w-4 h-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
                              />
                              <label htmlFor={`email-preferred-${index}`} className="text-sm text-gray-700">
                                Preferred
                              </label>
                            </div>
                            {contactData.emailAddresses.length > 1 && (
                              <button
                                onClick={() => removeEmailAddress(index)}
                                className="text-red-600 hover:text-red-800"
                              >
                                <Trash2 className="w-4 h-4" />
                              </button>
                            )}
                          </div>
                        ))}
                      </div>
                      </div>
                    )}

                    {/* Other Communication Methods - Show if adding or editing other types */}
                    {(panelType === 'add' || (panelType === 'edit' && selectedContact && categorizeContactType(selectedContact.contact_type) === 'other')) && (
                      <div className="mb-6">
                        <div className="flex items-center justify-between mb-3">
                          <label className="block text-sm font-medium text-gray-700">Other Communication Methods</label>
                          {panelType === 'add' && (
                            <button
                              onClick={addOtherMethod}
                              className="flex items-center space-x-1 text-blue-600 hover:text-blue-800 text-sm"
                            >
                              <Plus className="w-4 h-4" />
                              <span>Add Method</span>
                            </button>
                          )}
                        </div>
                      <div className="space-y-3">
                        {contactData.otherMethods.map((method, index) => (
                          <div key={index} className="flex items-center space-x-3 p-3 border border-gray-200 rounded-lg">
                            <select
                              value={method.type}
                              onChange={(e) => updateOtherMethod(index, 'type', e.target.value)}
                              className="px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                            >
                              {getOtherContactTypes().map(type => (
                                <option key={type.code} value={type.code}>{type.name}</option>
                              ))}
                            </select>
                            <input
                              type="text"
                              value={method.value}
                              onChange={(e) => updateOtherMethod(index, 'value', e.target.value)}
                              placeholder="Contact value"
                              className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                            />
                            <div className="flex items-center space-x-2">
                              <input
                                type="checkbox"
                                id={`method-preferred-${index}`}
                                checked={method.preferred}
                                onChange={(e) => updateOtherMethod(index, 'preferred', e.target.checked)}
                                className="w-4 h-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
                              />
                              <label htmlFor={`method-preferred-${index}`} className="text-sm text-gray-700">
                                Preferred
                              </label>
                            </div>
                            <button
                              onClick={() => removeOtherMethod(index)}
                              className="text-red-600 hover:text-red-800"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </div>
                        ))}
                      </div>
                      </div>
                    )}
                  </div>

                  {/* Section 2: Additional Information */}
                  <div>
                    <h4 className="text-md font-semibold text-gray-900 mb-4">Additional Information</h4>
                    
                    <div className="space-y-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Notes</label>
                        <textarea
                          value={contactData.notes}
                          onChange={(e) => setContactData(prev => ({ ...prev, notes: e.target.value }))}
                          rows={3}
                          placeholder="e.g., Best contact for billing inquiries"
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                        />
                      </div>

                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">Effective Date</label>
                          <input
                            type="date"
                            value={contactData.effectiveDate}
                            onChange={(e) => setContactData(prev => ({ ...prev, effectiveDate: e.target.value }))}
                            className={`w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                              validationErrors.effectiveDate ? 'border-red-500' : 'border-gray-300'
                            }`}
                            disabled={saving}
                          />
                          {validationErrors.effectiveDate && (
                            <p className="text-xs text-red-600 mt-1">{validationErrors.effectiveDate}</p>
                          )}
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">End Date (Optional)</label>
                          <input
                            type="date"
                            value={contactData.endDate}
                            onChange={(e) => setContactData(prev => ({ ...prev, endDate: e.target.value }))}
                            className={`w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                              validationErrors.endDate ? 'border-red-500' : 'border-gray-300'
                            }`}
                            disabled={saving}
                          />
                          {validationErrors.endDate ? (
                            <p className="text-xs text-red-600 mt-1">{validationErrors.endDate}</p>
                          ) : (
                            <p className="text-xs text-gray-500 mt-1">Auto-sets status to Past if filled</p>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Footer */}
              <div className="border-t border-gray-200 p-6">
                <div className="flex justify-end space-x-3">
                  <button
                    onClick={() => setShowSlidePanel(false)}
                    className="px-4 py-2 text-gray-600 border border-gray-300 rounded-lg hover:bg-gray-50"
                    disabled={saving}
                  >
                    Cancel
                  </button>
                  <button
                    onClick={handleSave}
                    disabled={saving}
                    className={`px-4 py-2 rounded-lg transition-colors ${
                      saving
                        ? 'bg-gray-400 cursor-not-allowed'
                        : 'bg-blue-600 hover:bg-blue-700'
                    } text-white`}
                  >
                    {saving ? 'Saving...' : 'Save Changes'}
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      <ConfirmationModal
        isOpen={showConfirmModal}
        onClose={() => {
          setShowConfirmModal(false);
          setContactToSetPast(null);
        }}
        onConfirm={confirmSetAsPast}
        title="Mark Contact as Past"
        message="Are you sure you want to mark this contact as past? This will set the end date to today and mark it as inactive."
        confirmText="Mark as Past"
        cancelText="Cancel"
        type="warning"
      />
    </div>
  );
};

export default MasterFileDetailContacts;