import React, { useState } from 'react';
import { X, Send, CheckCircle2, Building2, MapPin, FileText, AlertCircle, Download } from 'lucide-react';
import type { MissingCertification } from '../data/aeoiMockData';
import { useToast } from './shared/ToastContext';

interface DocumentCollectionModalProps {
  certification: MissingCertification;
  onClose: () => void;
}

const DocumentCollectionModal: React.FC<DocumentCollectionModalProps> = ({ certification, onClose }) => {
  const toast = useToast();
  const [selectedMethod, setSelectedMethod] = useState<'email' | 'portal'>('email');
  const [contactEmail, setContactEmail] = useState('compliance@example.com');
  const [includePreFill, setIncludePreFill] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    setTimeout(() => {
      if (selectedMethod === 'email') {
        toast.success('Success', `Document collection request sent to ${contactEmail} for ${certification.entityName} - ${certification.missingDocumentType}`);
      } else {
        toast.success('Success', `Portal link generated for ${certification.entityName} - ${certification.missingDocumentType}. Secure link has been created for document upload`);
      }
      setIsSubmitting(false);
      onClose();
    }, 1000);
  };

  const getDocumentDescription = () => {
    switch (certification.missingDocumentType) {
      case 'CRS':
        return 'Common Reporting Standard self-certification form';
      case 'FATCA':
        return 'FATCA Form W-8BEN-E for entity tax classification';
      case 'Both':
        return 'Both CRS self-certification and FATCA Form W-8BEN-E';
      default:
        return '';
    }
  };

  return (
    <div className="fixed inset-0 bg-black/50 z-50">
      <div className="absolute right-0 top-0 h-full w-full max-w-3xl bg-white shadow-xl">
        <div className="flex flex-col h-full">
          <div className="flex items-center justify-between p-6 border-b border-gray-200">
            <h2 className="text-xl font-bold text-gray-900">Collect Missing Documentation</h2>
            <button onClick={onClose} className="p-2 text-gray-400 hover:text-gray-600 transition-colors">
              <X className="w-5 h-5" />
            </button>
          </div>

        <div className="flex-1 overflow-auto">
          <form onSubmit={handleSubmit} className="p-6 space-y-6">
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
            <h3 className="text-sm font-semibold text-blue-900 mb-3">Entity Information</h3>
            <div className="space-y-2">
              <div className="flex items-start space-x-2">
                <Building2 className="w-4 h-4 text-blue-600 mt-0.5" />
                <div>
                  <p className="text-xs text-blue-700 font-medium">Entity Name</p>
                  <p className="text-sm text-blue-900 font-semibold">{certification.entityName}</p>
                </div>
              </div>
              <div className="flex items-start space-x-2">
                <MapPin className="w-4 h-4 text-blue-600 mt-0.5" />
                <div>
                  <p className="text-xs text-blue-700 font-medium">Jurisdiction</p>
                  <p className="text-sm text-blue-900">{certification.jurisdiction}</p>
                </div>
              </div>
              <div className="flex items-start space-x-2">
                <FileText className="w-4 h-4 text-blue-600 mt-0.5" />
                <div>
                  <p className="text-xs text-blue-700 font-medium">Account Type</p>
                  <p className="text-sm text-blue-900">{certification.accountType}</p>
                </div>
              </div>
            </div>
          </div>

          {certification.daysOverdue !== null && (
            <div className="bg-red-50 border border-red-200 rounded-lg p-4 flex items-start space-x-3">
              <AlertCircle className="w-5 h-5 text-red-600 flex-shrink-0 mt-0.5" />
              <div>
                <h3 className="text-sm font-semibold text-red-900 mb-1">Overdue Notice</h3>
                <p className="text-sm text-red-800">
                  This documentation is overdue by{' '}
                  <span className="font-bold">{certification.daysOverdue} days</span>
                </p>
              </div>
            </div>
          )}

          <div>
            <label className="block text-sm font-semibold text-gray-900 mb-3">
              Missing Documentation <span className="text-red-600">*</span>
            </label>
            <div className="bg-gray-50 border border-gray-200 rounded-lg p-4">
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-sm font-semibold text-gray-900 mb-1">
                    {certification.missingDocumentType === 'Both' ? 'CRS & FATCA' : certification.missingDocumentType}
                  </p>
                  <p className="text-xs text-gray-600">{getDocumentDescription()}</p>
                </div>
                <span
                  className={`px-3 py-1 text-xs font-semibold rounded-full ${
                    certification.riskLevel === 'High'
                      ? 'bg-red-100 text-red-800'
                      : certification.riskLevel === 'Medium'
                      ? 'bg-yellow-100 text-yellow-800'
                      : 'bg-blue-100 text-blue-800'
                  }`}
                >
                  {certification.riskLevel} Risk
                </span>
              </div>
            </div>
          </div>

          <div>
            <label className="block text-sm font-semibold text-gray-900 mb-3">Collection Method</label>
            <div className="space-y-3">
              <label className="flex items-start space-x-3 p-4 border-2 border-gray-200 rounded-lg cursor-pointer hover:bg-gray-50 transition-colors">
                <input
                  type="radio"
                  name="method"
                  value="email"
                  checked={selectedMethod === 'email'}
                  onChange={(e) => setSelectedMethod(e.target.value as 'email')}
                  className="mt-1"
                />
                <div className="flex-1">
                  <p className="text-sm font-semibold text-gray-900">Email Request</p>
                  <p className="text-xs text-gray-600 mt-1">
                    Send pre-populated form to entity contact for completion and signature
                  </p>
                </div>
              </label>

              <label className="flex items-start space-x-3 p-4 border-2 border-gray-200 rounded-lg cursor-pointer hover:bg-gray-50 transition-colors">
                <input
                  type="radio"
                  name="method"
                  value="portal"
                  checked={selectedMethod === 'portal'}
                  onChange={(e) => setSelectedMethod(e.target.value as 'portal')}
                  className="mt-1"
                />
                <div className="flex-1">
                  <p className="text-sm font-semibold text-gray-900">Secure Portal Link</p>
                  <p className="text-xs text-gray-600 mt-1">
                    Generate a secure link for direct upload through client portal
                  </p>
                </div>
              </label>
            </div>
          </div>

          {selectedMethod === 'email' && (
            <div>
              <label className="block text-sm font-semibold text-gray-900 mb-2">
                Contact Email <span className="text-red-600">*</span>
              </label>
              <input
                type="email"
                value={contactEmail}
                onChange={(e) => setContactEmail(e.target.value)}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                placeholder="Enter contact email address"
                required
              />
            </div>
          )}

          <div>
            <label className="flex items-start space-x-3 cursor-pointer">
              <input
                type="checkbox"
                checked={includePreFill}
                onChange={(e) => setIncludePreFill(e.target.checked)}
                className="mt-1"
              />
              <div>
                <p className="text-sm font-semibold text-gray-900">Include Pre-Filled Information</p>
                <p className="text-xs text-gray-600 mt-1">
                  Auto-populate known entity data (name, address, jurisdiction, etc.) to streamline completion
                </p>
              </div>
            </label>
          </div>

          <div className="bg-gray-50 border border-gray-200 rounded-lg p-4">
            <h3 className="text-sm font-semibold text-gray-900 mb-2">What will be included?</h3>
            <ul className="space-y-2 text-sm text-gray-700">
              <li className="flex items-start space-x-2">
                <CheckCircle2 className="w-4 h-4 text-green-600 mt-0.5 flex-shrink-0" />
                <span>Appropriate self-certification form(s)</span>
              </li>
              {includePreFill && (
                <li className="flex items-start space-x-2">
                  <CheckCircle2 className="w-4 h-4 text-green-600 mt-0.5 flex-shrink-0" />
                  <span>Pre-populated entity information from your database</span>
                </li>
              )}
              <li className="flex items-start space-x-2">
                <CheckCircle2 className="w-4 h-4 text-green-600 mt-0.5 flex-shrink-0" />
                <span>Clear instructions for completion</span>
              </li>
              <li className="flex items-start space-x-2">
                <CheckCircle2 className="w-4 h-4 text-green-600 mt-0.5 flex-shrink-0" />
                <span>Submission deadline information</span>
              </li>
              <li className="flex items-start space-x-2">
                <CheckCircle2 className="w-4 h-4 text-green-600 mt-0.5 flex-shrink-0" />
                <span>Automatic reminder system tracking</span>
              </li>
            </ul>
          </div>

          {selectedMethod === 'portal' && (
            <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 flex items-start space-x-3">
              <Download className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
              <div>
                <h3 className="text-sm font-semibold text-blue-900 mb-1">Secure Portal</h3>
                <p className="text-xs text-blue-800">
                  A unique, time-limited secure link will be generated. The link expires in 14 days and can only be
                  used once for document submission.
                </p>
              </div>
            </div>
          )}

          </form>
        </div>

        <div className="border-t border-gray-200 p-6">
          <div className="flex justify-between">
            <div className="ml-auto flex space-x-3">
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2 text-gray-600 border border-gray-300 rounded-lg hover:bg-gray-50"
                disabled={isSubmitting}
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={(e) => {
                  const form = document.querySelector('form');
                  if (form) {
                    form.requestSubmit();
                  }
                }}
                className="flex items-center space-x-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed"
                disabled={isSubmitting}
              >
                {isSubmitting ? (
                  <>Sending...</>
                ) : (
                  <>
                    <Send className="w-5 h-5" />
                    <span>{selectedMethod === 'email' ? 'Send Request' : 'Generate Link'}</span>
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
        </div>
      </div>
    </div>
  );
};

export default DocumentCollectionModal;
