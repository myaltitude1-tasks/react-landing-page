export const demo = {
  eyebrow: 'Product preview',
  title: 'A closer look at the workspace concept',
  description:
    'The supplied interface illustrates how a team could review source references, pipeline notes, available processing records and data quality in one place.',
  bullets: [
    'Source catalog: category, project, environment, owner and connection-reference notes.',
    'Pipeline record: purpose, source and destination references, documented stages, rules and validations.',
    'Operations view: illustrative status, history, error and data-quality records for review.',
  ],
  caption: 'Static workspace preview · illustrative sample data',
  note: 'No live sources, execution, or production measurements are shown.',
}

// Illustrative module groupings; no tier selector is shown in this version.
export const tiers = [
  { id: 'starter', name: 'Starter', modules: ['Data sources', 'Pipelines'] },
  {
    id: 'growth',
    name: 'Growth',
    modules: ['Data sources', 'Pipelines', 'Transformation rules', 'Processing history'],
  },
  {
    id: 'enterprise',
    name: 'Enterprise',
    modules: [
      'Data sources',
      'Pipelines',
      'Transformation rules',
      'Processing history',
      'Data quality',
      'Governance and traceability',
    ],
  },
]
