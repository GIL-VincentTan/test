import React from 'react';
import MasterFileDetailRelations from './MasterFileDetailRelations';

interface ClientDetailPageRelationsProps {
  clientId: string;
}

const ClientDetailPageRelations: React.FC<ClientDetailPageRelationsProps> = ({ clientId }) => {
  return <MasterFileDetailRelations masterFileId={clientId} />;
};

export default ClientDetailPageRelations;
