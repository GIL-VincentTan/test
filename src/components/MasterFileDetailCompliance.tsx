import React, { useState, useEffect } from 'react';
import { Plus, CreditCard as Edit2, Trash2, Search, FileText, Shield, AlertTriangle, User, Building2, Download, CheckCircle, XCircle, Clock, Eye, Upload, ChevronLeft, ChevronRight } from 'lucide-react';
import { masterfileService, type IdentityDetail, type IdentityRegister, type MasterFile } from '../services/masterfileService';
import { supabase } from '../lib/supabaseClient';
import ConfirmationModal from './shared/ConfirmationModal';
import SlideInPanel from './shared/SlideInPanel';
import { useToast } from './shared/ToastContext';

interface MasterFileDetailComplianceProps {
  masterFileId: string | number;
}

interface IdentityType {
  id: string;
  type_code: string;
  description: string;
  for_individuals: boolean;
  for_entities: boolean;
  is_active: boolean;
}

const verificationMethods = ['Documentary', 'Non-Documentary', 'Enhanced'];

const getStatusIcon = (status: string) => {
  switch (status) {
    case 'Active':
    case 'Current':
      return <CheckCircle className="w-4 h-4 text-green-600" />;
    case 'Expired':
    case 'Superseded':
      return <XCircle className="w-4 h-4 text-red-600" />;
    case 'Pending':
    case 'Pending Review':
      return <Clock className="w-4 h-4 text-yellow-600" />;
    default:
      return <Clock className="w-4 h-4 text-gray-400" />;
  }
};

const getStatusColor = (status: string) => {
  switch (status) {
    case 'Active':
    case 'Current':
      return 'bg-green-100 text-green-800';
    case 'Expired':
    case 'Superseded':
      return 'bg-red-100 text-red-800';
    case 'Pending':
    case 'Pending Review':
      return 'bg-yellow-100 text-yellow-800';
    default:
      return 'bg-gray-100 text-gray-800';
  }
};

const MasterFileDetailCompliance: React.FC<MasterFileDetailComplianceProps> = ({ masterFileId }) => {
  const toast = useToast();
  const [activeTab, setActiveTab] = useState<'identity-details' | 'identity-registers'>('identity-details');
  const [masterFile, setMasterFile] = useState<MasterFile | null>(null);
  const [identityDetails, setIdentityDetails] = useState<IdentityDetail[]>([]);
  const [identityRegisters, setIdentityRegisters] = useState<IdentityRegister[]>([]);
  const [identityTypes, setIdentityTypes] = useState<IdentityType[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const [showPanel, setShowPanel] = useState(false);
  const [panelMode, setPanelMode] = useState<'add' | 'edit'>('add');
  const [panelTarget, setPanelTarget] = useState<'detail' | 'register'>('detail');

  const [editingDetail, setEditingDetail] = useState<IdentityDetail | null>(null);
  const [editingRegister, setEditingRegister] = useState<IdentityRegister | null>(null);

  const [detailForm, setDetailForm] = useState({
    identity_type_id: '',
    identity_number: '',
    issue_date: '',
    expiry_date: '',
    issuing_country: '',
    issuing_authority: '',
    remarks: '',
    is_primary: false
  });

  const [registerForm, setRegisterForm] = useState({
    identity_type_id: '',
    register_number: '',
    register_date: '',
    registration_authority: '',
    status: 'Active',
    remarks: ''
  });

  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [deletingItem, setDeletingItem] = useState<{ id: string; type: 'detail' | 'register'; name: string } | null>(null);
  const [saving, setSaving] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('Current');
  const [selectedRegisters, setSelectedRegisters] = useState<string[]>([]);
  const [showBulkVerification, setShowBulkVerification] = useState(false);
  const [slideStep, setSlideStep] = useState(1);

  const [registerWizardForm, setRegisterWizardForm] = useState({
    identity_type_id: '',
    description: '',
    register_number: '',
    countryOfIssue: '',
    placeOfIssue: '',
    register_date: '',
    expiry_date: '',
    notes: '',
    verifiedBy: 'Current User',
    verificationDate: new Date().toISOString().split('T')[0],
    verificationMethod: 'Documentary',
    status: 'Pending Review',
    setAsCurrent: false,
    setAsReportable: false
  });

  const [complianceForm, setComplianceForm] = useState({
    riskRating: '',
    cddStatus: '',
    nextReviewDate: '',
    domicile: '',
    background: '',
    sourceOfFunds: '',
    cddNotes: ''
  });

  useEffect(() => {
    fetchData();
  }, [masterFileId]);

  const fetchData = async () => {
    try {
      setLoading(true);
      setError(null);

      const mfData = await masterfileService.getMasterFileById(masterFileId.toString());
      setMasterFile(mfData);

      const entityType = mfData.master_file_type_lookup?.code === 'I' ? 'individual' : 'non-individual';

      const [details, registers, types] = await Promise.all([
        masterfileService.getIdentityDetails(entityType, masterFileId.toString()),
        masterfileService.getIdentityRegisters(entityType, masterFileId.toString()),
        fetchIdentityTypes()
      ]);

      setIdentityDetails(details || []);
      setIdentityRegisters(registers || []);
      setIdentityTypes(types || []);

      setComplianceForm({
        riskRating: mfData.risk_rating_lookup?.name || '',
        cddStatus: mfData.status_lookup?.name || '',
        nextReviewDate: '',
        domicile: mfData.jurisdiction_lookup?.name || '',
        background: '',
        sourceOfFunds: '',
        cddNotes: mfData.notes || ''
      });
    } catch (err: any) {
      console.error('Error fetching compliance data:', err);
      setError('Failed to load compliance data');
    } finally {
      setLoading(false);
    }
  };

  const fetchIdentityTypes = async (): Promise<IdentityType[]> => {
    const { data, error } = await supabase
      .from('identity_types')
      .select('*')
      .eq('is_active', true)
      .order('type_code');
    if (error) throw error;
    return data || [];
  };

  const getEntityType = () => {
    return masterFile?.master_file_type_lookup?.code === 'I' ? 'individual' : 'non-individual';
  };

  const isIndividual = () => masterFile?.master_file_type_lookup?.code === 'I';

  const getFilteredTypes = () => {
    const individual = isIndividual();
    return identityTypes.filter(t =>
      individual ? t.for_individuals : t.for_entities
    );
  };

  const formatDate = (dateStr: string | null | undefined) => {
    if (!dateStr) return '-';
    return new Date(dateStr).toLocaleDateString('en-GB');
  };

  const getPrimaryDetail = () => {
    return identityDetails.find(d => d.is_primary) || identityDetails[0] || null;
  };

  const getDetailByTypeCode = (typeCode: string) => {
    return identityDetails.find(d => d.identity_type?.type_code === typeCode) || null;
  };

  const handleOpenDetailPanel = (mode: 'add' | 'edit', detail?: IdentityDetail) => {
    setPanelMode(mode);
    setPanelTarget('detail');
    setEditingDetail(detail || null);

    if (mode === 'edit' && detail) {
      setDetailForm({
        identity_type_id: detail.identity_type_id || '',
        identity_number: detail.identity_number || '',
        issue_date: detail.issue_date || '',
        expiry_date: detail.expiry_date || '',
        issuing_country: detail.issuing_country || '',
        issuing_authority: detail.issuing_authority || '',
        remarks: detail.remarks || '',
        is_primary: detail.is_primary || false
      });
    } else {
      setDetailForm({
        identity_type_id: '',
        identity_number: '',
        issue_date: '',
        expiry_date: '',
        issuing_country: '',
        issuing_authority: '',
        remarks: '',
        is_primary: false
      });
    }
    setShowPanel(true);
  };

  const handleAddRegister = () => {
    setPanelMode('add');
    setPanelTarget('register');
    setEditingRegister(null);
    setSlideStep(1);
    setRegisterWizardForm({
      identity_type_id: '',
      description: '',
      register_number: '',
      countryOfIssue: '',
      placeOfIssue: '',
      register_date: '',
      expiry_date: '',
      notes: '',
      verifiedBy: 'Current User',
      verificationDate: new Date().toISOString().split('T')[0],
      verificationMethod: 'Documentary',
      status: 'Pending Review',
      setAsCurrent: false,
      setAsReportable: false
    });
    setShowPanel(true);
  };

  const handleEditRegister = (register: IdentityRegister) => {
    setPanelMode('edit');
    setPanelTarget('register');
    setEditingRegister(register);
    setSlideStep(2);
    setRegisterWizardForm({
      identity_type_id: register.identity_type_id || '',
      description: '',
      register_number: register.register_number || '',
      countryOfIssue: '',
      placeOfIssue: '',
      register_date: register.register_date || '',
      expiry_date: '',
      notes: register.remarks || '',
      verifiedBy: register.verified_by || 'Current User',
      verificationDate: register.verification_date || new Date().toISOString().split('T')[0],
      verificationMethod: register.verification_method || 'Documentary',
      status: register.status === 'Active' ? 'Current' : register.status === 'Expired' ? 'Superseded' : register.status === 'Pending' ? 'Pending Review' : register.status,
      setAsCurrent: false,
      setAsReportable: false
    });
    setShowPanel(true);
  };

  const handleReviewVerify = (register: IdentityRegister) => {
    setPanelMode('edit');
    setPanelTarget('register');
    setEditingRegister(register);
    setSlideStep(3);
    setRegisterWizardForm({
      identity_type_id: register.identity_type_id || '',
      description: '',
      register_number: register.register_number || '',
      countryOfIssue: '',
      placeOfIssue: register.registration_authority || '',
      register_date: register.register_date || '',
      expiry_date: '',
      notes: register.remarks || '',
      verifiedBy: 'Current User',
      verificationDate: new Date().toISOString().split('T')[0],
      verificationMethod: 'Documentary',
      status: 'Current',
      setAsCurrent: true,
      setAsReportable: false
    });
    setShowPanel(true);
  };

  const handleSave = async () => {
    try {
      setSaving(true);

      if (panelTarget === 'detail') {
        const sanitizedDetailForm = {
          ...detailForm,
          issue_date: detailForm.issue_date || null,
          expiry_date: detailForm.expiry_date || null,
        };
        if (panelMode === 'add') {
          await masterfileService.addIdentityDetail({
            entity_type: getEntityType(),
            entity_id: masterFileId.toString(),
            ...sanitizedDetailForm
          });
        } else if (editingDetail) {
          await masterfileService.updateIdentityDetail(editingDetail.id, sanitizedDetailForm);
        }
      } else {
        const mappedStatus = registerWizardForm.status === 'Current' ? 'Active' : registerWizardForm.status === 'Superseded' ? 'Expired' : registerWizardForm.status === 'Pending Review' ? 'Pending' : registerWizardForm.status;
        const saveData: Record<string, any> = {
          identity_type_id: registerWizardForm.identity_type_id,
          register_number: registerWizardForm.register_number,
          register_date: registerWizardForm.register_date || null,
          registration_authority: registerWizardForm.placeOfIssue || registerWizardForm.countryOfIssue || null,
          status: mappedStatus,
          remarks: registerWizardForm.notes || null,
          verified_by: registerWizardForm.verifiedBy || null,
          verification_date: registerWizardForm.verificationDate || null,
          verification_method: registerWizardForm.verificationMethod || null
        };

        if (panelMode === 'add') {
          await masterfileService.addIdentityRegister({
            entity_type: getEntityType(),
            entity_id: masterFileId.toString(),
            ...saveData
          });
        } else if (editingRegister) {
          await masterfileService.updateIdentityRegister(editingRegister.id, saveData);
        }

        if (registerWizardForm.setAsCurrent) {
          const currentRegisterId = panelMode === 'edit' && editingRegister ? editingRegister.id : null;
          const sameTypeRegisters = identityRegisters.filter(
            r => r.identity_type_id === registerWizardForm.identity_type_id && r.id !== currentRegisterId && (r.status === 'Active' || r.status === 'Current')
          );
          for (const reg of sameTypeRegisters) {
            await masterfileService.updateIdentityRegister(reg.id, { status: 'Expired' });
          }

          const existingDetail = identityDetails.find(
            d => d.identity_type_id === registerWizardForm.identity_type_id
          );
          const detailPayload: Record<string, any> = {
            identity_type_id: registerWizardForm.identity_type_id,
            identity_number: registerWizardForm.register_number,
            issue_date: registerWizardForm.register_date || null,
            expiry_date: registerWizardForm.expiry_date || null,
            issuing_country: registerWizardForm.countryOfIssue || null,
            issuing_authority: registerWizardForm.placeOfIssue || null,
            remarks: registerWizardForm.notes || null,
            is_primary: true
          };
          if (existingDetail) {
            await masterfileService.updateIdentityDetail(existingDetail.id, detailPayload);
          } else {
            await masterfileService.addIdentityDetail({
              entity_type: getEntityType(),
              entity_id: masterFileId.toString(),
              ...detailPayload
            });
          }
        }
      }

      await fetchData();
      setShowPanel(false);
    } catch (err: any) {
      console.error('Error saving:', err);
      toast.error('Error', 'Failed to save: ' + (err.message || 'Unknown error'));
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = (id: string, type: 'detail' | 'register', name: string) => {
    setDeletingItem({ id, type, name });
    setShowDeleteModal(true);
  };

  const confirmDelete = async () => {
    if (!deletingItem) return;
    try {
      if (deletingItem.type === 'detail') {
        await masterfileService.deleteIdentityDetail(deletingItem.id);
      } else {
        await masterfileService.deleteIdentityRegister(deletingItem.id);
      }
      await fetchData();
      setShowDeleteModal(false);
      setDeletingItem(null);
    } catch (err: any) {
      console.error('Error deleting:', err);
      toast.error('Error', 'Failed to delete: ' + (err.message || 'Unknown error'));
    }
  };

  const getTypeName = (typeId: string) => {
    const t = identityTypes.find(it => it.id === typeId);
    return t ? t.description : typeId;
  };

  const getExpiringDetails = () => {
    const threshold = new Date(Date.now() + 90 * 24 * 60 * 60 * 1000);
    return identityDetails.filter(d => d.expiry_date && new Date(d.expiry_date) < threshold);
  };

  const pendingRegisters = identityRegisters.filter(r => r.status === 'Pending');
  const expiringRegistersAlert = identityRegisters.filter(r => r.status === 'Expired');

  const filteredRegisters = identityRegisters.filter(r => {
    const matchesFilter = statusFilter === 'All' ||
      (statusFilter === 'Current' && (r.status === 'Active' || r.status === 'Current')) ||
      (statusFilter === 'Pending' && r.status === 'Pending') ||
      (statusFilter === 'Past' && r.status !== 'Active' && r.status !== 'Current' && r.status !== 'Pending');

    const matchesSearch = !searchTerm ||
      r.register_number.toLowerCase().includes(searchTerm.toLowerCase()) ||
      (r.registration_authority || '').toLowerCase().includes(searchTerm.toLowerCase()) ||
      getTypeName(r.identity_type_id).toLowerCase().includes(searchTerm.toLowerCase());

    return matchesFilter && matchesSearch;
  });

  const handleRegisterSelection = (id: string) => {
    setSelectedRegisters(prev =>
      prev.includes(id) ? prev.filter(r => r !== id) : [...prev, id]
    );
  };

  const handleBulkVerification = () => {
    setShowBulkVerification(true);
  };

  const executeBulkVerify = async () => {
    try {
      setSaving(true);
      const idsToVerify = selectedRegisters.length > 0
        ? selectedRegisters
        : pendingRegisters.map(r => r.id);

      if (idsToVerify.length === 0) return;

      await masterfileService.bulkVerifyRegisters(idsToVerify, 'Current User', 'Documentary');
      await fetchData();
      setSelectedRegisters([]);
      setShowBulkVerification(false);
    } catch (err: any) {
      console.error('Error bulk verifying:', err);
      toast.error('Error', 'Failed to verify: ' + (err.message || 'Unknown error'));
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center p-8">
        <div className="text-gray-600">Loading compliance data...</div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded">
        {error}
      </div>
    );
  }

  const expiringDetails = getExpiringDetails();
  const selectedTypeName = identityTypes.find(t => t.id === registerWizardForm.identity_type_id)?.description || 'document';

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-xl font-bold text-gray-900">Compliance & KYC</h2>
          <p className="text-sm text-gray-600 mt-1">{masterFile?.full_legal_name}</p>
        </div>
        <button className="flex items-center space-x-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">
          <Download className="w-4 h-4" />
          <span>Generate KYC Report</span>
        </button>
      </div>

      {pendingRegisters.length > 0 && (
        <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <AlertTriangle className="w-5 h-5 text-yellow-600" />
              <span className="text-sm font-medium text-yellow-800">
                {pendingRegisters.length} register(s) pending verification
              </span>
            </div>
            <button
              onClick={handleBulkVerification}
              className="px-3 py-1 bg-yellow-600 text-white rounded-lg hover:bg-yellow-700 text-sm transition-colors"
            >
              Bulk Verify
            </button>
          </div>
        </div>
      )}

      {expiringRegistersAlert.length > 0 && (
        <div className="bg-red-50 border border-red-200 rounded-lg p-4">
          <div className="flex items-center space-x-2">
            <Clock className="w-5 h-5 text-red-600" />
            <span className="text-sm font-medium text-red-800">
              {expiringRegistersAlert.length} register(s) expired
            </span>
          </div>
        </div>
      )}

      {expiringDetails.length > 0 && (
        <div className="bg-red-50 border border-red-200 rounded-lg p-4">
          <div className="flex items-center space-x-2">
            <AlertTriangle className="w-5 h-5 text-red-600" />
            <span className="text-sm font-medium text-red-800">
              {expiringDetails.length} identity document(s) expiring or expired within 90 days
            </span>
          </div>
        </div>
      )}

      <div className="border-b border-gray-200">
        <nav className="flex space-x-8">
          <button
            onClick={() => setActiveTab('identity-details')}
            className={`py-3 px-1 border-b-2 font-medium text-sm ${
              activeTab === 'identity-details'
                ? 'border-blue-500 text-blue-600'
                : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
            }`}
          >
            Identity Details
          </button>
          <button
            onClick={() => setActiveTab('identity-registers')}
            className={`py-3 px-1 border-b-2 font-medium text-sm ${
              activeTab === 'identity-registers'
                ? 'border-blue-500 text-blue-600'
                : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
            }`}
          >
            Identity Registers
          </button>
        </nav>
      </div>

      {activeTab === 'identity-details' && (
        <IdentityDetailsTab
          masterFile={masterFile!}
          identityDetails={identityDetails}
          identityTypes={identityTypes}
          complianceForm={complianceForm}
          setComplianceForm={setComplianceForm}
          expiringDetails={expiringDetails}
          isIndividual={isIndividual()}
          getPrimaryDetail={getPrimaryDetail}
          getDetailByTypeCode={getDetailByTypeCode}
          formatDate={formatDate}
          getTypeName={getTypeName}
          onAddDetail={() => handleOpenDetailPanel('add')}
          onEditDetail={handleOpenDetailPanel}
          onDeleteDetail={handleDelete}
        />
      )}

      {activeTab === 'identity-registers' && (
        <IdentityRegistersTab
          identityRegisters={filteredRegisters}
          allRegisters={identityRegisters}
          searchTerm={searchTerm}
          setSearchTerm={setSearchTerm}
          statusFilter={statusFilter}
          setStatusFilter={setStatusFilter}
          selectedRegisters={selectedRegisters}
          setSelectedRegisters={setSelectedRegisters}
          handleRegisterSelection={handleRegisterSelection}
          handleBulkVerification={handleBulkVerification}
          getTypeName={getTypeName}
          formatDate={formatDate}
          onAdd={handleAddRegister}
          onEdit={handleEditRegister}
          onDelete={handleDelete}
          onReviewVerify={handleReviewVerify}
        />
      )}

      {/* Slide-in Panel */}
      {showPanel && panelTarget === 'detail' && (
        <SlideInPanel
          isOpen={showPanel}
          onClose={() => setShowPanel(false)}
          title={panelMode === 'add' ? 'Add Identity Detail' : 'Edit Identity Detail'}
        >
          <div className="space-y-6">
            <DetailPanelForm
              form={detailForm}
              setForm={setDetailForm}
              filteredTypes={getFilteredTypes()}
            />
            <div className="flex justify-end space-x-3 pt-4">
              <button
                onClick={() => setShowPanel(false)}
                className="px-4 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50"
                disabled={saving}
              >
                Cancel
              </button>
              <button
                onClick={handleSave}
                disabled={saving || !detailForm.identity_number || !detailForm.identity_type_id}
                className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:bg-gray-400 disabled:cursor-not-allowed"
              >
                {saving ? 'Saving...' : 'Save'}
              </button>
            </div>
          </div>
        </SlideInPanel>
      )}

      {/* Register Wizard Slide-in Panel */}
      {showPanel && panelTarget === 'register' && (
        <RegisterWizardPanel
          isOpen={showPanel}
          onClose={() => setShowPanel(false)}
          mode={panelMode}
          step={slideStep}
          setStep={setSlideStep}
          form={registerWizardForm}
          setForm={setRegisterWizardForm}
          filteredTypes={getFilteredTypes()}
          saving={saving}
          onSave={handleSave}
          selectedTypeName={selectedTypeName}
        />
      )}

      <ConfirmationModal
        isOpen={showDeleteModal}
        onClose={() => {
          setShowDeleteModal(false);
          setDeletingItem(null);
        }}
        onConfirm={confirmDelete}
        title={`Delete ${deletingItem?.type === 'detail' ? 'Identity Detail' : 'Identity Register'}`}
        message={`Are you sure you want to delete "${deletingItem?.name}"? This action cannot be undone.`}
        confirmText="Delete"
        cancelText="Cancel"
        type="danger"
      />

      {showBulkVerification && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg shadow-xl max-w-md w-full mx-4">
            <div className="p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Bulk Verification</h3>
              <p className="text-gray-600 mb-6">
                Verify {selectedRegisters.length || pendingRegisters.length} selected register(s) as current and reportable?
              </p>
              <div className="flex space-x-3">
                <button
                  onClick={executeBulkVerify}
                  disabled={saving}
                  className="flex-1 px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 disabled:bg-gray-400 transition-colors"
                >
                  {saving ? 'Verifying...' : 'Verify All'}
                </button>
                <button
                  onClick={() => setShowBulkVerification(false)}
                  disabled={saving}
                  className="flex-1 px-4 py-2 bg-gray-300 text-gray-700 rounded-lg hover:bg-gray-400 disabled:opacity-50 transition-colors"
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

export default MasterFileDetailCompliance;

/* ─── Identity Details Tab ──────────────────────────────────── */

interface IdentityDetailsTabProps {
  masterFile: MasterFile;
  identityDetails: IdentityDetail[];
  identityTypes: IdentityType[];
  complianceForm: { riskRating: string; cddStatus: string; nextReviewDate: string; domicile: string; background: string; sourceOfFunds: string; cddNotes: string };
  setComplianceForm: React.Dispatch<React.SetStateAction<IdentityDetailsTabProps['complianceForm']>>;
  expiringDetails: IdentityDetail[];
  isIndividual: boolean;
  getPrimaryDetail: () => IdentityDetail | null;
  getDetailByTypeCode: (code: string) => IdentityDetail | null;
  formatDate: (d: string | null | undefined) => string;
  getTypeName: (typeId: string) => string;
  onAddDetail: () => void;
  onEditDetail: (mode: 'add' | 'edit', detail: IdentityDetail) => void;
  onDeleteDetail: (id: string, type: 'detail' | 'register', name: string) => void;
}

const IdentityDetailsTab: React.FC<IdentityDetailsTabProps> = ({
  masterFile, identityDetails, complianceForm, setComplianceForm, expiringDetails,
  isIndividual, getPrimaryDetail, getDetailByTypeCode, formatDate, getTypeName,
  onAddDetail, onEditDetail, onDeleteDetail
}) => (
  <div className="space-y-8">
    {isIndividual ? (
      <IdentityDetailsIndividualCard
        masterFile={masterFile}
        identityDetails={identityDetails}
        getPrimaryDetail={getPrimaryDetail}
        getDetailByTypeCode={getDetailByTypeCode}
        formatDate={formatDate}
        onAdd={onAddDetail}
        onEdit={onEditDetail}
        onDelete={onDeleteDetail}
        getTypeName={getTypeName}
      />
    ) : (
      <IdentityDetailsNonIndividualCard
        masterFile={masterFile}
        identityDetails={identityDetails}
        formatDate={formatDate}
        onAdd={onAddDetail}
        onEdit={onEditDetail}
        onDelete={onDeleteDetail}
        getTypeName={getTypeName}
      />
    )}

    <ComplianceInformationCard form={complianceForm} setForm={setComplianceForm} />

    {identityDetails.length > 0 && (
      <SourceReferencesCard identityDetails={identityDetails} getTypeName={getTypeName} />
    )}

    {expiringDetails.length > 0 && (
      <div className="bg-amber-50 border border-amber-200 rounded-lg p-4">
        <div className="flex items-center space-x-2 mb-2">
          <AlertTriangle className="w-5 h-5 text-amber-600" />
          <h4 className="font-medium text-amber-800">Expiry Alerts</h4>
        </div>
        <div className="space-y-1">
          {expiringDetails.map(d => (
            <p key={d.id} className="text-sm text-amber-700">
              {getTypeName(d.identity_type_id)} ({d.identity_number}) -
              {new Date(d.expiry_date) < new Date()
                ? ' Expired on ' + formatDate(d.expiry_date)
                : ' Expires on ' + formatDate(d.expiry_date)
              }
            </p>
          ))}
        </div>
      </div>
    )}

    <div className="flex justify-end space-x-4">
      <button className="px-6 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors">
        Cancel
      </button>
      <button className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">
        Save Changes
      </button>
    </div>
  </div>
);

/* ─── Individual Identity Card ──────────────────────────────── */

interface IndividualCardProps {
  masterFile: MasterFile;
  identityDetails: IdentityDetail[];
  getPrimaryDetail: () => IdentityDetail | null;
  getDetailByTypeCode: (code: string) => IdentityDetail | null;
  formatDate: (d: string | null | undefined) => string;
  onAdd: () => void;
  onEdit: (mode: 'add' | 'edit', detail: IdentityDetail) => void;
  onDelete: (id: string, type: 'detail' | 'register', name: string) => void;
  getTypeName: (typeId: string) => string;
}

const IdentityDetailsIndividualCard: React.FC<IndividualCardProps> = ({
  masterFile, identityDetails, getPrimaryDetail, getDetailByTypeCode, formatDate,
  onAdd, onEdit, onDelete, getTypeName
}) => {
  const primary = getPrimaryDetail();
  const passport = getDetailByTypeCode('PASSPORT') || getDetailByTypeCode('PP');
  const nric = getDetailByTypeCode('NRIC') || getDetailByTypeCode('NI');
  const mainDoc = primary || passport || nric || identityDetails[0];

  return (
    <div className="bg-white rounded-lg shadow-sm border border-gray-200">
      <div className="p-6 border-b border-gray-200">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <User className="w-5 h-5 text-blue-600" />
            <div>
              <h3 className="text-lg font-semibold text-gray-900">Individual Identity</h3>
              <p className="text-sm text-gray-600">Information sourced from current identity documents</p>
            </div>
          </div>
          <button
            onClick={onAdd}
            className="flex items-center space-x-1 px-3 py-1.5 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors text-sm"
          >
            <Plus className="w-4 h-4" />
            <span>Add Identity</span>
          </button>
        </div>
      </div>
      <div className="p-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <ReadOnlyField label="First Name" value={masterFile.first_name || ''} />
          <ReadOnlyField label="Last Name" value={masterFile.last_name || ''} />
          <ReadOnlyField label="Date of Birth" value={masterFile.date_of_birth ? new Date(masterFile.date_of_birth).toLocaleDateString('en-GB') : ''} />
          <ReadOnlyField label="Nationality" value={masterFile.nationality_lookup?.name || ''} />
          <ReadOnlyField label="Identification Number" value={nric?.identity_number || mainDoc?.identity_number || ''} />
          <ReadOnlyField label="Passport Number" value={passport?.identity_number || ''} />
          <ReadOnlyField label="Place of Issue" value={mainDoc?.issuing_country || ''} />
          <ReadOnlyField label="Date of Issue" value={mainDoc ? formatDate(mainDoc.issue_date) : ''} />
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Date of Expiry</label>
            <input
              type="text"
              value={mainDoc ? formatDate(mainDoc.expiry_date) : ''}
              readOnly
              className={`w-full px-3 py-2 border border-gray-300 rounded-lg bg-gray-50 ${
                mainDoc?.expiry_date && new Date(mainDoc.expiry_date) < new Date() ? 'text-red-600 font-medium' : ''
              }`}
            />
          </div>
          <ReadOnlyField label="Issuing Authority" value={mainDoc?.issuing_authority || ''} />
        </div>

        <IdentityDocumentsList
          identityDetails={identityDetails}
          formatDate={formatDate}
          getTypeName={getTypeName}
          onAdd={onAdd}
          onEdit={onEdit}
          onDelete={onDelete}
        />
      </div>
    </div>
  );
};

/* ─── Non-Individual Identity Card ──────────────────────────── */

interface NonIndividualCardProps {
  masterFile: MasterFile;
  identityDetails: IdentityDetail[];
  formatDate: (d: string | null | undefined) => string;
  onAdd: () => void;
  onEdit: (mode: 'add' | 'edit', detail: IdentityDetail) => void;
  onDelete: (id: string, type: 'detail' | 'register', name: string) => void;
  getTypeName: (typeId: string) => string;
}

const IdentityDetailsNonIndividualCard: React.FC<NonIndividualCardProps> = ({
  masterFile, identityDetails, formatDate, onAdd, onEdit, onDelete, getTypeName
}) => (
  <div className="bg-white rounded-lg shadow-sm border border-gray-200">
    <div className="p-6 border-b border-gray-200">
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-3">
          <Building2 className="w-5 h-5 text-blue-600" />
          <div>
            <h3 className="text-lg font-semibold text-gray-900">Non-Individual Identity</h3>
            <p className="text-sm text-gray-600">Corporate identity information</p>
          </div>
        </div>
        <button
          onClick={onAdd}
          className="flex items-center space-x-1 px-3 py-1.5 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors text-sm"
        >
          <Plus className="w-4 h-4" />
          <span>Add Identity</span>
        </button>
      </div>
    </div>
    <div className="p-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <ReadOnlyField label="Legal Name" value={masterFile.full_legal_name || ''} />
        <ReadOnlyField label="Registration Number" value={masterFile.business_registration_number || ''} />
        <ReadOnlyField label="Date of Incorporation" value={masterFile.incorporation_date ? new Date(masterFile.incorporation_date).toLocaleDateString('en-GB') : ''} />
        <ReadOnlyField label="Place of Incorporation" value={masterFile.jurisdiction_lookup?.name || ''} />
        <ReadOnlyField label="Legal Form" value={masterFile.master_file_type_lookup?.name || ''} />
      </div>

      <IdentityDocumentsList
        identityDetails={identityDetails}
        formatDate={formatDate}
        getTypeName={getTypeName}
        onAdd={onAdd}
        onEdit={onEdit}
        onDelete={onDelete}
      />
    </div>
  </div>
);

/* ─── Shared Sub-Components ─────────────────────────────────── */

const ReadOnlyField: React.FC<{ label: string; value: string }> = ({ label, value }) => (
  <div>
    <label className="block text-sm font-medium text-gray-700 mb-2">{label}</label>
    <input type="text" value={value} readOnly className="w-full px-3 py-2 border border-gray-300 rounded-lg bg-gray-50" />
  </div>
);

interface IdentityDocumentsListProps {
  identityDetails: IdentityDetail[];
  formatDate: (d: string | null | undefined) => string;
  getTypeName: (typeId: string) => string;
  onAdd: () => void;
  onEdit: (mode: 'add' | 'edit', detail: IdentityDetail) => void;
  onDelete: (id: string, type: 'detail' | 'register', name: string) => void;
}

const IdentityDocumentsList: React.FC<IdentityDocumentsListProps> = ({
  identityDetails, formatDate, getTypeName, onAdd, onEdit, onDelete
}) => (
  <>
    {identityDetails.length > 0 && (
      <div className="mt-8">
        <h4 className="text-sm font-semibold text-gray-700 mb-3 uppercase tracking-wider">All Identity Documents ({identityDetails.length})</h4>
        <div className="space-y-3">
          {identityDetails.map((detail) => (
            <div key={detail.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg border border-gray-100">
              <div className="flex items-center space-x-3">
                <FileText className="w-4 h-4 text-blue-600" />
                <div>
                  <span className="text-sm font-medium text-gray-900">
                    {detail.identity_type?.description || getTypeName(detail.identity_type_id)}
                  </span>
                  {detail.is_primary && (
                    <span className="ml-2 px-2 py-0.5 bg-green-100 text-green-700 text-xs rounded-full font-medium">Primary</span>
                  )}
                  <p className="text-xs text-gray-500">
                    {detail.identity_number} | Issued: {formatDate(detail.issue_date)} | Expires: {formatDate(detail.expiry_date)}
                    {detail.expiry_date && new Date(detail.expiry_date) < new Date() && (
                      <span className="ml-1 text-red-600 font-medium">(Expired)</span>
                    )}
                  </p>
                </div>
              </div>
              <div className="flex space-x-1">
                <button onClick={() => onEdit('edit', detail)} className="p-1.5 text-blue-600 hover:text-blue-800 hover:bg-blue-50 rounded">
                  <Edit2 className="w-4 h-4" />
                </button>
                <button onClick={() => onDelete(detail.id, 'detail', detail.identity_number)} className="p-1.5 text-red-600 hover:text-red-800 hover:bg-red-50 rounded">
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    )}

    {identityDetails.length === 0 && (
      <div className="mt-6 text-center py-8 bg-gray-50 rounded-lg border border-dashed border-gray-300">
        <Shield className="w-10 h-10 text-gray-300 mx-auto mb-2" />
        <p className="text-gray-500 text-sm">No identity documents found.</p>
        <button onClick={onAdd} className="mt-2 text-sm text-blue-600 hover:text-blue-800 font-medium">
          Add the first identity document
        </button>
      </div>
    )}
  </>
);

/* ─── Compliance Information Card ───────────────────────────── */

interface ComplianceCardProps {
  form: { riskRating: string; cddStatus: string; nextReviewDate: string; domicile: string; background: string; sourceOfFunds: string; cddNotes: string };
  setForm: React.Dispatch<React.SetStateAction<ComplianceCardProps['form']>>;
}

const ComplianceInformationCard: React.FC<ComplianceCardProps> = ({ form, setForm }) => (
  <div className="bg-white rounded-lg shadow-sm border border-gray-200">
    <div className="p-6 border-b border-gray-200">
      <div className="flex items-center space-x-3">
        <Shield className="w-5 h-5 text-blue-600" />
        <div>
          <h3 className="text-lg font-semibold text-gray-900">Compliance Information</h3>
          <p className="text-sm text-gray-600">Risk assessment and compliance status</p>
        </div>
      </div>
    </div>
    <div className="p-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Risk Rating</label>
          <select value={form.riskRating} onChange={(e) => setForm(prev => ({ ...prev, riskRating: e.target.value }))} className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500">
            <option value="">Select...</option>
            <option value="Low">Low</option>
            <option value="Medium">Medium</option>
            <option value="High">High</option>
          </select>
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">CDD Status</label>
          <select value={form.cddStatus} onChange={(e) => setForm(prev => ({ ...prev, cddStatus: e.target.value }))} className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500">
            <option value="">Select...</option>
            <option value="In Progress">In Progress</option>
            <option value="Completed">Completed</option>
            <option value="Expired">Expired</option>
            <option value="On Hold">On Hold</option>
          </select>
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Next Review Date</label>
          <input type="date" value={form.nextReviewDate} onChange={(e) => setForm(prev => ({ ...prev, nextReviewDate: e.target.value }))} className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500" />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Domicile</label>
          <input type="text" value={form.domicile} onChange={(e) => setForm(prev => ({ ...prev, domicile: e.target.value }))} className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500" />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Background</label>
          <textarea value={form.background} onChange={(e) => setForm(prev => ({ ...prev, background: e.target.value }))} rows={3} className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500" />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Source of Funds</label>
          <textarea value={form.sourceOfFunds} onChange={(e) => setForm(prev => ({ ...prev, sourceOfFunds: e.target.value }))} rows={3} className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500" />
        </div>
        <div className="md:col-span-2">
          <label className="block text-sm font-medium text-gray-700 mb-2">CDD Notes</label>
          <textarea value={form.cddNotes} onChange={(e) => setForm(prev => ({ ...prev, cddNotes: e.target.value }))} rows={4} className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500" />
        </div>
      </div>
    </div>
  </div>
);

/* ─── Source References Card ────────────────────────────────── */

const SourceReferencesCard: React.FC<{ identityDetails: IdentityDetail[]; getTypeName: (id: string) => string }> = ({ identityDetails, getTypeName }) => (
  <div className="bg-white rounded-lg shadow-sm border border-gray-200">
    <div className="p-6 border-b border-gray-200">
      <div className="flex items-center space-x-3">
        <FileText className="w-5 h-5 text-blue-600" />
        <div>
          <h3 className="text-lg font-semibold text-gray-900">Source References</h3>
          <p className="text-sm text-gray-600">This information is compiled from:</p>
        </div>
      </div>
    </div>
    <div className="p-6">
      <div className="space-y-3">
        {identityDetails.map((detail) => (
          <div key={detail.id} className="p-3 bg-gray-50 rounded-lg flex items-center justify-between">
            <span className="font-medium text-gray-900">{detail.identity_type?.description || getTypeName(detail.identity_type_id)}</span>
            <span className="text-blue-600 text-sm">{detail.identity_number}{detail.is_primary && ' (Primary)'}</span>
          </div>
        ))}
      </div>
    </div>
  </div>
);

/* ─── Identity Registers Tab ────────────────────────────────── */

interface RegistersTabProps {
  identityRegisters: IdentityRegister[];
  allRegisters: IdentityRegister[];
  searchTerm: string;
  setSearchTerm: (v: string) => void;
  statusFilter: string;
  setStatusFilter: (v: string) => void;
  selectedRegisters: string[];
  setSelectedRegisters: React.Dispatch<React.SetStateAction<string[]>>;
  handleRegisterSelection: (id: string) => void;
  handleBulkVerification: () => void;
  getTypeName: (typeId: string) => string;
  formatDate: (d: string | null | undefined) => string;
  onAdd: () => void;
  onEdit: (register: IdentityRegister) => void;
  onDelete: (id: string, type: 'detail' | 'register', name: string) => void;
  onReviewVerify: (register: IdentityRegister) => void;
}

const IdentityRegistersTab: React.FC<RegistersTabProps> = ({
  identityRegisters, searchTerm, setSearchTerm, statusFilter, setStatusFilter,
  selectedRegisters, setSelectedRegisters, handleRegisterSelection, handleBulkVerification,
  getTypeName, formatDate, onAdd, onEdit, onDelete, onReviewVerify
}) => {
  const pendingCount = identityRegisters.filter(r => r.status === 'Pending').length;

  return (
    <div className="space-y-6">
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between space-y-4 lg:space-y-0">
          <div className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-4 flex-1">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Status</label>
              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                className="px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option>Current</option>
                <option>Pending</option>
                <option>Past</option>
                <option>All</option>
              </select>
            </div>
            <div className="flex-1 max-w-md">
              <label className="block text-sm font-medium text-gray-700 mb-1">Search</label>
              <div className="relative">
                <Search className="w-5 h-5 text-gray-400 absolute left-3 top-1/2 transform -translate-y-1/2" />
                <input
                  type="text"
                  placeholder="Search by type or reference number..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 w-full"
                />
              </div>
            </div>
          </div>
          <div className="flex space-x-2">
            {selectedRegisters.length > 0 && (
              <button
                onClick={handleBulkVerification}
                className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors"
              >
                Verify Selected ({selectedRegisters.length})
              </button>
            )}
            <button
              onClick={onAdd}
              className="flex items-center space-x-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
            >
              <Plus className="w-4 h-4" />
              <span>Add Register</span>
            </button>
          </div>
        </div>
      </div>

      {statusFilter === 'Pending' && pendingCount > 0 && (
        <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
          <div className="flex items-center space-x-2">
            <AlertTriangle className="w-5 h-5 text-yellow-600" />
            <span className="text-sm text-yellow-800">
              Showing <span className="font-semibold">{pendingCount}</span> pending register(s) awaiting verification. Use the <span className="font-semibold">Review & Verify</span> action on each row or select multiple and click <span className="font-semibold">Verify Selected</span>.
            </span>
          </div>
        </div>
      )}

      <div className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left">
                  <input
                    type="checkbox"
                    onChange={(e) => {
                      if (e.target.checked) {
                        setSelectedRegisters(identityRegisters.map(r => r.id));
                      } else {
                        setSelectedRegisters([]);
                      }
                    }}
                    checked={identityRegisters.length > 0 && selectedRegisters.length === identityRegisters.length}
                    className="w-4 h-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
                  />
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Identity Type</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Reference Number</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Issue Date</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Country of Issue</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Status</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Verified By</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Verification Date</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {identityRegisters.length === 0 ? (
                <tr>
                  <td colSpan={9} className="px-6 py-8 text-center text-gray-500">
                    No identity registers found.
                  </td>
                </tr>
              ) : (
                identityRegisters.map((register) => (
                  <tr key={register.id} className={`hover:bg-gray-50 ${register.status === 'Pending' ? 'bg-yellow-50/40' : ''}`}>
                    <td className="px-6 py-4">
                      <input
                        type="checkbox"
                        checked={selectedRegisters.includes(register.id)}
                        onChange={() => handleRegisterSelection(register.id)}
                        className="w-4 h-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
                      />
                    </td>
                    <td className="px-6 py-4 text-sm font-medium text-gray-900">
                      {register.identity_type?.description || getTypeName(register.identity_type_id)}
                    </td>
                    <td className="px-6 py-4 text-sm text-gray-900">{register.register_number}</td>
                    <td className="px-6 py-4 text-sm text-gray-900">{formatDate(register.register_date)}</td>
                    <td className="px-6 py-4 text-sm text-gray-900">{register.registration_authority || '-'}</td>
                    <td className="px-6 py-4">
                      <div className="flex items-center space-x-2">
                        {getStatusIcon(register.status)}
                        <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(register.status)}`}>
                          {register.status}
                        </span>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-sm text-gray-900">{register.verified_by || '-'}</td>
                    <td className="px-6 py-4 text-sm text-gray-900">{formatDate(register.verification_date)}</td>
                    <td className="px-6 py-4">
                      <div className="flex space-x-2">
                        <button
                          onClick={() => onEdit(register)}
                          className="text-blue-600 hover:text-blue-800 transition-colors"
                          title="Edit"
                        >
                          <Edit2 className="w-4 h-4" />
                        </button>
                        {register.status === 'Pending' && (
                          <button
                            onClick={() => onReviewVerify(register)}
                            className="flex items-center space-x-1 px-2 py-1 bg-green-50 text-green-700 hover:bg-green-100 rounded text-xs font-medium transition-colors"
                            title="Review & Verify"
                          >
                            <Shield className="w-3.5 h-3.5" />
                            <span>Verify</span>
                          </button>
                        )}
                        {register.status !== 'Active' && register.status !== 'Current' && register.status !== 'Pending' && (
                          <button
                            className="text-green-600 hover:text-green-800 transition-colors"
                            title="Set as Current"
                          >
                            <CheckCircle className="w-4 h-4" />
                          </button>
                        )}
                        <button
                          className="text-gray-600 hover:text-gray-800 transition-colors"
                          title="View"
                        >
                          <Eye className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

/* ─── Register Wizard Panel (4-Step) ───────────────────────── */

interface RegisterWizardPanelProps {
  isOpen: boolean;
  onClose: () => void;
  mode: 'add' | 'edit';
  step: number;
  setStep: (s: number) => void;
  form: {
    identity_type_id: string;
    description: string;
    register_number: string;
    countryOfIssue: string;
    placeOfIssue: string;
    register_date: string;
    expiry_date: string;
    notes: string;
    verifiedBy: string;
    verificationDate: string;
    verificationMethod: string;
    status: string;
    setAsCurrent: boolean;
    setAsReportable: boolean;
  };
  setForm: React.Dispatch<React.SetStateAction<RegisterWizardPanelProps['form']>>;
  filteredTypes: IdentityType[];
  saving: boolean;
  onSave: () => void;
  selectedTypeName: string;
}

const RegisterWizardPanel: React.FC<RegisterWizardPanelProps> = ({
  isOpen, onClose, mode, step, setStep, form, setForm, filteredTypes, saving, onSave, selectedTypeName
}) => (
  <SlideInPanel
    isOpen={isOpen}
    onClose={onClose}
    title={mode === 'add' ? 'Add Identity Register' : 'Edit Identity Register'}
    showFooter={false}
  >
    <div className="space-y-6">
      {/* Step Indicators */}
      <div className="flex items-center space-x-2 mb-6">
        {[1, 2, 3, 4].map((s) => (
          <React.Fragment key={s}>
            <button
              type="button"
              onClick={() => setStep(s)}
              className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium transition-colors ${
                s === step ? 'bg-blue-600 text-white' : s < step ? 'bg-green-500 text-white hover:bg-green-600' : 'bg-gray-200 text-gray-500 hover:bg-gray-300'
              }`}
            >
              {s < step ? <CheckCircle className="w-4 h-4" /> : s}
            </button>
            {s < 4 && <div className={`flex-1 h-0.5 ${s < step ? 'bg-green-500' : 'bg-gray-200'}`} />}
          </React.Fragment>
        ))}
      </div>

      {/* Step 1: Document Upload */}
      {step === 1 && (
        <div className="space-y-4">
          <h4 className="text-sm font-semibold text-gray-700 uppercase tracking-wider">Document Upload & Data Extraction</h4>
          <div className="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center hover:border-blue-400 transition-colors cursor-pointer">
            <Upload className="w-12 h-12 text-gray-400 mx-auto mb-3" />
            <p className="text-gray-600 font-medium">Drag and drop your document here</p>
            <p className="text-gray-400 text-sm mt-1">or click to browse files</p>
            <button className="mt-4 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 text-sm transition-colors">
              Choose File
            </button>
            <p className="text-gray-400 text-xs mt-2">PDF, JPG, PNG up to 10MB</p>
          </div>
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-3">
            <p className="text-sm text-blue-700">Our AI will attempt to extract key information from your document to pre-fill the form fields.</p>
          </div>
        </div>
      )}

      {/* Step 2: Register Details */}
      {step === 2 && (
        <div className="space-y-4">
          <h4 className="text-sm font-semibold text-gray-700 uppercase tracking-wider">Register Type & Basic Information</h4>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Identity Type</label>
            <select
              value={form.identity_type_id}
              onChange={(e) => setForm(prev => ({ ...prev, identity_type_id: e.target.value }))}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="">Select type...</option>
              {filteredTypes.map(t => (
                <option key={t.id} value={t.id}>{t.description}</option>
              ))}
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Description</label>
            <input
              type="text"
              placeholder="Brief description of the document"
              value={form.description}
              onChange={(e) => setForm(prev => ({ ...prev, description: e.target.value }))}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Document Reference Number</label>
            <input
              type="text"
              placeholder="e.g., E1234567, S1234567A"
              value={form.register_number}
              onChange={(e) => setForm(prev => ({ ...prev, register_number: e.target.value }))}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Country of Issue</label>
              <input
                type="text"
                value={form.countryOfIssue}
                onChange={(e) => setForm(prev => ({ ...prev, countryOfIssue: e.target.value }))}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Place of Issue</label>
              <input
                type="text"
                value={form.placeOfIssue}
                onChange={(e) => setForm(prev => ({ ...prev, placeOfIssue: e.target.value }))}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Issue Date</label>
              <input
                type="date"
                value={form.register_date}
                onChange={(e) => setForm(prev => ({ ...prev, register_date: e.target.value }))}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Expiry Date</label>
              <input
                type="date"
                value={form.expiry_date}
                onChange={(e) => setForm(prev => ({ ...prev, expiry_date: e.target.value }))}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
              <p className="text-xs text-gray-400 mt-1">Leave blank if document does not expire</p>
            </div>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Notes</label>
            <textarea
              value={form.notes}
              onChange={(e) => setForm(prev => ({ ...prev, notes: e.target.value }))}
              rows={3}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
        </div>
      )}

      {/* Step 3: Verification & Status */}
      {step === 3 && (
        <div className="space-y-4">
          <h4 className="text-sm font-semibold text-gray-700 uppercase tracking-wider">Verification & Status</h4>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Verified By</label>
              <input
                type="text"
                value={form.verifiedBy}
                onChange={(e) => setForm(prev => ({ ...prev, verifiedBy: e.target.value }))}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Verification Date</label>
              <input
                type="date"
                value={form.verificationDate}
                onChange={(e) => setForm(prev => ({ ...prev, verificationDate: e.target.value }))}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Verification Method</label>
            <select
              value={form.verificationMethod}
              onChange={(e) => setForm(prev => ({ ...prev, verificationMethod: e.target.value }))}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              {verificationMethods.map(m => (
                <option key={m} value={m}>{m}</option>
              ))}
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Status</label>
            <select
              value={form.status}
              onChange={(e) => setForm(prev => ({ ...prev, status: e.target.value }))}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="Pending Review">Pending Review</option>
              <option value="Current">Current</option>
              <option value="Superseded">Superseded</option>
            </select>
          </div>
        </div>
      )}

      {/* Step 4: Set as Current / Reportable */}
      {step === 4 && (
        <div className="space-y-4">
          <h4 className="text-sm font-semibold text-gray-700 uppercase tracking-wider">Set as Current / Reportable</h4>
          <div className="space-y-4">
            <div className="flex items-start space-x-3 p-4 bg-gray-50 rounded-lg">
              <input
                type="checkbox"
                id="setAsCurrent"
                checked={form.setAsCurrent}
                onChange={(e) => setForm(prev => ({ ...prev, setAsCurrent: e.target.checked }))}
                className="w-4 h-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500 mt-0.5"
              />
              <div>
                <label htmlFor="setAsCurrent" className="text-sm font-medium text-gray-900">
                  Set as Current {selectedTypeName}
                </label>
                {form.setAsCurrent && (
                  <div className="mt-2 bg-yellow-50 border border-yellow-200 rounded p-2">
                    <p className="text-xs text-yellow-700">This will supersede the previous {selectedTypeName} register of the same type.</p>
                  </div>
                )}
              </div>
            </div>
            <div className="flex items-start space-x-3 p-4 bg-gray-50 rounded-lg">
              <input
                type="checkbox"
                id="setAsReportable"
                checked={form.setAsReportable}
                onChange={(e) => setForm(prev => ({ ...prev, setAsReportable: e.target.checked }))}
                className="w-4 h-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500 mt-0.5"
              />
              <div>
                <label htmlFor="setAsReportable" className="text-sm font-medium text-gray-900">
                  Set as Reportable {selectedTypeName}
                </label>
                {form.setAsReportable && (
                  <div className="mt-2 bg-blue-50 border border-blue-200 rounded p-2">
                    <p className="text-xs text-blue-700">This will automatically update the Identity Details tab with new data from this register.</p>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Navigation Footer */}
      <div className="flex justify-between items-center pt-4 border-t border-gray-200">
        <div>
          {step > 1 && (
            <button
              onClick={() => setStep(step - 1)}
              className="flex items-center space-x-1 px-4 py-2 text-gray-600 hover:text-gray-800 transition-colors"
            >
              <ChevronLeft className="w-4 h-4" />
              <span>Back</span>
            </button>
          )}
        </div>
        <div className="flex space-x-3">
          <button
            onClick={onClose}
            className="px-4 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50"
            disabled={saving}
          >
            Cancel
          </button>
          {step < 4 && (
            <button
              onClick={() => setStep(step + 1)}
              className="flex items-center space-x-1 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
            >
              <span>Next</span>
              <ChevronRight className="w-4 h-4" />
            </button>
          )}
          {step === 4 && (
            <button
              onClick={onSave}
              disabled={saving || !form.register_number || !form.identity_type_id}
              className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:bg-gray-400 disabled:cursor-not-allowed transition-colors"
            >
              {saving ? 'Saving...' : 'Save Register'}
            </button>
          )}
        </div>
      </div>
    </div>
  </SlideInPanel>
);

/* ─── Detail Panel Form ─────────────────────────────────────── */

interface DetailPanelFormProps {
  form: {
    identity_type_id: string;
    identity_number: string;
    issue_date: string;
    expiry_date: string;
    issuing_country: string;
    issuing_authority: string;
    remarks: string;
    is_primary: boolean;
  };
  setForm: React.Dispatch<React.SetStateAction<DetailPanelFormProps['form']>>;
  filteredTypes: IdentityType[];
}

const DetailPanelForm: React.FC<DetailPanelFormProps> = ({ form, setForm, filteredTypes }) => (
  <>
    <div>
      <label className="block text-sm font-medium text-gray-700 mb-1">Identity Type</label>
      <select value={form.identity_type_id} onChange={(e) => setForm(prev => ({ ...prev, identity_type_id: e.target.value }))} className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500">
        <option value="">Select type...</option>
        {filteredTypes.map(t => (<option key={t.id} value={t.id}>{t.description}</option>))}
      </select>
    </div>
    <div>
      <label className="block text-sm font-medium text-gray-700 mb-1">Identity Number</label>
      <input type="text" value={form.identity_number} onChange={(e) => setForm(prev => ({ ...prev, identity_number: e.target.value }))} className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500" />
    </div>
    <div className="grid grid-cols-2 gap-4">
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">Issue Date</label>
        <input type="date" value={form.issue_date} onChange={(e) => setForm(prev => ({ ...prev, issue_date: e.target.value }))} className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500" />
      </div>
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">Expiry Date</label>
        <input type="date" value={form.expiry_date} onChange={(e) => setForm(prev => ({ ...prev, expiry_date: e.target.value }))} className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500" />
      </div>
    </div>
    <div>
      <label className="block text-sm font-medium text-gray-700 mb-1">Issuing Country</label>
      <input type="text" value={form.issuing_country} onChange={(e) => setForm(prev => ({ ...prev, issuing_country: e.target.value }))} className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500" />
    </div>
    <div>
      <label className="block text-sm font-medium text-gray-700 mb-1">Issuing Authority</label>
      <input type="text" value={form.issuing_authority} onChange={(e) => setForm(prev => ({ ...prev, issuing_authority: e.target.value }))} className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500" />
    </div>
    <div className="flex items-center space-x-2">
      <input type="checkbox" id="is_primary" checked={form.is_primary} onChange={(e) => setForm(prev => ({ ...prev, is_primary: e.target.checked }))} className="w-4 h-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500" />
      <label htmlFor="is_primary" className="text-sm text-gray-700">Primary Identity Document</label>
    </div>
    <div>
      <label className="block text-sm font-medium text-gray-700 mb-1">Remarks</label>
      <textarea value={form.remarks} onChange={(e) => setForm(prev => ({ ...prev, remarks: e.target.value }))} rows={3} className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500" />
    </div>
  </>
);
