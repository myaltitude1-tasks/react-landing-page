export const problem = {
  eyebrow: 'About NuVique',
  title: 'Data work loses context when records are scattered',
  description:
    'Source notes, pipeline definitions, transformation decisions and processing records often live in different places. NuVique is a proposed workspace for bringing that operational context together.',
  closing: 'A shared management layer—not a data-movement engine.',
  items: [
    {
      id: 'sources',
      stage: 'extract',
      title: 'Source context',
      description:
        'Keep categories, project and environment labels, ownership notes and connection references together without implying a live connection.',
      icon: 'Database',
    },
    {
      id: 'pipelines',
      stage: 'transform',
      title: 'Workflow documentation',
      description:
        'Describe pipeline objectives, source and destination references, stages, transformation rules and validation configurations.',
      icon: 'Workflow',
    },
    {
      id: 'history',
      stage: 'load',
      title: 'Reviewable history',
      description:
        'Bring available execution records, status notes, errors, validation outcomes and quality observations into a shared view.',
      icon: 'History',
    },
  ],
}
