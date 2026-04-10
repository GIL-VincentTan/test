import React, { useState } from 'react';
import { Search } from 'lucide-react';
import GlobalChangePreviewModal from './GlobalChangePreviewModal';
import GlobalChangeProgressModal from './GlobalChangeProgressModal';
import GlobalChangeCompletionModal from './GlobalChangeCompletionModal';

interface Signatory {
  id: string;
  name: string;
  type: string;
}

interface AffectedBankAccount {
  id: string;
  entityName: string;
  bankAccount: string;
  bank: string;
  signatoryLevel: string;
}

const mockSignatories: Signatory[] = [
  { id: '1', name: 'John Smith', type: 'Individual' },
  { id: '2', name: 'Sarah Chen', type: 'Individual' },
  { id: '3', name: 'Michael Brown', type: 'Individual' },
  { id: '4', name: 'David Wilson', type: 'Individual' },
  { id: '5', name: 'Emily Davis', type: 'Individual' },
  { id: '6', name: 'Robert Johnson', type: 'Individual' },
  { id: '7', name: 'Linda Martinez', type: 'Individual' },
  { id: '8', name: 'James Anderson', type: 'Individual' },
];

const mockBankAccounts: AffectedBankAccount[] = [
  { id: '1', entityName: 'ABC Holdings Ltd', bankAccount: 'XXX-123456', bank: 'HSBC Bank', signatoryLevel: 'Single Signatory' },
  { id: '2', entityName: 'XYZ Subsidiary Inc', bankAccount: 'XXX-789012', bank: 'DBS Bank', signatoryLevel: 'Joint Signatory (First)' },
  { id: '3', entityName: 'DEF Trust', bankAccount: 'XXX-345678', bank: 'HSBC Bank', signatoryLevel: 'Single Signatory' },
  { id: '4', entityName: 'GHI Limited', bankAccount: 'XXX-901234', bank: 'Standard Chartered', signatoryLevel: 'Joint Signatory (Second)' },
  { id: '5', entityName: 'JKL Corporation', bankAccount: 'XXX-567890', bank: 'HSBC Bank', signatoryLevel: 'Single Signatory' },
  { id: '6', entityName: 'MNO Holdings', bankAccount: 'XXX-123890', bank: 'DBS Bank', signatoryLevel: 'Joint Signatory (First)' },
  { id: '7', entityName: 'PQR Ltd', bankAccount: 'XXX-456789', bank: 'Standard Chartered', signatoryLevel: 'Single Signatory' },
  { id: '8', entityName: 'STU Enterprise', bankAccount: 'XXX-234567', bank: 'HSBC Bank', signatoryLevel: 'Joint Signatory (Second)' },
  { id: '9', entityName: 'UVW Trust', bankAccount: 'XXX-890123', bank: 'DBS Bank', signatoryLevel: 'Single Signatory' },
];

const GeneralGlobalChangeBankSignatory: React.FC = () => {
  const [currentSignatory, setCurrentSignatory] = useState('1');
  const [action, setAction] = useState<'remove-only' | 'remove-add'>('remove-only');
  const [newSignatory, setNewSignatory] = useState('2');
  const [banksToInclude, setBanksToInclude] = useState({
    hsbc: true,
    dbs: true,
    standardChartered: true,
    allBanks: false,
  });
  const [signatoryLevels, setSignatoryLevels] = useState({
    singleSignatory: true,
    jointSignatoryFirst: true,
    jointSignatorySecond: true,
  });
  const [selectedAccounts, setSelectedAccounts] = useState<string[]>([]);
  const [affectedAccounts, setAffectedAccounts] = useState<AffectedBankAccount[]>([]);
  const [hasSearched, setHasSearched] = useState(false);

  const [formTypes, setFormTypes] = useState({
    bankMandateChangeForms: true,
    boardResolution: true,
    removalAuthorizationLetters: true,
    appointmentLetters: true,
  });

  const [showPreviewModal, setShowPreviewModal] = useState(false);
  const [showProgressModal, setShowProgressModal] = useState(false);
  const [showCompletionModal, setShowCompletionModal] = useState(false);

  const handleSearch = () => {
    setAffectedAccounts(mockBankAccounts);
    setSelectedAccounts(mockBankAccounts.map(a => a.id));
    setHasSearched(true);
  };

  const handleSelectAll = (checked: boolean) => {
    if (checked) {
      setSelectedAccounts(affectedAccounts.map(a => a.id));
    } else {
      setSelectedAccounts([]);
    }
  };

  const handleAccountToggle = (id: string) => {
    setSelectedAccounts(prev =>
      prev.includes(id) ? prev.filter(aid => aid !== id) : [...prev, id]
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
    setCurrentSignatory('1');
    setAction('remove-only');
    setNewSignatory('2');
    setSelectedAccounts([]);
    setAffectedAccounts([]);
    setHasSearched(false);
  };

  const currentSignatoryName = mockSignatories.find(s => s.id === currentSignatory)?.name || '';
  const newSignatoryName = mockSignatories.find(s => s.id === newSignatory)?.name || '';
  const selectedAccountsData = affectedAccounts.filter(a => selectedAccounts.includes(a.id));

  return (
    <div className="flex-1 flex overflow-hidden">
      <div className="w-80 bg-white border-r border-gray-200 p-6 overflow-y-auto">
        <h3 className="text-sm font-semibold text-gray-900 mb-4 uppercase">
          Bank Signatory Global Change
        </h3>

        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Current Signatory
            </label>
            <select
              value={currentSignatory}
              onChange={(e) => setCurrentSignatory(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              {mockSignatories.map(signatory => (
                <option key={signatory.id} value={signatory.id}>
                  {signatory.name}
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
                  checked={action === 'remove-only'}
                  onChange={() => setAction('remove-only')}
                  className="mr-2"
                />
                <span className="text-sm text-gray-700">Remove Only</span>
              </label>
              <label className="flex items-center">
                <input
                  type="radio"
                  checked={action === 'remove-add'}
                  onChange={() => setAction('remove-add')}
                  className="mr-2"
                />
                <span className="text-sm text-gray-700">Remove & Add New Signatory</span>
              </label>
            </div>
          </div>

          {action === 'remove-add' && (
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                New Signatory
              </label>
              <select
                value={newSignatory}
                onChange={(e) => setNewSignatory(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                {mockSignatories.map(signatory => (
                  <option key={signatory.id} value={signatory.id}>
                    {signatory.name}
                  </option>
                ))}
              </select>
            </div>
          )}

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Banks to Include
            </label>
            <div className="space-y-2">
              <label className="flex items-center">
                <input
                  type="checkbox"
                  checked={banksToInclude.hsbc}
                  onChange={(e) => setBanksToInclude({ ...banksToInclude, hsbc: e.target.checked })}
                  className="rounded mr-2"
                />
                <span className="text-sm text-gray-700">HSBC Bank</span>
              </label>
              <label className="flex items-center">
                <input
                  type="checkbox"
                  checked={banksToInclude.dbs}
                  onChange={(e) => setBanksToInclude({ ...banksToInclude, dbs: e.target.checked })}
                  className="rounded mr-2"
                />
                <span className="text-sm text-gray-700">DBS Bank</span>
              </label>
              <label className="flex items-center">
                <input
                  type="checkbox"
                  checked={banksToInclude.standardChartered}
                  onChange={(e) => setBanksToInclude({ ...banksToInclude, standardChartered: e.target.checked })}
                  className="rounded mr-2"
                />
                <span className="text-sm text-gray-700">Standard Chartered</span>
              </label>
              <label className="flex items-center">
                <input
                  type="checkbox"
                  checked={banksToInclude.allBanks}
                  onChange={(e) => setBanksToInclude({ ...banksToInclude, allBanks: e.target.checked })}
                  className="rounded mr-2"
                />
                <span className="text-sm text-gray-700">All Banks</span>
              </label>
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Signatory Levels to Change
            </label>
            <div className="space-y-2">
              <label className="flex items-center">
                <input
                  type="checkbox"
                  checked={signatoryLevels.singleSignatory}
                  onChange={(e) => setSignatoryLevels({ ...signatoryLevels, singleSignatory: e.target.checked })}
                  className="rounded mr-2"
                />
                <span className="text-sm text-gray-700">Single Signatory</span>
              </label>
              <label className="flex items-center">
                <input
                  type="checkbox"
                  checked={signatoryLevels.jointSignatoryFirst}
                  onChange={(e) => setSignatoryLevels({ ...signatoryLevels, jointSignatoryFirst: e.target.checked })}
                  className="rounded mr-2"
                />
                <span className="text-sm text-gray-700">Joint Signatory (First)</span>
              </label>
              <label className="flex items-center">
                <input
                  type="checkbox"
                  checked={signatoryLevels.jointSignatorySecond}
                  onChange={(e) => setSignatoryLevels({ ...signatoryLevels, jointSignatorySecond: e.target.checked })}
                  className="rounded mr-2"
                />
                <span className="text-sm text-gray-700">Joint Signatory (Second)</span>
              </label>
            </div>
          </div>

          <button
            onClick={handleSearch}
            className="w-full flex items-center justify-center space-x-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
          >
            <Search className="w-4 h-4" />
            <span>Search Affected Accounts</span>
          </button>
        </div>
      </div>

      <div className="flex-1 flex flex-col overflow-hidden">
        <div className="flex-1 overflow-y-auto p-6">
          <div className="bg-white rounded-lg shadow-sm border border-gray-200">
            <div className="p-4 border-b border-gray-200">
              <div className="flex items-center justify-between">
                <h3 className="text-sm font-semibold text-gray-900 uppercase">
                  Affected Records {hasSearched && `(${affectedAccounts.length} bank accounts found)`}
                </h3>
                {hasSearched && affectedAccounts.length > 0 && (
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
                <p>Click "Search Affected Accounts" to view records</p>
              </div>
            ) : affectedAccounts.length === 0 ? (
              <div className="p-8 text-center text-gray-500">
                <p>No affected bank accounts found</p>
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="bg-gray-50 border-b border-gray-200">
                    <tr>
                      <th className="px-6 py-3 text-left">
                        <input
                          type="checkbox"
                          checked={selectedAccounts.length === affectedAccounts.length}
                          onChange={(e) => handleSelectAll(e.target.checked)}
                          className="rounded"
                        />
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                        Entity Name
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                        Bank Account
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                        Bank
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                        Signatory Level
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-200">
                    {affectedAccounts.map((account) => (
                      <tr key={account.id} className="hover:bg-gray-50">
                        <td className="px-6 py-4">
                          <input
                            type="checkbox"
                            checked={selectedAccounts.includes(account.id)}
                            onChange={() => handleAccountToggle(account.id)}
                            className="rounded"
                          />
                        </td>
                        <td className="px-6 py-4 text-sm text-gray-900">{account.entityName}</td>
                        <td className="px-6 py-4 text-sm text-gray-900">{account.bankAccount}</td>
                        <td className="px-6 py-4 text-sm text-gray-900">{account.bank}</td>
                        <td className="px-6 py-4 text-sm text-gray-900">{account.signatoryLevel}</td>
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
                    checked={formTypes.bankMandateChangeForms}
                    onChange={(e) => setFormTypes({ ...formTypes, bankMandateChangeForms: e.target.checked })}
                    className="rounded mr-2"
                  />
                  <span className="text-sm text-gray-700">Bank Mandate Change Forms ({selectedAccounts.length})</span>
                </label>
                <label className="flex items-center">
                  <input
                    type="checkbox"
                    checked={formTypes.boardResolution}
                    onChange={(e) => setFormTypes({ ...formTypes, boardResolution: e.target.checked })}
                    className="rounded mr-2"
                  />
                  <span className="text-sm text-gray-700">Board Resolution for Signatory Change (7)</span>
                </label>
                <label className="flex items-center">
                  <input
                    type="checkbox"
                    checked={formTypes.removalAuthorizationLetters}
                    onChange={(e) => setFormTypes({ ...formTypes, removalAuthorizationLetters: e.target.checked })}
                    className="rounded mr-2"
                  />
                  <span className="text-sm text-gray-700">Removal Authorization Letters ({selectedAccounts.length})</span>
                </label>
                {action === 'remove-add' && (
                  <label className="flex items-center">
                    <input
                      type="checkbox"
                      checked={formTypes.appointmentLetters}
                      onChange={(e) => setFormTypes({ ...formTypes, appointmentLetters: e.target.checked })}
                      className="rounded mr-2"
                    />
                    <span className="text-sm text-gray-700">New Signatory Appointment Letters ({selectedAccounts.length})</span>
                  </label>
                )}
              </div>
            </div>

            <div className="flex justify-end space-x-3">
              <button
                onClick={() => {
                  setAffectedAccounts([]);
                  setSelectedAccounts([]);
                  setHasSearched(false);
                }}
                className="px-6 py-2 text-gray-600 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={handlePreviewChanges}
                disabled={selectedAccounts.length === 0}
                className="px-6 py-2 bg-gray-600 text-white rounded-lg hover:bg-gray-700 transition-colors disabled:bg-gray-300 disabled:cursor-not-allowed"
              >
                Preview Changes
              </button>
              <button
                onClick={handlePreviewChanges}
                disabled={selectedAccounts.length === 0}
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
          title="Bank Signatory Global Change"
          changes={{
            resignations: selectedAccountsData.map(a => `${currentSignatoryName} from ${a.entityName} - ${a.bankAccount} (${a.bank})`),
            appointments: action === 'remove-add' ? selectedAccountsData.map(a => `${newSignatoryName} to ${a.entityName} - ${a.bankAccount} (${a.bank})`) : [],
            formsCount: (action === 'remove-add' ? 4 : 3) * selectedAccounts.length + 7,
          }}
          onCancel={() => setShowPreviewModal(false)}
          onConfirm={handleConfirmExecution}
          changeLabel="Signatory Changes"
          removalLabel="Removals"
          additionLabel="Additions"
        />
      )}

      {showProgressModal && (
        <GlobalChangeProgressModal
          entities={selectedAccountsData.map(a => `${a.entityName} - ${a.bankAccount}`)}
          totalForms={(action === 'remove-add' ? 4 : 3) * selectedAccounts.length + 7}
        />
      )}

      {showCompletionModal && (
        <GlobalChangeCompletionModal
          entitiesUpdated={selectedAccounts.length}
          formsGenerated={(action === 'remove-add' ? 4 : 3) * selectedAccounts.length + 7}
          auditLogId="GC-2024-0034"
          onClose={handleCloseCompletion}
        />
      )}
    </div>
  );
};

export default GeneralGlobalChangeBankSignatory;
