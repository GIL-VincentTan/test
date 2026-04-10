import React from 'react';
import { CheckCircle, FileText, ClipboardList } from 'lucide-react';
import { useToast } from './shared/ToastContext';

interface GlobalChangeCompletionModalProps {
  entitiesUpdated: number;
  formsGenerated: number;
  auditLogId: string;
  onClose: () => void;
}

const GlobalChangeCompletionModal: React.FC<GlobalChangeCompletionModalProps> = ({
  entitiesUpdated,
  formsGenerated,
  auditLogId,
  onClose,
}) => {
  const toast = useToast();
  const handleViewDocuments = () => {
    toast.info('Info', 'Document viewer would open here in a full implementation');
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-lg shadow-xl max-w-lg w-full">
        <div className="p-6 text-center">
          <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <CheckCircle className="w-10 h-10 text-green-600" />
          </div>

          <h3 className="text-2xl font-bold text-gray-900 mb-2 uppercase tracking-wide">
            Global Change Completed Successfully
          </h3>

          <div className="mt-6 space-y-4">
            <div className="bg-gray-50 rounded-lg p-4">
              <div className="flex items-start space-x-3">
                <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                <div className="text-left">
                  <div className="text-sm font-medium text-gray-900">
                    {entitiesUpdated} {entitiesUpdated === 1 ? 'entity' : 'entities'} updated
                  </div>
                  <div className="text-xs text-gray-600 mt-1">
                    All selected records have been successfully modified
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-gray-50 rounded-lg p-4">
              <div className="flex items-start space-x-3">
                <FileText className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
                <div className="text-left">
                  <div className="text-sm font-medium text-gray-900">
                    {formsGenerated} {formsGenerated === 1 ? 'form' : 'forms'} generated and saved to document repository
                  </div>
                  <div className="text-xs text-gray-600 mt-1">
                    All required documents have been created and are ready for review
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-gray-50 rounded-lg p-4">
              <div className="flex items-start space-x-3">
                <ClipboardList className="w-5 h-5 text-gray-600 flex-shrink-0 mt-0.5" />
                <div className="text-left">
                  <div className="text-sm font-medium text-gray-900">
                    Audit log created: <span className="font-mono text-blue-600">{auditLogId}</span>
                  </div>
                  <div className="text-xs text-gray-600 mt-1">
                    Complete audit trail has been recorded for compliance
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-6 flex justify-center space-x-3">
            <button
              onClick={handleViewDocuments}
              className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
            >
              View Generated Documents
            </button>
            <button
              onClick={onClose}
              className="px-6 py-2 text-gray-600 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
            >
              Close
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default GlobalChangeCompletionModal;
