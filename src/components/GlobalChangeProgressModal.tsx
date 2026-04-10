import React, { useState, useEffect } from 'react';
import { CheckCircle, Loader2, Circle, FileText } from 'lucide-react';

interface GlobalChangeProgressModalProps {
  entities: string[];
  totalForms: number;
}

const GlobalChangeProgressModal: React.FC<GlobalChangeProgressModalProps> = ({
  entities,
  totalForms,
}) => {
  const [currentEntityIndex, setCurrentEntityIndex] = useState(0);
  const [entitiesCompleted, setEntitiesCompleted] = useState<string[]>([]);
  const [isGeneratingForms, setIsGeneratingForms] = useState(false);
  const [formsProgress, setFormsProgress] = useState(0);

  useEffect(() => {
    if (currentEntityIndex < entities.length) {
      const timer = setTimeout(() => {
        setEntitiesCompleted(prev => [...prev, entities[currentEntityIndex]]);
        setCurrentEntityIndex(prev => prev + 1);
      }, 400);
      return () => clearTimeout(timer);
    } else if (!isGeneratingForms) {
      const timer = setTimeout(() => {
        setIsGeneratingForms(true);
      }, 300);
      return () => clearTimeout(timer);
    } else if (formsProgress < 100) {
      const timer = setTimeout(() => {
        setFormsProgress(prev => Math.min(prev + 25, 100));
      }, 400);
      return () => clearTimeout(timer);
    }
  }, [currentEntityIndex, entities.length, isGeneratingForms, formsProgress, entities]);

  const remainingEntities = entities.length - currentEntityIndex;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-lg shadow-xl max-w-2xl w-full">
        <div className="p-6 border-b border-gray-200">
          <h3 className="text-lg font-semibold text-gray-900">Executing Global Change...</h3>
        </div>

        <div className="p-6 space-y-6">
          <div>
            <div className="flex items-center justify-between mb-3">
              <h4 className="text-sm font-semibold text-gray-900 uppercase">
                Updating Entities
              </h4>
              {remainingEntities > 0 && (
                <span className="text-sm text-gray-600">{remainingEntities} remaining</span>
              )}
            </div>

            <div className="space-y-2 max-h-60 overflow-y-auto bg-gray-50 rounded-lg p-4">
              {entitiesCompleted.map((entity, index) => (
                <div key={index} className="flex items-center space-x-2 text-sm">
                  <CheckCircle className="w-4 h-4 text-green-600 flex-shrink-0" />
                  <span className="text-gray-700">Updated {entity}</span>
                </div>
              ))}

              {currentEntityIndex < entities.length && (
                <div className="flex items-center space-x-2 text-sm">
                  <Loader2 className="w-4 h-4 text-blue-600 flex-shrink-0 animate-spin" />
                  <span className="text-gray-700">Updating {entities[currentEntityIndex]}...</span>
                </div>
              )}

              {entities.slice(currentEntityIndex + 1).map((entity, index) => (
                <div key={index} className="flex items-center space-x-2 text-sm">
                  <Circle className="w-4 h-4 text-gray-300 flex-shrink-0" />
                  <span className="text-gray-400">{entity}</span>
                </div>
              ))}
            </div>
          </div>

          <div>
            <div className="flex items-center space-x-2 mb-3">
              <FileText className="w-5 h-5 text-gray-600" />
              <h4 className="text-sm font-semibold text-gray-900 uppercase">
                Generating Forms
              </h4>
            </div>

            {!isGeneratingForms ? (
              <div className="flex items-center space-x-2 text-sm text-gray-400 bg-gray-50 rounded-lg p-4">
                <Circle className="w-4 h-4 flex-shrink-0" />
                <span>Waiting for entity updates to complete...</span>
              </div>
            ) : (
              <div className="space-y-3">
                <div className="bg-gray-50 rounded-lg p-4">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm text-gray-700">Progress</span>
                    <span className="text-sm font-medium text-gray-900">{formsProgress}%</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div
                      className="bg-blue-600 h-2 rounded-full transition-all duration-300"
                      style={{ width: `${formsProgress}%` }}
                    />
                  </div>
                </div>

                {formsProgress >= 25 && (
                  <div className="flex items-center space-x-2 text-sm">
                    <CheckCircle className="w-4 h-4 text-green-600 flex-shrink-0" />
                    <span className="text-gray-700">Director Resignation Letters</span>
                  </div>
                )}
                {formsProgress >= 50 && (
                  <div className="flex items-center space-x-2 text-sm">
                    <CheckCircle className="w-4 h-4 text-green-600 flex-shrink-0" />
                    <span className="text-gray-700">Appointment Resolutions</span>
                  </div>
                )}
                {formsProgress >= 75 && (
                  <div className="flex items-center space-x-2 text-sm">
                    <CheckCircle className="w-4 h-4 text-green-600 flex-shrink-0" />
                    <span className="text-gray-700">Companies House Forms</span>
                  </div>
                )}
                {formsProgress >= 100 && (
                  <div className="flex items-center space-x-2 text-sm">
                    <CheckCircle className="w-4 h-4 text-green-600 flex-shrink-0" />
                    <span className="text-gray-700">Updated Registers</span>
                  </div>
                )}

                {formsProgress < 100 && (
                  <div className="flex items-center space-x-2 text-sm">
                    <Loader2 className="w-4 h-4 text-blue-600 flex-shrink-0 animate-spin" />
                    <span className="text-gray-700">Generating documents...</span>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default GlobalChangeProgressModal;
