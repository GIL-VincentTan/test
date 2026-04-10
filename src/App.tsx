import React, { useState } from 'react';
import Sidebar from './components/Sidebar';
import ContentArea from './components/ContentArea';
import { ToastProvider } from './components/shared/ToastContext';
import ToastContainer from './components/shared/ToastContainer';

function App() {
  const [activeSection, setActiveSection] = useState('dashboard');
  const [selectedEntityId, setSelectedEntityId] = useState<number | string | null>(null);
  const [activeFilter, setActiveFilter] = useState<string | undefined>(undefined);

  const handleSectionChange = (section: string, entityId?: number | string, filter?: string) => {
    setActiveSection(section);
    setSelectedEntityId(entityId || null);
    setActiveFilter(filter);
  };

  return (
    <ToastProvider>
      <div className="min-h-screen bg-gray-50 flex">
        <Sidebar
          activeSection={activeSection}
          onSectionChange={handleSectionChange}
        />
        <div className="flex-1">
          <ContentArea
            activeSection={activeSection}
            selectedEntityId={selectedEntityId}
            activeFilter={activeFilter}
            onSectionChange={handleSectionChange}
          />
        </div>
      </div>
      <ToastContainer />
    </ToastProvider>
  );
}

export default App;