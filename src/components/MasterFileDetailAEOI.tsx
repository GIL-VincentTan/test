import React, { useState } from 'react';
import { Shield } from 'lucide-react';
import MasterFileDetailAEOIClassification from './MasterFileDetailAEOIClassification';
import MasterFileDetailAEOIDueDiligence from './MasterFileDetailAEOIDueDiligence';
import MasterFileDetailAEOIReporting from './MasterFileDetailAEOIReporting';

interface MasterFileDetailAEOIProps {
  masterFileId: number | string;
}

const MasterFileDetailAEOI: React.FC<MasterFileDetailAEOIProps> = ({ masterFileId }) => {
  const [activeTab, setActiveTab] = useState('classification');
  const [reportingYear, setReportingYear] = useState('2024');

  // Mock entity data for header
  const entityData = {
    name: 'HSBC Bank Singapore Limited'
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-xl font-bold text-gray-900">AEOI Compliance</h3>
            <p className="text-gray-600 mt-1">{entityData.name}</p>
          </div>
          <div className="flex items-center space-x-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Reporting Year</label>
              <select
                value={reportingYear}
                onChange={(e) => setReportingYear(e.target.value)}
                className="px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value="2024">2024</option>
                <option value="2023">2023</option>
                <option value="2022">2022</option>
                <option value="2021">2021</option>
              </select>
            </div>
          </div>
        </div>
      </div>

      {/* Tab Navigation */}
      <div className="border-b border-gray-200">
        <nav className="flex space-x-8">
          <button
            onClick={() => setActiveTab('classification')}
            className={`py-2 px-1 border-b-2 font-medium text-sm ${
              activeTab === 'classification'
                ? 'border-blue-500 text-blue-600'
                : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
            }`}
          >
            Classification & Status
          </button>
          <button
            onClick={() => setActiveTab('due-diligence')}
            className={`py-2 px-1 border-b-2 font-medium text-sm ${
              activeTab === 'due-diligence'
                ? 'border-blue-500 text-blue-600'
                : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
            }`}
          >
            Due Diligence
          </button>
          <button
            onClick={() => setActiveTab('reporting')}
            className={`py-2 px-1 border-b-2 font-medium text-sm ${
              activeTab === 'reporting'
                ? 'border-blue-500 text-blue-600'
                : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
            }`}
          >
            Reporting
          </button>
        </nav>
      </div>

      {/* Tab Content */}
      {/* Render Active Tab Component */}
      {activeTab === 'classification' && (
        <MasterFileDetailAEOIClassification 
          masterFileId={masterFileId} 
          reportingYear={reportingYear} 
        />
      )}
      
      {activeTab === 'due-diligence' && (
        <MasterFileDetailAEOIDueDiligence 
          masterFileId={masterFileId} 
          reportingYear={reportingYear} 
        />
      )}
      
      {activeTab === 'reporting' && (
        <MasterFileDetailAEOIReporting 
          masterFileId={masterFileId} 
          reportingYear={reportingYear} 
        />
      )}
    </div>
  );
};

export default MasterFileDetailAEOI;