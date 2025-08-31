import React, { Suspense } from 'react';
import ProjectsClient from '@/components/ProjectsClient';

export default function ProjectsPage() {
  return (
    <Suspense fallback={<div className="p-5 md:pl-20 md:pr-20">Loading projects...</div>}>
      <ProjectsClient />
    </Suspense>
  );
}
