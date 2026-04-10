import React, { useState } from 'react';
import { Search, Calendar } from 'lucide-react';
import GlobalChangePreviewModal from './GlobalChangePreviewModal';
import GlobalChangeProgressModal from './GlobalChangeProgressModal';
import GlobalChangeCompletionModal from './GlobalChangeCompletionModal';

interface AddressCard {
  id: string;
  name: string;
  fullAddress: string;
}

interface AffectedRecord {
  id: string;
  recordName: string;
  addressType: string;
  currentAddress: string;
}

const mockAddressCards: AddressCard[] = [
  { id: '1', name: 'Singapore Office', fullAddress: '123 Main Street, Singapore 123456' },
  { id: '2', name: 'New Singapore Location', fullAddress: '456 New Avenue, Singapore 654321' },
  { id: '3', name: 'Marina Bay Office', fullAddress: '789 Marina Boulevard, Singapore 018956' },
  { id: '4', name: 'Orchard Branch', fullAddress: '321 Orchard Road, Singapore 238123' },
  { id: '5', name: 'CBD Office', fullAddress: '555 Raffles Place, Singapore 048623' },
  { id: '6', name: 'Jurong Hub', fullAddress: '888 Jurong West Street, Singapore 640888' },
  { id: '7', name: 'Tampines Branch', fullAddress: '111 Tampines Avenue 5, Singapore 529509' },
  { id: '8', name: 'Woodlands Office', fullAddress: '222 Woodlands Drive, Singapore 730222' },
];

const mockAffectedRecords: AffectedRecord[] = [
  { id: '1', recordName: 'ABC Holdings Ltd', addressType: 'Registered Office', currentAddress: '123 Main Street, Singapore 123456' },
  { id: '2', recordName: 'XYZ Subsidiary Inc', addressType: 'Business Address', currentAddress: '123 Main Street, Singapore 123456' },
  { id: '3', recordName: 'John Smith', addressType: 'Office Address', currentAddress: '123 Main Street, Singapore 123456' },
  { id: '4', recordName: 'DEF Trust', addressType: 'Mailing Address', currentAddress: '123 Main Street, Singapore 123456' },
  { id: '5', recordName: 'GHI Limited', addressType: 'Registered Office', currentAddress: '123 Main Street, Singapore 123456' },
  { id: '6', recordName: 'Sarah Chen', addressType: 'Business Address', currentAddress: '123 Main Street, Singapore 123456' },
  { id: '7', recordName: 'JKL Corporation', addressType: 'Registered Office', currentAddress: '123 Main Street, Singapore 123456' },
  { id: '8', recordName: 'MNO Holdings', addressType: 'Mailing Address', currentAddress: '123 Main Street, Singapore 123456' },
  { id: '9', recordName: 'PQR Ltd', addressType: 'Business Address', currentAddress: '123 Main Street, Singapore 123456' },
  { id: '10', recordName: 'STU Enterprise', addressType: 'Registered Office', currentAddress: '123 Main Street, Singapore 123456' },
  { id: '11', recordName: 'David Brown', addressType: 'Office Address', currentAddress: '123 Main Street, Singapore 123456' },
  { id: '12', recordName: 'UVW Trust', addressType: 'Mailing Address', currentAddress: '123 Main Street, Singapore 123456' },
];

const GeneralGlobalChangeAddress: React.FC = () => {
  const [currentAddress, setCurrentAddress] = useState('1');
  const [newAddress, setNewAddress] = useState('2');
  const [effectiveDate, setEffectiveDate] = useState('2024-03-15');
  const [addressTypes, setAddressTypes] = useState({
    registeredOffice: true,
    businessAddress: true,
    mailingAddress: true,
    residentialAddress: false,
  });
  const [selectedRecords, setSelectedRecords] = useState<string[]>([]);
  const [affectedRecords, setAffectedRecords] = useState<AffectedRecord[]>([]);
  const [hasSearched, setHasSearched] = useState(false);

  const [formTypes, setFormTypes] = useState({
    changeOfAddressResolution: true,
    companiesHouseForm: true,
    notificationToRegulator: true,
    updatedAddressRegisters: true,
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
    setCurrentAddress('1');
    setNewAddress('2');
    setEffectiveDate('2024-03-15');
    setSelectedRecords([]);
    setAffectedRecords([]);
    setHasSearched(false);
  };

  const currentAddressName = mockAddressCards.find(a => a.id === currentAddress)?.fullAddress || '';
  const newAddressName = mockAddressCards.find(a => a.id === newAddress)?.fullAddress || '';
  const selectedRecordsData = affectedRecords.filter(r => selectedRecords.includes(r.id));

  return (
    <div className="flex-1 flex overflow-hidden">
      <div className="w-80 bg-white border-r border-gray-200 p-6 overflow-y-auto">
        <h3 className="text-sm font-semibold text-gray-900 mb-4 uppercase">
          Address Card Global Change
        </h3>

        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Current Address
            </label>
            <select
              value={currentAddress}
              onChange={(e) => setCurrentAddress(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
            >
              {mockAddressCards.map(address => (
                <option key={address.id} value={address.id}>
                  {address.name}
                </option>
              ))}
            </select>
            <p className="text-xs text-gray-500 mt-1">
              {mockAddressCards.find(a => a.id === currentAddress)?.fullAddress}
            </p>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              New Address
            </label>
            <select
              value={newAddress}
              onChange={(e) => setNewAddress(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
            >
              {mockAddressCards.map(address => (
                <option key={address.id} value={address.id}>
                  {address.name}
                </option>
              ))}
            </select>
            <p className="text-xs text-gray-500 mt-1">
              {mockAddressCards.find(a => a.id === newAddress)?.fullAddress}
            </p>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Address Types to Change
            </label>
            <div className="space-y-2">
              <label className="flex items-center">
                <input
                  type="checkbox"
                  checked={addressTypes.registeredOffice}
                  onChange={(e) => setAddressTypes({ ...addressTypes, registeredOffice: e.target.checked })}
                  className="rounded mr-2"
                />
                <span className="text-sm text-gray-700">Registered Office</span>
              </label>
              <label className="flex items-center">
                <input
                  type="checkbox"
                  checked={addressTypes.businessAddress}
                  onChange={(e) => setAddressTypes({ ...addressTypes, businessAddress: e.target.checked })}
                  className="rounded mr-2"
                />
                <span className="text-sm text-gray-700">Business Address</span>
              </label>
              <label className="flex items-center">
                <input
                  type="checkbox"
                  checked={addressTypes.mailingAddress}
                  onChange={(e) => setAddressTypes({ ...addressTypes, mailingAddress: e.target.checked })}
                  className="rounded mr-2"
                />
                <span className="text-sm text-gray-700">Mailing Address</span>
              </label>
              <label className="flex items-center">
                <input
                  type="checkbox"
                  checked={addressTypes.residentialAddress}
                  onChange={(e) => setAddressTypes({ ...addressTypes, residentialAddress: e.target.checked })}
                  className="rounded mr-2"
                />
                <span className="text-sm text-gray-700">Residential Address</span>
              </label>
            </div>
          </div>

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

          <button
            onClick={handleSearch}
            className="w-full flex items-center justify-center space-x-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
          >
            <Search className="w-4 h-4" />
            <span>Search Affected Records</span>
          </button>
        </div>
      </div>

      <div className="flex-1 flex flex-col overflow-hidden">
        <div className="flex-1 overflow-y-auto p-6">
          <div className="bg-white rounded-lg shadow-sm border border-gray-200">
            <div className="p-4 border-b border-gray-200">
              <div className="flex items-center justify-between">
                <h3 className="text-sm font-semibold text-gray-900 uppercase">
                  Affected Records {hasSearched && `(${affectedRecords.length} records found)`}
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
                <p>Click "Search Affected Records" to view records</p>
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
                        Record Name
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                        Address Type
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                        Current Address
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
                        <td className="px-6 py-4 text-sm text-gray-900">{record.recordName}</td>
                        <td className="px-6 py-4 text-sm text-gray-900">{record.addressType}</td>
                        <td className="px-6 py-4 text-sm text-gray-900">{record.currentAddress}</td>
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
                    checked={formTypes.changeOfAddressResolution}
                    onChange={(e) => setFormTypes({ ...formTypes, changeOfAddressResolution: e.target.checked })}
                    className="rounded mr-2"
                  />
                  <span className="text-sm text-gray-700">Change of Address Resolution (8)</span>
                </label>
                <label className="flex items-center">
                  <input
                    type="checkbox"
                    checked={formTypes.companiesHouseForm}
                    onChange={(e) => setFormTypes({ ...formTypes, companiesHouseForm: e.target.checked })}
                    className="rounded mr-2"
                  />
                  <span className="text-sm text-gray-700">Companies House Form AD01 (4)</span>
                </label>
                <label className="flex items-center">
                  <input
                    type="checkbox"
                    checked={formTypes.notificationToRegulator}
                    onChange={(e) => setFormTypes({ ...formTypes, notificationToRegulator: e.target.checked })}
                    className="rounded mr-2"
                  />
                  <span className="text-sm text-gray-700">Notification to Regulator (4)</span>
                </label>
                <label className="flex items-center">
                  <input
                    type="checkbox"
                    checked={formTypes.updatedAddressRegisters}
                    onChange={(e) => setFormTypes({ ...formTypes, updatedAddressRegisters: e.target.checked })}
                    className="rounded mr-2"
                  />
                  <span className="text-sm text-gray-700">Updated Address Registers ({selectedRecords.length})</span>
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
          title="Address Card Global Change"
          changes={{
            resignations: selectedRecordsData.map(r => `${r.recordName} - ${r.addressType}: ${currentAddressName}`),
            appointments: selectedRecordsData.map(r => `${r.recordName} - ${r.addressType}: ${newAddressName}`),
            formsCount: Object.values(formTypes).filter(Boolean).reduce((acc, _val, idx) => {
              if (idx === 0) return acc + 8;
              if (idx === 1 || idx === 2) return acc + 4;
              return acc + selectedRecords.length;
            }, 0),
          }}
          onCancel={() => setShowPreviewModal(false)}
          onConfirm={handleConfirmExecution}
          changeLabel="Address Changes"
          removalLabel="Old Addresses"
          additionLabel="New Addresses"
        />
      )}

      {showProgressModal && (
        <GlobalChangeProgressModal
          entities={selectedRecordsData.map(r => r.recordName)}
          totalForms={Object.values(formTypes).filter(Boolean).reduce((acc, _val, idx) => {
            if (idx === 0) return acc + 8;
            if (idx === 1 || idx === 2) return acc + 4;
            return acc + selectedRecords.length;
          }, 0)}
        />
      )}

      {showCompletionModal && (
        <GlobalChangeCompletionModal
          entitiesUpdated={selectedRecords.length}
          formsGenerated={Object.values(formTypes).filter(Boolean).reduce((acc, _val, idx) => {
            if (idx === 0) return acc + 8;
            if (idx === 1 || idx === 2) return acc + 4;
            return acc + selectedRecords.length;
          }, 0)}
          auditLogId="GC-2024-0033"
          onClose={handleCloseCompletion}
        />
      )}
    </div>
  );
};

export default GeneralGlobalChangeAddress;
