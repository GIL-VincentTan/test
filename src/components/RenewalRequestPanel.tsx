import React, { useState } from 'react';
import { X, Send, CheckCircle2, Building2, MapPin, FileText, Clock, Download } from 'lucide-react';
import type { ExpiringDocument } from '../data/aeoiMockData';
import { useToast } from './shared/ToastContext';

interface RenewalRequestPanelProps {
  document: ExpiringDocument;
  onClose: () => void;
}

const RenewalRequestPanel: React.FC<RenewalRequestPanelProps> = ({ document, onClose }) => {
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
        toast.success('Success', `Renewal request sent to ${contactEmail} for ${document.documentHolder} - ${document.documentType}`);
      } else {
        toast.success('Success', `Portal link generated for ${document.documentHolder} - ${document.documentType}. Secure link has been created for document renewal`);
      }
      setIsSubmitting(false);
      onClose();
    }, 1000);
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

  return (
    <div className="fixed inset-0 bg-black/50 z-50">
      <div className="absolute right-0 top-0 h-full w-full max-w-3xl bg-white shadow-xl">
        <div className="flex flex-col h-full">
          <div className="flex items-center justify-between p-6 border-b border-gray-200">
            <h2 className="text-xl font-bold text-gray-900">Send Renewal Request</h2>
            <button onClick={onClose} className="p-2 text-gray-400 hover:text-gray-600 transition-colors">
              <X className="w-5 h-5" />
            </button>
          </div>

          <div className="flex-1 overflow-auto">
            <form onSubmit={handleSubmit} className="p-6 space-y-6">
              <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                <h3 className="text-sm font-semibold text-blue-900 mb-3">Document Information</h3>
                <div className="space-y-2">
                  <div className="flex items-start space-x-2">
                    <Building2 className="w-4 h-4 text-blue-600 mt-0.5" />
                    <div>
                      <p className="text-xs text-blue-700 font-medium">Document Holder</p>
                      <p className="text-sm text-blue-900 font-semibold">{document.documentHolder}</p>
                    </div>
                  </div>
                  <div className="flex items-start space-x-2">
                    <MapPin className="w-4 h-4 text-blue-600 mt-0.5" />
                    <div>
                      <p className="text-xs text-blue-700 font-medium">Jurisdiction</p>
                      <p className="text-sm text-blue-900">{document.jurisdiction}</p>
                    </div>
                  </div>
                  <div className="flex items-start space-x-2">
                    <FileText className="w-4 h-4 text-blue-600 mt-0.5" />
                    <div>
                      <p className="text-xs text-blue-700 font-medium">Document Type</p>
                      <p className="text-sm text-blue-900">{document.documentType}</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className={`rounded-lg border-l-4 p-4 flex items-start space-x-3 ${
                document.daysUntilExpiry <= 7
                  ? 'bg-red-50 border-red-500'
                  : document.daysUntilExpiry <= 14
                  ? 'bg-orange-50 border-orange-500'
                  : 'bg-yellow-50 border-yellow-500'
              }`}>
                <Clock className={`w-5 h-5 flex-shrink-0 mt-0.5 ${
                  document.daysUntilExpiry <= 7
                    ? 'text-red-600'
                    : document.daysUntilExpiry <= 14
                    ? 'text-orange-600'
                    : 'text-yellow-600'
                }`} />
                <div>
                  <h3 className={`text-sm font-semibold mb-1 ${
                    document.daysUntilExpiry <= 7
                      ? 'text-red-900'
                      : document.daysUntilExpiry <= 14
                      ? 'text-orange-900'
                      : 'text-yellow-900'
                  }`}>
                    Document Expiring Soon
                  </h3>
                  <p className={`text-sm ${
                    document.daysUntilExpiry <= 7
                      ? 'text-red-800'
                      : document.daysUntilExpiry <= 14
                      ? 'text-orange-800'
                      : 'text-yellow-800'
                  }`}>
                    This document expires in <span className="font-bold">{document.daysUntilExpiry} days</span> on{' '}
                    {document.expiryDate.toLocaleDateString('en-US', {
                      month: 'short',
                      day: 'numeric',
                      year: 'numeric'
                    })}
                  </p>
                  <p className={`text-xs mt-1 ${
                    document.daysUntilExpiry <= 7
                      ? 'text-red-700'
                      : document.daysUntilExpiry <= 14
                      ? 'text-orange-700'
                      : 'text-yellow-700'
                  }`}>
                    Last renewed: {document.lastRenewalDate.toLocaleDateString('en-US', {
                      month: 'short',
                      day: 'numeric',
                      year: 'numeric'
                    })}
                  </p>
                </div>
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-900 mb-3">Request Method</label>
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
                        Send renewal form to document holder contact for completion and signature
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
                        Generate a secure link for direct renewal through client portal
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
                      Auto-populate known document holder data from existing records to streamline renewal
                    </p>
                  </div>
                </label>
              </div>

              <div className="bg-gray-50 border border-gray-200 rounded-lg p-4">
                <h3 className="text-sm font-semibold text-gray-900 mb-2">What will be included?</h3>
                <ul className="space-y-2 text-sm text-gray-700">
                  <li className="flex items-start space-x-2">
                    <CheckCircle2 className="w-4 h-4 text-green-600 mt-0.5 flex-shrink-0" />
                    <span>Appropriate renewal form for {document.documentType}</span>
                  </li>
                  {includePreFill && (
                    <li className="flex items-start space-x-2">
                      <CheckCircle2 className="w-4 h-4 text-green-600 mt-0.5 flex-shrink-0" />
                      <span>Pre-populated information from existing document</span>
                    </li>
                  )}
                  <li className="flex items-start space-x-2">
                    <CheckCircle2 className="w-4 h-4 text-green-600 mt-0.5 flex-shrink-0" />
                    <span>Clear instructions for renewal completion</span>
                  </li>
                  <li className="flex items-start space-x-2">
                    <CheckCircle2 className="w-4 h-4 text-green-600 mt-0.5 flex-shrink-0" />
                    <span>Expiry date and urgency information</span>
                  </li>
                  <li className="flex items-start space-x-2">
                    <CheckCircle2 className="w-4 h-4 text-green-600 mt-0.5 flex-shrink-0" />
                    <span>Automatic follow-up reminder scheduling</span>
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
                      used once for document renewal submission.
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
                  className="flex items-center space-x-2 px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 disabled:opacity-50 disabled:cursor-not-allowed"
                  disabled={isSubmitting}
                >
                  {isSubmitting ? (
                    <>Sending...</>
                  ) : (
                    <>
                      <Send className="w-5 h-5" />
                      <span>{selectedMethod === 'email' ? 'Send Renewal Request' : 'Generate Link'}</span>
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

export default RenewalRequestPanel;
