import React from 'react';
import MasterFileDetailRelations from './MasterFileDetailRelations';

interface ProjectDetailPageRelationsProps {
  projectId: string;
}

const ProjectDetailPageRelations: React.FC<ProjectDetailPageRelationsProps> = ({ projectId }) => {
  return <MasterFileDetailRelations masterFileId={projectId} />;
};

export default ProjectDetailPageRelations;
