import React from 'react';
import WorkspaceSidebar from './WorkspaceSidebar';

const WorkspaceLayout = ({ children }) => {
  return (
    <div className="flex bg-white flex-1">
      <WorkspaceSidebar />
      <div className="flex-1 px-8 py-8 md:px-12 md:py-10">
        {children}
      </div>
    </div>
  );
};

export default WorkspaceLayout;
