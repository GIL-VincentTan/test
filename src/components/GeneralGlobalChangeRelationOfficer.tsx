import React, { useState } from 'react';
import { Search, Calendar } from 'lucide-react';
import GlobalChangePreviewModal from './GlobalChangePreviewModal';
import GlobalChangeProgressModal from './GlobalChangeProgressModal';
import GlobalChangeCompletionModal from './GlobalChangeCompletionModal';

interface Officer {
  id: string;
  name: string;
  type: string;
}

interface AffectedRecord {
  id: string;
  entityName: string;
  relationship: string;
  currentOfficer: string;
}

const mockOfficers: Officer[] = [
  { id: '1', name: 'John Smith', type: 'Individual' },
  { id: '2', name: 'Sarah Chen', type: 'Individual' },
  { id: '3', name: 'Michael Brown', type: 'Individual' },
  { id: '4', name: 'David Wilson', type: 'Individual' },
  { id: '5', name: 'Emily Davis', type: 'Individual' },
  { id: '6', name: 'Robert Johnson', type: 'Individual' },
  { id: '7', name: 'Linda Martinez', type: 'Individual' },
  { id: '8', name: 'James Anderson', type: 'Individual' },
  { id: '9', name: 'Patricia Taylor', type: 'Individual' },
  { id: '10', name: 'Christopher Lee', type: 'Individual' },
];

const mockAffectedRecords: AffectedRecord[] = [
  { id: '1', entityName: 'ABC Holdings Ltd', relationship: 'Director', currentOfficer: 'John Smith' },
  { id: '2', entityName: 'XYZ Subsidiary Inc', relationship: 'Director', currentOfficer: 'John Smith' },
  { id: '3', entityName: 'DEF Trust', relationship: 'Trustee', currentOfficer: 'John Smith' },
  { id: '4', entityName: 'GHI Limited', relationship: 'Company Secretary', currentOfficer: 'John Smith' },
  { id: '5', entityName: 'JKL Corporation', relationship: 'Director', currentOfficer: 'John Smith' },
  { id: '6', entityName: 'MNO Holdings', relationship: 'UBO', currentOfficer: 'John Smith' },
  { id: '7', entityName: 'PQR Ltd', relationship: 'Director', currentOfficer: 'John Smith' },
  { id: '8', entityName: 'STU Enterprise', relationship: 'Shareholder', currentOfficer: 'John Smith' },
];

const GeneralGlobalChangeRelationOfficer: React.FC = () => {
  const [currentOfficer, setCurrentOfficer] = useState('1');
  const [action, setAction] = useState<'resign-only' | 'resign-appoint'>('resign-only');
  const [newOfficer, setNewOfficer] = useState('2');
  const [effectiveDate, setEffectiveDate] = useState('2024-03-15');
  const [relationshipTypes, setRelationshipTypes] = useState({
    director: true,
    companySecretary: true,
    shareholder: true,
    ubo: true,
  });
  const [selectedRecords, setSelectedRecords] = useState<string[]>([]);
  const [affectedRecords, setAffectedRecords] = useState<AffectedRecord[]>([]);
  const [hasSearched, setHasSearched] = useState(false);

  const [formTypes, setFormTypes] = useState({
    resignationLetter: true,
    appointmentResolution: true,
    companiesHouseForm: true,
    registerOfDirectors: true,
  });

  const [showPreviewModal, setShowPreviewModal] = useState(false);
  const [showProgressModal, setShowProgressModal] = useState(false);
  const [showCompletionModal, setShowCompletionModal] = useState(false);

  const handleSearch = () => {
    setAffectedRecords(mockAffectedRecords);
    setSelectedRecords(mockAffectedRecords.map(r => r.id));
    setHasSearched(true);
  };

  const handleSelectAll = (checked: boolean) => {
    if (checked) {
      setSelectedRecords(affectedRecords.map(r => r.id));
    } else {
      setSelectedRecords([]);
    }
  };

  const handleRecordToggle = (id: string) => {
    setSelectedRecords(prev =>
      prev.includes(id) ? prev.filter(rid => rid !== id) : [...prev, id]
    );
  };

  const handlePreviewChanges = () => {
    setShowPreviewModal(true);
  };

  const handleConfirmExecution = () => {
    setShowPreviewModal(false);
    setShowProgressModal(true);

    setTimeout(() => {
      setShowProgressModal(false);
      setShowCompletionModal(true);
    }, 4000);
  };

  const handleCloseCompletion = () => {
    setShowCompletionModal(false);
    setCurrentOfficer('1');
    setAction('resign-only');
    setNewOfficer('2');
    setEffectiveDate('2024-03-15');
    setSelectedRecords([]);
    setAffectedRecords([]);
    setHasSearched(false);
  };

  const selectedOfficerName = mockOfficers.find(o => o.id === currentOfficer)?.name || '';
  const newOfficerName = mockOfficers.find(o => o.id === newOfficer)?.name || '';
  const selectedRecordsData = affectedRecords.filter(r => selectedRecords.includes(r.id));

  return (
    <div className="flex-1 flex overflow-hidden">
      <div className="w-80 bg-white border-r border-gray-200 p-6 overflow-y-auto">
        <h3 className="text-sm font-semibold text-gray-900 mb-4 uppercase">
          Relation/Officer Global Change
        </h3>

        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Current Officer
            </label>
            <select
              value={currentOfficer}
              onChange={(e) => setCurrentOfficer(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              {mockOfficers.map(officer => (
                <option key={officer.id} value={officer.id}>
                  {officer.name}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Action
            </label>
            <div className="space-y-2">
              <label className="flex items-center">
                <input
                  type="radio"
                  checked={action === 'resign-only'}
                  onChange={() => setAction('resign-only')}
                  className="mr-2"
                />
                <span className="text-sm text-gray-700">Resign Only</span>
              </label>
              <label className="flex items-center">
                <input
                  type="radio"
                  checked={action === 'resign-appoint'}
                  onChange={() => setAction('resign-appoint')}
                  className="mr-2"
                />
                <span className="text-sm text-gray-700">Resign & Appoint New Officer</span>
              </label>
            </div>
          </div>

          {action === 'resign-appoint' && (
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                New Officer
              </label>
              <select
                value={newOfficer}
                onChange={(e) => setNewOfficer(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                {mockOfficers.map(officer => (
                  <option key={officer.id} value={officer.id}>
                    {officer.name}
                  </option>
                ))}
              </select>
            </div>
          )}

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Effective Date
            </label>
            <div className="relative">
              <input
                type="date"
                value={effectiveDate}
                onChange={(e) => setEffectiveDate(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
              <Calendar className="w-4 h-4 text-gray-400 absolute right-3 top-1/2 transform -translate-y-1/2 pointer-events-none" />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Relationship Types to Change
            </label>
            <div className="space-y-2">
              <label className="flex items-center">
                <input
                  type="checkbox"
                  checked={relationshipTypes.director}
                  onChange={(e) => setRelationshipTypes({ ...relationshipTypes, director: e.target.checked })}
                  className="rounded mr-2"
                />
                <span className="text-sm text-gray-700">Director</span>
              </label>
              <label className="flex items-center">
                <input
                  type="checkbox"
                  checked={relationshipTypes.companySecretary}
                  onChange={(e) => setRelationshipTypes({ ...relationshipTypes, companySecretary: e.target.checked })}
                  className="rounded mr-2"
                />
                <span className="text-sm text-gray-700">Company Secretary</span>
              </label>
              <label className="flex items-center">
                <input
                  type="checkbox"
                  checked={relationshipTypes.shareholder}
                  onChange={(e) => setRelationshipTypes({ ...relationshipTypes, shareholder: e.target.checked })}
                  className="rounded mr-2"
                />
                <span className="text-sm text-gray-700">Shareholder</span>
              </label>
              <label className="flex items-center">
                <input
                  type="checkbox"
                  checked={relationshipTypes.ubo}
                  onChange={(e) => setRelationshipTypes({ ...relationshipTypes, ubo: e.target.checked })}
                  className="rounded mr-2"
                />
                <span className="text-sm text-gray-700">Ultimate Beneficial Owner</span>
              </label>
            </div>
          </div>

          <button
            onClick={handleSearch}
            className="w-full flex items-center justify-center space-x-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
          >
            <Search className="w-4 h-4" />
            <span>Search Affected Entities</span>
          </button>
        </div>
      </div>

      <div className="flex-1 flex flex-col overflow-hidden">
        <div className="flex-1 overflow-y-auto p-6">
          <div className="bg-white rounded-lg shadow-sm border border-gray-200">
            <div className="p-4 border-b border-gray-200">
              <div className="flex items-center justify-between">
                <h3 className="text-sm font-semibold text-gray-900 uppercase">
                  Affected Records {hasSearched && `(${affectedRecords.length} entities found)`}
                </h3>
                {hasSearched && affectedRecords.length > 0 && (
                  <div className="flex space-x-4">
                    <button
                      onClick={() => handleSelectAll(true)}
                      className="text-sm text-blue-600 hover:text-blue-800"
                    >
                      Select All
                    </button>
                    <button
                      onClick={() => handleSelectAll(false)}
                      className="text-sm text-gray-600 hover:text-gray-800"
                    >
                      Clear All
                    </button>
                  </div>
                )}
              </div>
            </div>

            {!hasSearched ? (
              <div className="p-8 text-center text-gray-500">
                <p>Click "Search Affected Entities" to view records</p>
              </div>
            ) : affectedRecords.length === 0 ? (
              <div className="p-8 text-center text-gray-500">
                <p>No affected records found</p>
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="bg-gray-50 border-b border-gray-200">
                    <tr>
                      <th className="px-6 py-3 text-left">
                        <input
                          type="checkbox"
                          checked={selectedRecords.length === affectedRecords.length}
                          onChange={(e) => handleSelectAll(e.target.checked)}
                          className="rounded"
                        />
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                        Entity Name
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                        Relationship
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                        Current Officer
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-200">
                    {affectedRecords.map((record) => (
                      <tr key={record.id} className="hover:bg-gray-50">
                        <td className="px-6 py-4">
                          <input
                            type="checkbox"
                            checked={selectedRecords.includes(record.id)}
                            onChange={() => handleRecordToggle(record.id)}
                            className="rounded"
                          />
                        </td>
                        <td className="px-6 py-4 text-sm text-gray-900">{record.entityName}</td>
                        <td className="px-6 py-4 text-sm text-gray-900">{record.relationship}</td>
                        <td className="px-6 py-4 text-sm text-gray-900">{record.currentOfficer}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </div>

        <div className="bg-white border-t border-gray-200 p-6">
          <div className="space-y-4">
            <div>
              <h4 className="text-sm font-semibold text-gray-900 mb-3 uppercase">Forms to Generate:</h4>
              <div className="grid grid-cols-2 gap-3">
                <label className="flex items-center">
                  <input
                    type="checkbox"
                    checked={formTypes.resignationLetter}
                    onChange={(e) => setFormTypes({ ...formTypes, resignationLetter: e.target.checked })}
                    className="rounded mr-2"
                  />
                  <span className="text-sm text-gray-700">Director Resignation Letter ({selectedRecords.length})</span>
                </label>
                {action === 'resign-appoint' && (
                  <label className="flex items-center">
                    <input
                      type="checkbox"
                      checked={formTypes.appointmentResolution}
                      onChange={(e) => setFormTypes({ ...formTypes, appointmentResolution: e.target.checked })}
                      className="rounded mr-2"
                    />
                    <span className="text-sm text-gray-700">Appointment Resolution ({selectedRecords.length})</span>
                  </label>
                )}
                <label className="flex items-center">
                  <input
                    type="checkbox"
                    checked={formTypes.companiesHouseForm}
                    onChange={(e) => setFormTypes({ ...formTypes, companiesHouseForm: e.target.checked })}
                    className="rounded mr-2"
                  />
                  <span className="text-sm text-gray-700">Companies House Form TM01 ({selectedRecords.length})</span>
                </label>
                <label className="flex items-center">
                  <input
                    type="checkbox"
                    checked={formTypes.registerOfDirectors}
                    onChange={(e) => setFormTypes({ ...formTypes, registerOfDirectors: e.target.checked })}
                    className="rounded mr-2"
                  />
                  <span className="text-sm text-gray-700">Updated Register of Directors ({selectedRecords.length})</span>
                </label>
              </div>
            </div>

            <div className="flex justify-end space-x-3">
              <button
                onClick={() => {
                  setAffectedRecords([]);
                  setSelectedRecords([]);
                  setHasSearched(false);
                }}
                className="px-6 py-2 text-gray-600 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={handlePreviewChanges}
                disabled={selectedRecords.length === 0}
                className="px-6 py-2 bg-gray-600 text-white rounded-lg hover:bg-gray-700 transition-colors disabled:bg-gray-300 disabled:cursor-not-allowed"
              >
                Preview Changes
              </button>
              <button
                onClick={handlePreviewChanges}
                disabled={selectedRecords.length === 0}
                className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors disabled:bg-blue-300 disabled:cursor-not-allowed"
              >
                Execute Global Change
              </button>
            </div>
          </div>
        </div>
      </div>

      {showPreviewModal && (
        <GlobalChangePreviewModal
          title="Relation/Officer Global Change"
          changes={{
            resignations: selectedRecordsData.map(r => `${selectedOfficerName} as ${r.relationship} of ${r.entityName}`),
            appointments: action === 'resign-appoint' ? selectedRecordsData.map(r => `${newOfficerName} as ${r.relationship} of ${r.entityName}`) : [],
            formsCount: Object.values(formTypes).filter(Boolean).length * selectedRecords.length,
          }}
          onCancel={() => setShowPreviewModal(false)}
          onConfirm={handleConfirmExecution}
        />
      )}

      {showProgressModal && (
        <GlobalChangeProgressModal
          entities={selectedRecordsData.map(r => r.entityName)}
          totalForms={Object.values(formTypes).filter(Boolean).length * selectedRecords.length}
        />
      )}

      {showCompletionModal && (
        <GlobalChangeCompletionModal
          entitiesUpdated={selectedRecords.length}
          formsGenerated={Object.values(formTypes).filter(Boolean).length * selectedRecords.length}
          auditLogId="GC-2024-0032"
          onClose={handleCloseCompletion}
        />
      )}
    </div>
  );
};

export default GeneralGlobalChangeRelationOfficer;
