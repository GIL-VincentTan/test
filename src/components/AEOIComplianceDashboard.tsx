import React, { useState } from 'react';
import {
  AlertCircle,
  AlertTriangle,
  CheckCircle2,
  Clock,
  FileText,
  Info,
  Send,
  Eye,
  CheckSquare,
  XCircle,
  TrendingUp,
  Shield
} from 'lucide-react';
import {
  aeoiSummary,
  entitiesRequiringClassification,
  missingSelfCertifications,
  expiringDocuments,
  aeoiAlerts,
  type EntityClassification,
  type MissingCertification,
  type ExpiringDocument
} from '../data/aeoiMockData';
import QuickClassifyModal from './QuickClassifyModal';
import DocumentCollectionModal from './DocumentCollectionModal';
import RenewalRequestPanel from './RenewalRequestPanel';
import { useToast } from './shared/ToastContext';

const AEOIComplianceDashboard: React.FC = () => {
  const toast = useToast();
  const [selectedEntity, setSelectedEntity] = useState<EntityClassification | null>(null);
  const [selectedCertification, setSelectedCertification] = useState<MissingCertification | null>(null);
  const [selectedDocument, setSelectedDocument] = useState<ExpiringDocument | null>(null);
  const [showClassifyModal, setShowClassifyModal] = useState(false);
  const [showDocumentModal, setShowDocumentModal] = useState(false);
  const [showRenewalPanel, setShowRenewalPanel] = useState(false);
  const [activeSection, setActiveSection] = useState<string | null>(null);

  const lastScanTime = aeoiSummary.lastScanDate.toLocaleString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit'
  });

  const handleQuickClassify = (entity: EntityClassification) => {
    setSelectedEntity(entity);
    setShowClassifyModal(true);
  };

  const handleCollectDocument = (certification: MissingCertification) => {
    setSelectedCertification(certification);
    setShowDocumentModal(true);
  };

  const handleSendReminder = (certification: MissingCertification) => {
    toast.info('Info', `Reminder sent to ${certification.entityName} for ${certification.missingDocumentType} certification`);
  };

  const handleSendRenewal = (document: ExpiringDocument) => {
    setSelectedDocument(document);
    setShowRenewalPanel(true);
  };

  const scrollToSection = (sectionId: string) => {
    setActiveSection(sectionId);
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const getConfidenceBadgeColor = (level: string) => {
    switch (level) {
      case 'High':
        return 'bg-green-100 text-green-800 border-green-200';
      case 'Medium':
        return 'bg-yellow-100 text-yellow-800 border-yellow-200';
      case 'Low':
        return 'bg-orange-100 text-orange-800 border-orange-200';
      default:
        return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  const getRiskBadgeColor = (level: string) => {
    switch (level) {
      case 'High':
        return 'bg-red-100 text-red-800 border-red-200';
      case 'Medium':
        return 'bg-yellow-100 text-yellow-800 border-yellow-200';
      case 'Low':
        return 'bg-blue-100 text-blue-800 border-blue-200';
      default:
        return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  const getDocumentTypeBadge = (type: string) => {
    if (type === 'Both') {
      return 'bg-red-100 text-red-800 border-red-200';
    } else if (type === 'CRS') {
      return 'bg-blue-100 text-blue-800 border-blue-200';
    } else {
      return 'bg-cyan-100 text-cyan-800 border-cyan-200';
    }
  };

  const getExpiryColor = (days: number) => {
    if (days <= 7) {
      return 'text-red-700 bg-red-50';
    } else if (days <= 14) {
      return 'text-orange-700 bg-orange-50';
    } else if (days <= 30) {
      return 'text-yellow-700 bg-yellow-50';
    } else {
      return 'text-green-700 bg-green-50';
    }
  };

  const [selectedJurisdictions, setSelectedJurisdictions] = useState<string[]>([]);
  const [scanScope, setScanScope] = useState<'all' | 'selected'>('all');
  const [isScanning, setIsScanning] = useState(false);

  const availableJurisdictions = [
    'United States',
    'United Kingdom',
    'Cayman Islands',
    'British Virgin Islands',
    'Singapore',
    'Hong Kong',
    'Luxembourg',
    'Switzerland',
    'Ireland',
    'Jersey',
    'Guernsey'
  ];

  const handleRunScan = () => {
    setIsScanning(true);
    setTimeout(() => {
      toast.success('Success', `Scan completed! Scope: ${scanScope === 'all' ? 'Entire Database' : 'Selected Jurisdictions'}, Jurisdictions: ${scanScope === 'selected' ? selectedJurisdictions.join(', ') : 'All'}`);
      setIsScanning(false);
    }, 2000);
  };

  return (
    <div className="bg-gray-50 min-h-full">
      <div className="bg-white border-b border-gray-200 px-8 py-6">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-start justify-between gap-6">
            <div className="flex-1 space-y-4">
              <div className="flex items-center space-x-4">
                <div className="flex-1">
                  <label className="block text-sm font-semibold text-gray-900 mb-2">
                    Scan Scope
                  </label>
                  <div className="flex items-center space-x-4">
                    <label className="flex items-center space-x-2 cursor-pointer">
                      <input
                        type="radio"
                        name="scanScope"
                        value="all"
                        checked={scanScope === 'all'}
                        onChange={(e) => setScanScope(e.target.value as 'all')}
                        className="w-4 h-4 text-blue-600"
                      />
                      <span className="text-sm text-gray-700">Entire Database</span>
                    </label>
                    <label className="flex items-center space-x-2 cursor-pointer">
                      <input
                        type="radio"
                        name="scanScope"
                        value="selected"
                        checked={scanScope === 'selected'}
                        onChange={(e) => setScanScope(e.target.value as 'selected')}
                        className="w-4 h-4 text-blue-600"
                      />
                      <span className="text-sm text-gray-700">Selected Jurisdiction</span>
                    </label>
                  </div>
                </div>
              </div>

              {scanScope === 'selected' && (
                <div>
                  <label className="block text-sm font-semibold text-gray-900 mb-2">
                    Select Reporting Jurisdiction(s)
                  </label>
                  <div className="relative">
                    <select
                      multiple
                      value={selectedJurisdictions}
                      onChange={(e) => {
                        const values = Array.from(e.target.selectedOptions, option => option.value);
                        setSelectedJurisdictions(values);
                      }}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 bg-white text-gray-900"
                      size={6}
                    >
                      {availableJurisdictions.map((jurisdiction) => (
                        <option key={jurisdiction} value={jurisdiction}>
                          {jurisdiction}
                        </option>
                      ))}
                    </select>
                    <p className="mt-2 text-xs text-gray-500">
                      Hold Ctrl (Windows) or Cmd (Mac) to select multiple jurisdictions
                    </p>
                  </div>
                </div>
              )}

              <div className="flex items-center text-sm text-gray-600">
                <Clock className="w-4 h-4 mr-1" />
                <span>Last Scan: {lastScanTime}</span>
              </div>
            </div>

            <div className="flex items-center">
              <button
                onClick={handleRunScan}
                disabled={isScanning || (scanScope === 'selected' && selectedJurisdictions.length === 0)}
                className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors flex items-center font-semibold disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <TrendingUp className="w-5 h-5 mr-2" />
                {isScanning ? 'Scanning...' : 'Run Scan Now'}
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="p-8 space-y-8">
        {aeoiAlerts.length > 0 && (
          <section className="space-y-3">
            {aeoiAlerts.map((alert) => (
              <div
                key={alert.id}
                className={`rounded-lg border-l-4 p-4 flex items-start space-x-3 cursor-pointer transition-all hover:shadow-md ${
                  alert.type === 'urgent'
                    ? 'bg-red-50 border-red-500'
                    : alert.type === 'warning'
                    ? 'bg-yellow-50 border-yellow-500'
                    : 'bg-blue-50 border-blue-500'
                }`}
                onClick={() => alert.actionLink && scrollToSection(alert.actionLink)}
              >
                {alert.type === 'urgent' ? (
                  <AlertCircle className="w-5 h-5 text-red-600 flex-shrink-0 mt-0.5" />
                ) : alert.type === 'warning' ? (
                  <AlertTriangle className="w-5 h-5 text-yellow-600 flex-shrink-0 mt-0.5" />
                ) : (
                  <Info className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
                )}
                <div className="flex-1">
                  <p
                    className={`font-semibold ${
                      alert.type === 'urgent'
                        ? 'text-red-900'
                        : alert.type === 'warning'
                        ? 'text-yellow-900'
                        : 'text-blue-900'
                    }`}
                  >
                    {alert.type === 'urgent' ? 'URGENT' : alert.type === 'warning' ? 'WARNING' : 'INFO'}
                  </p>
                  <p
                    className={`text-sm ${
                      alert.type === 'urgent'
                        ? 'text-red-800'
                        : alert.type === 'warning'
                        ? 'text-yellow-800'
                        : 'text-blue-800'
                    }`}
                  >
                    {alert.message}
                  </p>
                </div>
              </div>
            ))}
          </section>
        )}

        <section>
          <h2 className="text-xl font-bold text-gray-900 mb-4 flex items-center">
            <Shield className="w-6 h-6 text-blue-600 mr-2" />
            Executive Summary - At-a-Glance
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <button
              onClick={() => scrollToSection('classification')}
              className="bg-white rounded-xl shadow-sm border-2 border-red-200 hover:border-red-400 p-6 hover:shadow-lg transition-all cursor-pointer text-left group"
            >
              <div className="flex items-start justify-between mb-3">
                <div className="w-12 h-12 rounded-lg bg-red-100 flex items-center justify-center group-hover:scale-110 transition-transform">
                  <AlertCircle className="w-6 h-6 text-red-600" />
                </div>
                <span className="text-3xl font-bold text-red-600">
                  {aeoiSummary.entitiesRequiringAction}
                </span>
              </div>
              <h3 className="text-sm font-semibold text-gray-900 mb-1">Entities Requiring</h3>
              <h3 className="text-sm font-semibold text-gray-900">Immediate Action</h3>
            </button>

            <button
              onClick={() => scrollToSection('expiring')}
              className="bg-white rounded-xl shadow-sm border-2 border-yellow-200 hover:border-yellow-400 p-6 hover:shadow-lg transition-all cursor-pointer text-left group"
            >
              <div className="flex items-start justify-between mb-3">
                <div className="w-12 h-12 rounded-lg bg-yellow-100 flex items-center justify-center group-hover:scale-110 transition-transform">
                  <Clock className="w-6 h-6 text-yellow-600" />
                </div>
                <span className="text-3xl font-bold text-yellow-600">
                  {aeoiSummary.certificationsExpiring30Days}
                </span>
              </div>
              <h3 className="text-sm font-semibold text-gray-900 mb-1">Self-Certifications</h3>
              <h3 className="text-sm font-semibold text-gray-900">Expiring in 30 Days</h3>
            </button>

            <button
              onClick={() => scrollToSection('missing')}
              className="bg-white rounded-xl shadow-sm border-2 border-amber-200 hover:border-amber-400 p-6 hover:shadow-lg transition-all cursor-pointer text-left group"
            >
              <div className="flex items-start justify-between mb-3">
                <div className="w-12 h-12 rounded-lg bg-amber-100 flex items-center justify-center group-hover:scale-110 transition-transform">
                  <FileText className="w-6 h-6 text-amber-600" />
                </div>
                <span className="text-3xl font-bold text-amber-600">
                  {aeoiSummary.upcomingReportingDeadlines}
                </span>
              </div>
              <h3 className="text-sm font-semibold text-gray-900 mb-1">Upcoming Reporting</h3>
              <h3 className="text-sm font-semibold text-gray-900">Deadlines</h3>
            </button>

            <div className="bg-white rounded-xl shadow-sm border-2 border-green-200 p-6 text-left">
              <div className="flex items-start justify-between mb-3">
                <div className="w-12 h-12 rounded-lg bg-green-100 flex items-center justify-center">
                  <CheckCircle2 className="w-6 h-6 text-green-600" />
                </div>
                <span className="text-3xl font-bold text-green-600">
                  {aeoiSummary.fullyCompliantEntities}
                </span>
              </div>
              <h3 className="text-sm font-semibold text-gray-900 mb-1">Fully Compliant</h3>
              <h3 className="text-sm font-semibold text-gray-900">Entities</h3>
            </div>
          </div>
        </section>

        <section id="classification" className="scroll-mt-8">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl font-bold text-gray-900 flex items-center">
              <CheckSquare className="w-6 h-6 text-blue-600 mr-2" />
              Automated Detection: Entities Requiring Classification
            </h2>
            <span className="text-sm text-gray-600 bg-white px-3 py-1 rounded-full border border-gray-200">
              {entitiesRequiringClassification.length} entities
            </span>
          </div>
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
            <div className="overflow-x-auto">
              <table className="min-w-full divide-y divide-gray-200">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="px-6 py-3 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">
                      Entity Name
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">
                      Reason for Flagging
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">
                      Suggested Classification
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">
                      Confidence
                    </th>
                    <th className="px-6 py-3 text-right text-xs font-semibold text-gray-700 uppercase tracking-wider">
                      Actions
                    </th>
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-gray-200">
                  {entitiesRequiringClassification.map((entity) => (
                    <tr key={entity.id} className="hover:bg-gray-50 transition-colors">
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div>
                          <div className="text-sm font-semibold text-gray-900">{entity.entityName}</div>
                          <div className="text-xs text-gray-500">{entity.jurisdiction}</div>
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <div className="text-sm text-gray-900">{entity.reasonForFlagging}</div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="text-sm font-medium text-gray-900">{entity.suggestedClassification}</div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <span
                          className={`inline-flex px-3 py-1 text-xs font-semibold rounded-full border ${getConfidenceBadgeColor(
                            entity.confidenceLevel
                          )}`}
                        >
                          {entity.confidenceLevel}
                        </span>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium space-x-2">
                        <button
                          onClick={() => handleQuickClassify(entity)}
                          className="inline-flex items-center px-3 py-1.5 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                        >
                          <CheckSquare className="w-4 h-4 mr-1" />
                          Quick Classify
                        </button>
                        <button className="inline-flex items-center px-3 py-1.5 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors">
                          <Eye className="w-4 h-4 mr-1" />
                          Review
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>

        <section id="missing" className="scroll-mt-8">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl font-bold text-gray-900 flex items-center">
              <FileText className="w-6 h-6 text-amber-600 mr-2" />
              Automated Detection: Missing Self-Certifications
            </h2>
            <span className="text-sm text-gray-600 bg-white px-3 py-1 rounded-full border border-gray-200">
              {missingSelfCertifications.length} missing
            </span>
          </div>
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
            <div className="overflow-x-auto">
              <table className="min-w-full divide-y divide-gray-200">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="px-6 py-3 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">
                      Entity / Account Holder
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">
                      Missing Document
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">
                      Risk Level
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">
                      Days Overdue
                    </th>
                    <th className="px-6 py-3 text-right text-xs font-semibold text-gray-700 uppercase tracking-wider">
                      Actions
                    </th>
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-gray-200">
                  {missingSelfCertifications.map((cert) => (
                    <tr key={cert.id} className="hover:bg-gray-50 transition-colors">
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div>
                          <div className="text-sm font-semibold text-gray-900">{cert.entityName}</div>
                          <div className="text-xs text-gray-500">{cert.jurisdiction}</div>
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <span
                          className={`inline-flex px-3 py-1 text-xs font-semibold rounded-full border ${getDocumentTypeBadge(
                            cert.missingDocumentType
                          )}`}
                        >
                          {cert.missingDocumentType}
                        </span>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <span
                          className={`inline-flex px-3 py-1 text-xs font-semibold rounded-full border ${getRiskBadgeColor(
                            cert.riskLevel
                          )}`}
                        >
                          {cert.riskLevel}
                        </span>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        {cert.daysOverdue !== null ? (
                          <span className="text-sm font-semibold text-red-600">{cert.daysOverdue} days</span>
                        ) : (
                          <span className="text-sm text-gray-500">Not yet overdue</span>
                        )}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium space-x-2">
                        <button
                          onClick={() => handleCollectDocument(cert)}
                          className="inline-flex items-center px-3 py-1.5 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                        >
                          <FileText className="w-4 h-4 mr-1" />
                          Collect Now
                        </button>
                        <button
                          onClick={() => handleSendReminder(cert)}
                          className="inline-flex items-center px-3 py-1.5 bg-amber-600 text-white rounded-lg hover:bg-amber-700 transition-colors"
                        >
                          <Send className="w-4 h-4 mr-1" />
                          Send Reminder
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>

        <section id="expiring" className="scroll-mt-8">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl font-bold text-gray-900 flex items-center">
              <Clock className="w-6 h-6 text-yellow-600 mr-2" />
              Automated Detection: Expiring Documents
            </h2>
            <span className="text-sm text-gray-600 bg-white px-3 py-1 rounded-full border border-gray-200">
              {expiringDocuments.length} expiring soon
            </span>
          </div>
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
            <div className="overflow-x-auto">
              <table className="min-w-full divide-y divide-gray-200">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="px-6 py-3 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">
                      Document Holder
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">
                      Document Type
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">
                      Expiry Date
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">
                      Days Until Expiry
                    </th>
                    <th className="px-6 py-3 text-right text-xs font-semibold text-gray-700 uppercase tracking-wider">
                      Actions
                    </th>
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-gray-200">
                  {expiringDocuments.map((doc) => (
                    <tr key={doc.id} className="hover:bg-gray-50 transition-colors">
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div>
                          <div className="text-sm font-semibold text-gray-900">{doc.documentHolder}</div>
                          <div className="text-xs text-gray-500">{doc.jurisdiction}</div>
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <div className="text-sm text-gray-900">{doc.documentType}</div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="text-sm text-gray-900">
                          {doc.expiryDate.toLocaleDateString('en-US', {
                            month: 'short',
                            day: 'numeric',
                            year: 'numeric'
                          })}
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <span
                          className={`inline-flex items-center px-3 py-1 text-sm font-semibold rounded-full ${getExpiryColor(
                            doc.daysUntilExpiry
                          )}`}
                        >
                          <Clock className="w-4 h-4 mr-1" />
                          {doc.daysUntilExpiry} days
                        </span>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                        <button
                          onClick={() => handleSendRenewal(doc)}
                          className="inline-flex items-center px-3 py-1.5 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors"
                        >
                          <Send className="w-4 h-4 mr-1" />
                          Send Renewal Request
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>
      </div>

      {showClassifyModal && selectedEntity && (
        <QuickClassifyModal
          entity={selectedEntity}
          onClose={() => {
            setShowClassifyModal(false);
            setSelectedEntity(null);
          }}
        />
      )}

      {showDocumentModal && selectedCertification && (
        <DocumentCollectionModal
          certification={selectedCertification}
          onClose={() => {
            setShowDocumentModal(false);
            setSelectedCertification(null);
          }}
        />
      )}

      {showRenewalPanel && selectedDocument && (
        <RenewalRequestPanel
          document={selectedDocument}
          onClose={() => {
            setShowRenewalPanel(false);
            setSelectedDocument(null);
          }}
        />
      )}
    </div>
  );
};

export default AEOIComplianceDashboard;
