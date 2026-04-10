import React, { useState } from 'react';
import { Plus, CreditCard as Edit, CheckCircle, Clock, XCircle, X, ChevronLeft, ChevronRight, Building2, Shield, Globe, TrendingUp } from 'lucide-react';

interface MasterFileDetailAEOIClassificationProps {
  masterFileId: number | string;
  reportingYear: string;
}

const MasterFileDetailAEOIClassification: React.FC<MasterFileDetailAEOIClassificationProps> = ({ 
  masterFileId, 
  reportingYear 
}) => {
  const [showSlidePanel, setShowSlidePanel] = useState(false);
  const [panelType, setPanelType] = useState<'classify' | 'edit' | null>(null);
  const [slideStep, setSlideStep] = useState(1);

  // Mock entity data
  const entityData = {
    name: 'HSBC Bank Singapore Limited',
    overallStatus: 'Compliant',
    classification: 'Financial Institution',
    subClassification: 'Custodial Institution',
    reportableJurisdictions: ['United States', 'United Kingdom', 'Australia', 'Germany'],
    fiType: 'Custodial',
    reportingFI: true,
    giinNumber: 'SG1234.00000.ME.702'
  };

  // Mock annual status data
  const annualStatus = [
    {
      year: '2024',
      classification: 'Completed',
      dueDiligence: 'In Progress',
      reporting: 'Not Started',
      status: 'Pending'
    },
    {
      year: '2023',
      classification: 'Completed',
      dueDiligence: 'Completed',
      reporting: 'Filed',
      status: 'Compliant'
    },
    {
      year: '2022',
      classification: 'Completed',
      dueDiligence: 'Completed',
      reporting: 'Filed',
      status: 'Compliant'
    }
  ];

  const handleOpenPanel = (type: 'classify' | 'edit') => {
    setPanelType(type);
    setShowSlidePanel(true);
    setSlideStep(1);
  };

  const getStatusIcon = (status: string) => {
    switch (status.toLowerCase()) {
      case 'compliant':
      case 'completed':
      case 'filed':
        return <CheckCircle className="w-4 h-4 text-green-600" />;
      case 'pending':
      case 'in progress':
        return <Clock className="w-4 h-4 text-yellow-600" />;
      case 'non-compliant':
      case 'not started':
        return <XCircle className="w-4 h-4 text-red-600" />;
      default:
        return <Clock className="w-4 h-4 text-gray-400" />;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status.toLowerCase()) {
      case 'compliant':
      case 'completed':
      case 'filed':
        return 'bg-green-100 text-green-800';
      case 'pending':
      case 'in progress':
        return 'bg-yellow-100 text-yellow-800';
      case 'non-compliant':
      case 'not started':
        return 'bg-red-100 text-red-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <div className="space-y-6">
      {/* AEOI Status Overview */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200">
        <div className="p-6 border-b border-gray-200">
          <h4 className="text-lg font-semibold text-gray-900">AEOI Status Overview</h4>
        </div>
        <div className="p-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="text-center">
              <div className="flex items-center justify-center mb-2">
                {getStatusIcon(entityData.overallStatus)}
                <span className="ml-2 font-semibold text-gray-900">Overall Status</span>
              </div>
              <span className={`px-3 py-1 rounded-full text-sm font-medium ${getStatusColor(entityData.overallStatus)}`}>
                {entityData.overallStatus}
              </span>
            </div>
            <div className="text-center">
              <div className="flex items-center justify-center mb-2">
                <Building2 className="w-4 h-4 text-blue-600" />
                <span className="ml-2 font-semibold text-gray-900">Classification</span>
              </div>
              <p className="text-sm text-gray-600">{entityData.classification}</p>
            </div>
            <div className="text-center">
              <div className="flex items-center justify-center mb-2">
                <Shield className="w-4 h-4 text-purple-600" />
                <span className="ml-2 font-semibold text-gray-900">Sub-Classification</span>
              </div>
              <p className="text-sm text-gray-600">{entityData.subClassification}</p>
            </div>
            <div className="text-center">
              <div className="flex items-center justify-center mb-2">
                <Globe className="w-4 h-4 text-green-600" />
                <span className="ml-2 font-semibold text-gray-900">Jurisdictions</span>
              </div>
              <p className="text-sm text-gray-600">{entityData.reportableJurisdictions.length} Countries</p>
            </div>
          </div>
        </div>
      </div>

      {/* Classification Details */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200">
        <div className="p-6 border-b border-gray-200">
          <div className="flex items-center justify-between">
            <h4 className="text-lg font-semibold text-gray-900">Classification Details</h4>
            <button
              onClick={() => handleOpenPanel('edit')}
              className="flex items-center space-x-2 px-3 py-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
            >
              <Edit className="w-4 h-4" />
              <span>Edit Classification</span>
            </button>
          </div>
        </div>
        <div className="p-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <h5 className="font-medium text-gray-900 mb-3">Financial Institution Details</h5>
              <div className="space-y-3">
                <div className="flex justify-between">
                  <span className="text-gray-600">FI Type:</span>
                  <span className="font-medium">{entityData.fiType}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Reporting FI:</span>
                  <span className="font-medium">{entityData.reportingFI ? 'Yes' : 'No'}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">GIIN Number:</span>
                  <span className="font-medium font-mono text-sm">{entityData.giinNumber}</span>
                </div>
              </div>
            </div>
            <div>
              <h5 className="font-medium text-gray-900 mb-3">Reportable Jurisdictions</h5>
              <div className="space-y-2">
                {entityData.reportableJurisdictions.map((jurisdiction, index) => (
                  <div key={index} className="flex items-center space-x-2">
                    <Globe className="w-4 h-4 text-blue-600" />
                    <span className="text-sm">{jurisdiction}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Annual Status */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200">
        <div className="p-6 border-b border-gray-200">
          <div className="flex items-center justify-between">
            <h4 className="text-lg font-semibold text-gray-900">Annual Status</h4>
            <button
              onClick={() => handleOpenPanel('classify')}
              className="flex items-center space-x-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
            >
              <Shield className="w-4 h-4" />
              <span>Classification Wizard</span>
            </button>
          </div>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Year</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Classification</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Due Diligence</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Reporting</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {annualStatus.map((year) => (
                <tr key={year.year} className="hover:bg-gray-50">
                  <td className="px-6 py-4 text-sm font-medium text-gray-900">{year.year}</td>
                  <td className="px-6 py-4">
                    <div className="flex items-center space-x-2">
                      {getStatusIcon(year.classification)}
                      <span className="text-sm">{year.classification}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center space-x-2">
                      {getStatusIcon(year.dueDiligence)}
                      <span className="text-sm">{year.dueDiligence}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center space-x-2">
                      {getStatusIcon(year.reporting)}
                      <span className="text-sm">{year.reporting}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(year.status)}`}>
                      {year.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Classification Wizard Slide Panel */}
      {showSlidePanel && (
        <div className="fixed inset-0 bg-black bg-opacity-50 z-50">
          <div className="absolute right-0 top-0 h-full w-full max-w-3xl bg-white shadow-xl">
            <div className="flex flex-col h-full">
              {/* Header */}
              <div className="flex items-center justify-between p-6 border-b border-gray-200">
                <h3 className="text-lg font-semibold text-gray-900">
                  {panelType === 'classify' ? 'Entity Classification Wizard' : 'Edit Classification'}
                </h3>
                <button
                  onClick={() => setShowSlidePanel(false)}
                  className="p-2 text-gray-400 hover:text-gray-600"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Content */}
              <div className="flex-1 overflow-auto p-6">
                {panelType === 'classify' && (
                  <div className="space-y-6">
                    <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                      <h4 className="font-medium text-blue-800 mb-2">Classification Wizard</h4>
                      <p className="text-sm text-blue-700">
                        This wizard will help determine the correct AEOI classification based on OECD CRS rules.
                      </p>
                    </div>

                    {slideStep === 1 && (
                      <div className="space-y-4">
                        <h4 className="font-medium text-gray-900">Step 1: Entity Type</h4>
                        <div className="space-y-3">
                          <label className="flex items-center space-x-3 p-3 border border-gray-200 rounded-lg hover:bg-gray-50 cursor-pointer">
                            <input type="radio" name="entityType" className="w-4 h-4 text-blue-600" />
                            <div>
                              <span className="font-medium">Financial Institution</span>
                              <p className="text-sm text-gray-600">Banks, investment entities, insurance companies</p>
                            </div>
                          </label>
                          <label className="flex items-center space-x-3 p-3 border border-gray-200 rounded-lg hover:bg-gray-50 cursor-pointer">
                            <input type="radio" name="entityType" className="w-4 h-4 text-blue-600" />
                            <div>
                              <span className="font-medium">Non-Financial Entity (NFE)</span>
                              <p className="text-sm text-gray-600">Operating companies, holding companies</p>
                            </div>
                          </label>
                        </div>
                      </div>
                    )}

                    {slideStep === 2 && (
                      <div className="space-y-4">
                        <h4 className="font-medium text-gray-900">Step 2: Financial Institution Type</h4>
                        <div className="space-y-3">
                          <label className="flex items-center space-x-3 p-3 border border-gray-200 rounded-lg hover:bg-gray-50 cursor-pointer">
                            <input type="radio" name="fiType" className="w-4 h-4 text-blue-600" defaultChecked />
                            <div>
                              <span className="font-medium">Custodial Institution</span>
                              <p className="text-sm text-gray-600">Holds financial assets for others</p>
                            </div>
                          </label>
                          <label className="flex items-center space-x-3 p-3 border border-gray-200 rounded-lg hover:bg-gray-50 cursor-pointer">
                            <input type="radio" name="fiType" className="w-4 h-4 text-blue-600" />
                            <div>
                              <span className="font-medium">Depository Institution</span>
                              <p className="text-sm text-gray-600">Accepts deposits in ordinary course of business</p>
                            </div>
                          </label>
                          <label className="flex items-center space-x-3 p-3 border border-gray-200 rounded-lg hover:bg-gray-50 cursor-pointer">
                            <input type="radio" name="fiType" className="w-4 h-4 text-blue-600" />
                            <div>
                              <span className="font-medium">Investment Entity</span>
                              <p className="text-sm text-gray-600">Conducts investment activities for customers</p>
                            </div>
                          </label>
                          <label className="flex items-center space-x-3 p-3 border border-gray-200 rounded-lg hover:bg-gray-50 cursor-pointer">
                            <input type="radio" name="fiType" className="w-4 h-4 text-blue-600" />
                            <div>
                              <span className="font-medium">Specified Insurance Company</span>
                              <p className="text-sm text-gray-600">Issues cash value insurance contracts</p>
                            </div>
                          </label>
                        </div>
                      </div>
                    )}

                    {slideStep === 3 && (
                      <div className="space-y-4">
                        <h4 className="font-medium text-gray-900">Step 3: Reporting Obligations</h4>
                        <div className="space-y-4">
                          <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">
                              Is this a Reporting Financial Institution?
                            </label>
                            <div className="space-y-2">
                              <label className="flex items-center space-x-3">
                                <input type="radio" name="reportingFI" className="w-4 h-4 text-blue-600" defaultChecked />
                                <span>Yes - Has reporting obligations</span>
                              </label>
                              <label className="flex items-center space-x-3">
                                <input type="radio" name="reportingFI" className="w-4 h-4 text-blue-600" />
                                <span>No - Exempt from reporting</span>
                              </label>
                            </div>
                          </div>
                          <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">GIIN Number</label>
                            <input
                              type="text"
                              defaultValue={entityData.giinNumber}
                              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                              placeholder="e.g., SG1234.00000.ME.702"
                            />
                          </div>
                          <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">
                              Reportable Jurisdictions
                            </label>
                            <div className="space-y-2 max-h-32 overflow-y-auto border border-gray-200 rounded-lg p-3">
                              {['United States', 'United Kingdom', 'Australia', 'Germany', 'France', 'Japan', 'Canada'].map((country) => (
                                <label key={country} className="flex items-center space-x-2">
                                  <input 
                                    type="checkbox" 
                                    className="w-4 h-4 text-blue-600" 
                                    defaultChecked={entityData.reportableJurisdictions.includes(country)}
                                  />
                                  <span className="text-sm">{country}</span>
                                </label>
                              ))}
                            </div>
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                )}

                {panelType === 'edit' && (
                  <div className="space-y-6">
                    <div className="bg-orange-50 border border-orange-200 rounded-lg p-4">
                      <h4 className="font-medium text-orange-800 mb-2">Edit Classification</h4>
                      <p className="text-sm text-orange-700">
                        Modify the AEOI classification for this entity. Changes may affect reporting obligations.
                      </p>
                    </div>

                    <div className="space-y-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Entity Classification</label>
                        <select
                          defaultValue={entityData.classification}
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                        >
                          <option value="Financial Institution">Financial Institution</option>
                          <option value="Non-Financial Entity">Non-Financial Entity</option>
                        </select>
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Sub-Classification</label>
                        <select
                          defaultValue={entityData.subClassification}
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                        >
                          <option value="Custodial Institution">Custodial Institution</option>
                          <option value="Depository Institution">Depository Institution</option>
                          <option value="Investment Entity">Investment Entity</option>
                          <option value="Specified Insurance Company">Specified Insurance Company</option>
                        </select>
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">GIIN Number</label>
                        <input
                          type="text"
                          defaultValue={entityData.giinNumber}
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                        />
                      </div>
                      <div className="flex items-center space-x-2">
                        <input
                          type="checkbox"
                          id="reporting-fi"
                          defaultChecked={entityData.reportingFI}
                          className="w-4 h-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
                        />
                        <label htmlFor="reporting-fi" className="text-sm text-gray-700">
                          This is a Reporting Financial Institution
                        </label>
                      </div>
                    </div>
                  </div>
                )}
              </div>

              {/* Footer */}
              <div className="border-t border-gray-200 p-6">
                <div className="flex justify-between">
                  {slideStep > 1 && panelType === 'classify' && (
                    <button
                      onClick={() => setSlideStep(slideStep - 1)}
                      className="flex items-center space-x-2 px-4 py-2 text-gray-600 border border-gray-300 rounded-lg hover:bg-gray-50"
                    >
                      <ChevronLeft className="w-4 h-4" />
                      <span>Back</span>
                    </button>
                  )}
                  <div className="ml-auto flex space-x-3">
                    <button
                      onClick={() => setShowSlidePanel(false)}
                      className="px-4 py-2 text-gray-600 border border-gray-300 rounded-lg hover:bg-gray-50"
                    >
                      Cancel
                    </button>
                    <button
                      onClick={() => {
                        if (panelType === 'classify' && slideStep < 3) {
                          setSlideStep(slideStep + 1);
                        } else {
                          setShowSlidePanel(false);
                        }
                      }}
                      className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
                    >
                      {panelType === 'classify' && slideStep < 3 ? 'Next' : 'Save'}
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default MasterFileDetailAEOIClassification;