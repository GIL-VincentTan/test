import React from 'react';
import { X, FileText } from 'lucide-react';

interface GlobalChangePreviewModalProps {
  title: string;
  changes: {
    resignations: string[];
    appointments: string[];
    formsCount: number;
  };
  onCancel: () => void;
  onConfirm: () => void;
  changeLabel?: string;
  removalLabel?: string;
  additionLabel?: string;
}

const GlobalChangePreviewModal: React.FC<GlobalChangePreviewModalProps> = ({
  title,
  changes,
  onCancel,
  onConfirm,
  changeLabel = 'Changes',
  removalLabel = 'Resignations',
  additionLabel = 'Appointments',
}) => {
  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-lg shadow-xl max-w-3xl w-full max-h-[90vh] overflow-hidden">
        <div className="flex items-center justify-between p-6 border-b border-gray-200">
          <h3 className="text-lg font-semibold text-gray-900">Preview Changes - {title}</h3>
          <button
            onClick={onCancel}
            className="p-2 text-gray-400 hover:text-gray-600 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 overflow-y-auto max-h-[calc(90vh-180px)]">
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-6">
            <p className="text-sm text-blue-800">
              You are about to make the following changes:
            </p>
          </div>

          {changes.resignations.length > 0 && (
            <div className="mb-6">
              <h4 className="text-sm font-semibold text-gray-900 uppercase mb-3">
                {removalLabel} ({changes.resignations.length})
              </h4>
              <div className="bg-gray-50 rounded-lg p-4 space-y-2 max-h-60 overflow-y-auto">
                {changes.resignations.map((item, index) => (
                  <div key={index} className="flex items-start">
                    <span className="text-gray-400 mr-2">•</span>
                    <span className="text-sm text-gray-700">{item}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {changes.appointments.length > 0 && (
            <div className="mb-6">
              <h4 className="text-sm font-semibold text-gray-900 uppercase mb-3">
                {additionLabel} ({changes.appointments.length})
              </h4>
              <div className="bg-gray-50 rounded-lg p-4 space-y-2 max-h-60 overflow-y-auto">
                {changes.appointments.map((item, index) => (
                  <div key={index} className="flex items-start">
                    <span className="text-green-500 mr-2">•</span>
                    <span className="text-sm text-gray-700">{item}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          <div className="bg-gray-50 rounded-lg p-4">
            <div className="flex items-center space-x-2 mb-2">
              <FileText className="w-5 h-5 text-gray-600" />
              <h4 className="text-sm font-semibold text-gray-900 uppercase">
                Forms to be Generated
              </h4>
            </div>
            <p className="text-sm text-gray-700 ml-7">
              {changes.formsCount} document{changes.formsCount !== 1 ? 's' : ''} will be automatically generated
            </p>
          </div>
        </div>

        <div className="flex items-center justify-end space-x-3 p-6 border-t border-gray-200">
          <button
            onClick={onCancel}
            className="px-6 py-2 text-gray-600 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
          >
            Cancel
          </button>
          <button
            onClick={onConfirm}
            className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
          >
            Confirm and Execute
          </button>
        </div>
      </div>
    </div>
  );
};

export default GlobalChangePreviewModal;
