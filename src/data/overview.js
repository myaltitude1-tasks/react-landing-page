export const overview = {
  eyebrow: 'Workspace structure',
  title: 'One operational record, from source to review',
  description:
    'The proposed workspace brings source context, pipeline definitions and available processing records together around each integration project.',
  modules: [
    {
      id: 'source-catalog',
      icon: 'Database',
      title: 'Source catalog',
      description:
        'Keep database, file and application references organized with project, environment, ownership and configuration notes.',
      details: [
        'Source category and description',
        'Owner and environment labels',
        'Connection references and change notes',
      ],
    },
    {
      id: 'pipeline-register',
      icon: 'Workflow',
      title: 'Pipeline register',
      description:
        'Record a workflow’s objective, source and destination references, stage configuration and transformation documentation.',
      details: [
        'Four documented workflow stages',
        'Transformation and validation rules',
        'Version and status notes',
      ],
    },
    {
      id: 'operations-history',
      icon: 'History',
      title: 'Processing history',
      description:
        'Review processing records that a team makes available, alongside validation outcomes, issue notes and quality observations.',
      details: [
        'Execution date and recorded status',
        'Error and validation summaries',
        'Completeness and consistency notes',
      ],
    },
  ],
  architectureTitle: 'Planned application architecture',
  architecture: [
    {
      title: 'Workspace interface',
      description: 'Responsive views for sources, pipelines, records and reports.',
      icon: 'LayoutDashboard',
    },
    {
      title: 'Application workflows',
      description: 'The brief proposes PHP/Laravel for validation and management logic.',
      icon: 'Workflow',
    },
    {
      title: 'Structured records',
      description:
        'A SQL database is proposed for users, projects, rules, history and quality records.',
      icon: 'Database',
    },
  ],
  scopeNote:
    'This page presents a product concept. The planned application stack is not deployed here; live connectors, ingestion, streaming and automatic transformation execution are outside the stated initial scope.',
}
