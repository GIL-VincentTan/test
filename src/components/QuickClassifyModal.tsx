import React, { useState } from 'react';
import { X, CheckCircle2, Building2, MapPin, FileText, ChevronLeft, ChevronRight } from 'lucide-react';
import type { EntityClassification } from '../data/aeoiMockData';
import { useToast } from './shared/ToastContext';

interface QuickClassifyModalProps {
  entity: EntityClassification;
  onClose: () => void;
}

const QuickClassifyModal: React.FC<QuickClassifyModalProps> = ({ entity, onClose }) => {
  const toast = useToast();
  const [currentStep, setCurrentStep] = useState(1);
  const [entityType, setEntityType] = useState<'FI' | 'NFE' | ''>('');
  const [fiType, setFiType] = useState('');
  const [nfeType, setNfeType] = useState('');
  const [reportingFI, setReportingFI] = useState(true);
  const [giinNumber, setGiinNumber] = useState('');
  const [selectedJurisdictions, setSelectedJurisdictions] = useState<string[]>([]);
  const [rationale, setRationale] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const availableJurisdictions = [
    'United States',
    'United Kingdom',
    'Australia',
    'Germany',
    'France',
    'Japan',
    'Canada',
    'Singapore',
    'Hong Kong',
    'Switzerland'
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    const classification = entityType === 'FI' ? fiType : nfeType;
    setTimeout(() => {
      toast.success('Success', `Classification applied successfully for ${entity.entityName} as ${entityType === 'FI' ? 'Financial Institution' : 'Non-Financial Entity'} - ${classification}`);
      setIsSubmitting(false);
      onClose();
    }, 1000);
  };

  const handleNext = () => {
    if (currentStep < 3) {
      setCurrentStep(currentStep + 1);
    }
  };

  const handleBack = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
    }
  };

  const canProceedToStep2 = entityType !== '';
  const canProceedToStep3 = entityType === 'FI' ? fiType !== '' : nfeType !== '';
  const canSubmit = canProceedToStep3 && (entityType === 'FI' ? (reportingFI ? giinNumber !== '' : true) : true);

  return (
    <div className="fixed inset-0 bg-black/50 z-50">
      <div className="absolute right-0 top-0 h-full w-full max-w-3xl bg-white shadow-xl">
        <div className="flex flex-col h-full">
          <div className="flex items-center justify-between p-6 border-b border-gray-200">
            <h2 className="text-xl font-bold text-gray-900">Quick Classify Entity</h2>
            <button
              onClick={onClose}
              className="p-2 text-gray-400 hover:text-gray-600 transition-colors"
            >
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
                  <p className="text-sm text-blue-900 font-semibold">{entity.entityName}</p>
                </div>
              </div>
              <div className="flex items-start space-x-2">
                <MapPin className="w-4 h-4 text-blue-600 mt-0.5" />
                <div>
                  <p className="text-xs text-blue-700 font-medium">Jurisdiction</p>
                  <p className="text-sm text-blue-900">{entity.jurisdiction}</p>
                </div>
              </div>
              <div className="flex items-start space-x-2">
                <FileText className="w-4 h-4 text-blue-600 mt-0.5" />
                <div>
                  <p className="text-xs text-blue-700 font-medium">Entity Type</p>
                  <p className="text-sm text-blue-900">{entity.entityType}</p>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
            <h3 className="text-sm font-semibold text-yellow-900 mb-2">Reason for Flagging</h3>
            <p className="text-sm text-yellow-800">{entity.reasonForFlagging}</p>
            <p className="text-xs text-yellow-700 mt-2">
              <span className="font-semibold">Suggested:</span> {entity.suggestedClassification} (Confidence: {entity.confidenceLevel})
            </p>
          </div>

          <div className="flex items-center space-x-2 mb-4">
            <div className="flex-1 flex items-center space-x-2">
              {[1, 2, 3].map((step) => (
                <React.Fragment key={step}>
                  <div
                    className={`flex items-center justify-center w-8 h-8 rounded-full font-semibold text-sm ${
                      currentStep >= step ? 'bg-blue-600 text-white' : 'bg-gray-200 text-gray-500'
                    }`}
                  >
                    {step}
                  </div>
                  {step < 3 && (
                    <div className={`flex-1 h-1 ${currentStep > step ? 'bg-blue-600' : 'bg-gray-200'}`} />
                  )}
                </React.Fragment>
              ))}
            </div>
          </div>

          {currentStep === 1 && (
            <div className="space-y-4">
              <h4 className="font-semibold text-gray-900">Step 1: Entity Type</h4>
              <div className="space-y-3">
                <label className="flex items-start space-x-3 p-4 border-2 border-gray-200 rounded-lg hover:bg-gray-50 cursor-pointer transition-colors">
                  <input
                    type="radio"
                    name="entityType"
                    value="FI"
                    checked={entityType === 'FI'}
                    onChange={(e) => setEntityType(e.target.value as 'FI')}
                    className="mt-1 w-4 h-4 text-blue-600"
                  />
                  <div className="flex-1">
                    <span className="font-semibold text-gray-900">Financial Institution</span>
                    <p className="text-sm text-gray-600 mt-1">Banks, investment entities, insurance companies, custodial institutions</p>
                  </div>
                </label>
                <label className="flex items-start space-x-3 p-4 border-2 border-gray-200 rounded-lg hover:bg-gray-50 cursor-pointer transition-colors">
                  <input
                    type="radio"
                    name="entityType"
                    value="NFE"
                    checked={entityType === 'NFE'}
                    onChange={(e) => setEntityType(e.target.value as 'NFE')}
                    className="mt-1 w-4 h-4 text-blue-600"
                  />
                  <div className="flex-1">
                    <span className="font-semibold text-gray-900">Non-Financial Entity (NFE)</span>
                    <p className="text-sm text-gray-600 mt-1">Operating companies, holding companies, active or passive NFEs</p>
                  </div>
                </label>
              </div>
            </div>
          )}

          {currentStep === 2 && entityType === 'FI' && (
            <div className="space-y-4">
              <h4 className="font-semibold text-gray-900">Step 2: Financial Institution Type</h4>
              <div className="space-y-3">
                <label className="flex items-start space-x-3 p-3 border border-gray-200 rounded-lg hover:bg-gray-50 cursor-pointer">
                  <input
                    type="radio"
                    name="fiType"
                    value="Custodial Institution"
                    checked={fiType === 'Custodial Institution'}
                    onChange={(e) => setFiType(e.target.value)}
                    className="mt-1 w-4 h-4 text-blue-600"
                  />
                  <div>
                    <span className="font-medium text-gray-900">Custodial Institution</span>
                    <p className="text-sm text-gray-600">Holds financial assets for account of others</p>
                  </div>
                </label>
                <label className="flex items-start space-x-3 p-3 border border-gray-200 rounded-lg hover:bg-gray-50 cursor-pointer">
                  <input
                    type="radio"
                    name="fiType"
                    value="Depository Institution"
                    checked={fiType === 'Depository Institution'}
                    onChange={(e) => setFiType(e.target.value)}
                    className="mt-1 w-4 h-4 text-blue-600"
                  />
                  <div>
                    <span className="font-medium text-gray-900">Depository Institution</span>
                    <p className="text-sm text-gray-600">Accepts deposits in ordinary course of banking business</p>
                  </div>
                </label>
                <label className="flex items-start space-x-3 p-3 border border-gray-200 rounded-lg hover:bg-gray-50 cursor-pointer">
                  <input
                    type="radio"
                    name="fiType"
                    value="Investment Entity"
                    checked={fiType === 'Investment Entity'}
                    onChange={(e) => setFiType(e.target.value)}
                    className="mt-1 w-4 h-4 text-blue-600"
                  />
                  <div>
                    <span className="font-medium text-gray-900">Investment Entity</span>
                    <p className="text-sm text-gray-600">Conducts investment activities for or on behalf of customers</p>
                  </div>
                </label>
                <label className="flex items-start space-x-3 p-3 border border-gray-200 rounded-lg hover:bg-gray-50 cursor-pointer">
                  <input
                    type="radio"
                    name="fiType"
                    value="Specified Insurance Company"
                    checked={fiType === 'Specified Insurance Company'}
                    onChange={(e) => setFiType(e.target.value)}
                    className="mt-1 w-4 h-4 text-blue-600"
                  />
                  <div>
                    <span className="font-medium text-gray-900">Specified Insurance Company</span>
                    <p className="text-sm text-gray-600">Issues cash value insurance or annuity contracts</p>
                  </div>
                </label>
              </div>
            </div>
          )}

          {currentStep === 2 && entityType === 'NFE' && (
            <div className="space-y-4">
              <h4 className="font-semibold text-gray-900">Step 2: NFE Classification</h4>
              <div className="space-y-3">
                <label className="flex items-start space-x-3 p-3 border border-gray-200 rounded-lg hover:bg-gray-50 cursor-pointer">
                  <input
                    type="radio"
                    name="nfeType"
                    value="Active NFE"
                    checked={nfeType === 'Active NFE'}
                    onChange={(e) => setNfeType(e.target.value)}
                    className="mt-1 w-4 h-4 text-blue-600"
                  />
                  <div>
                    <span className="font-medium text-gray-900">Active NFE</span>
                    <p className="text-sm text-gray-600">Operating company with active business activities</p>
                  </div>
                </label>
                <label className="flex items-start space-x-3 p-3 border border-gray-200 rounded-lg hover:bg-gray-50 cursor-pointer">
                  <input
                    type="radio"
                    name="nfeType"
                    value="Passive NFE"
                    checked={nfeType === 'Passive NFE'}
                    onChange={(e) => setNfeType(e.target.value)}
                    className="mt-1 w-4 h-4 text-blue-600"
                  />
                  <div>
                    <span className="font-medium text-gray-900">Passive NFE</span>
                    <p className="text-sm text-gray-600">Primarily receives passive income (investment income, dividends, etc.)</p>
                  </div>
                </label>
              </div>
            </div>
          )}

          {currentStep === 3 && (
            <div className="space-y-4">
              <h4 className="font-semibold text-gray-900">Step 3: Reporting Obligations</h4>

              {entityType === 'FI' && (
                <>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Is this a Reporting Financial Institution?
                    </label>
                    <div className="space-y-2">
                      <label className="flex items-center space-x-3">
                        <input
                          type="radio"
                          name="reportingFI"
                          checked={reportingFI === true}
                          onChange={() => setReportingFI(true)}
                          className="w-4 h-4 text-blue-600"
                        />
                        <span className="text-sm text-gray-700">Yes - Has reporting obligations</span>
                      </label>
                      <label className="flex items-center space-x-3">
                        <input
                          type="radio"
                          name="reportingFI"
                          checked={reportingFI === false}
                          onChange={() => setReportingFI(false)}
                          className="w-4 h-4 text-blue-600"
                        />
                        <span className="text-sm text-gray-700">No - Exempt from reporting</span>
                      </label>
                    </div>
                  </div>

                  {reportingFI && (
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        GIIN Number <span className="text-red-600">*</span>
                      </label>
                      <input
                        type="text"
                        value={giinNumber}
                        onChange={(e) => setGiinNumber(e.target.value)}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                        placeholder="e.g., SG1234.00000.ME.702"
                        required
                      />
                    </div>
                  )}

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Reportable Jurisdictions
                    </label>
                    <div className="space-y-2 max-h-48 overflow-y-auto border border-gray-200 rounded-lg p-3">
                      {availableJurisdictions.map((country) => (
                        <label key={country} className="flex items-center space-x-2">
                          <input
                            type="checkbox"
                            checked={selectedJurisdictions.includes(country)}
                            onChange={(e) => {
                              if (e.target.checked) {
                                setSelectedJurisdictions([...selectedJurisdictions, country]);
                              } else {
                                setSelectedJurisdictions(selectedJurisdictions.filter(j => j !== country));
                              }
                            }}
                            className="w-4 h-4 text-blue-600"
                          />
                          <span className="text-sm text-gray-700">{country}</span>
                        </label>
                      ))}
                    </div>
                  </div>
                </>
              )}

              <div>
                <label className="block text-sm font-semibold text-gray-900 mb-2">
                  Classification Rationale
                </label>
                <textarea
                  value={rationale}
                  onChange={(e) => setRationale(e.target.value)}
                  rows={4}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 resize-none"
                  placeholder="Provide the reasoning for this classification (optional but recommended for audit trail)..."
                />
                <p className="mt-1 text-xs text-gray-500">
                  This will be saved as part of the entity's compliance documentation
                </p>
              </div>

              <div className="bg-gray-50 border border-gray-200 rounded-lg p-4">
                <h3 className="text-sm font-semibold text-gray-900 mb-2">What happens next?</h3>
                <ul className="space-y-2 text-sm text-gray-700">
                  <li className="flex items-start space-x-2">
                    <CheckCircle2 className="w-4 h-4 text-green-600 mt-0.5 flex-shrink-0" />
                    <span>Classification will be applied to the entity record</span>
                  </li>
                  <li className="flex items-start space-x-2">
                    <CheckCircle2 className="w-4 h-4 text-green-600 mt-0.5 flex-shrink-0" />
                    <span>Documentation will be generated automatically</span>
                  </li>
                  <li className="flex items-start space-x-2">
                    <CheckCircle2 className="w-4 h-4 text-green-600 mt-0.5 flex-shrink-0" />
                    <span>Entity will be marked as classified in the system</span>
                  </li>
                  <li className="flex items-start space-x-2">
                    <CheckCircle2 className="w-4 h-4 text-green-600 mt-0.5 flex-shrink-0" />
                    <span>Audit trail will be created with timestamp and user info</span>
                  </li>
                </ul>
              </div>
            </div>
          )}

          </form>
        </div>

        <div className="border-t border-gray-200 p-6">
          <div className="flex justify-between">
            {currentStep > 1 && (
              <button
                type="button"
                onClick={handleBack}
                className="flex items-center space-x-2 px-4 py-2 text-gray-600 border border-gray-300 rounded-lg hover:bg-gray-50"
                disabled={isSubmitting}
              >
                <ChevronLeft className="w-4 h-4" />
                <span>Back</span>
              </button>
            )}
            <div className="ml-auto flex space-x-3">
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2 text-gray-600 border border-gray-300 rounded-lg hover:bg-gray-50"
                disabled={isSubmitting}
              >
                Cancel
              </button>
              {currentStep < 3 ? (
                <button
                  type="button"
                  onClick={handleNext}
                  disabled={currentStep === 1 ? !canProceedToStep2 : !canProceedToStep3}
                  className="flex items-center space-x-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  <span>Next</span>
                  <ChevronRight className="w-4 h-4" />
                </button>
              ) : (
                <button
                  type="button"
                  onClick={(e) => {
                    const form = document.querySelector('form');
                    if (form) {
                      form.requestSubmit();
                    }
                  }}
                  className="flex items-center space-x-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed"
                  disabled={isSubmitting || !canSubmit}
                >
                  {isSubmitting ? (
                    <>Processing...</>
                  ) : (
                    <>
                      <CheckCircle2 className="w-5 h-5" />
                      <span>Apply Classification</span>
                    </>
                  )}
                </button>
              )}
            </div>
          </div>
        </div>
        </div>
      </div>
    </div>
  );
};

export default QuickClassifyModal;
