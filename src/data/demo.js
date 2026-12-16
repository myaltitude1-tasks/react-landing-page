export const demo = {
  eyebrow: 'Product preview',
  title: 'A closer look at the workspace concept',
  description:
    'Pick a plan to see which workspace modules it would include. Everything shown is illustrative sample data, not a live system.',
  bullets: [
    'Source catalog: category, project, environment, owner and connection-reference notes.',
    'Pipeline record: purpose, source and destination references, documented stages, rules and validations.',
    'Operations view: illustrative status, history, error and data-quality records for review.',
  ],
  caption: 'Interactive preview · illustrative sample data',
  note: 'No live sources, execution, or production measurements are shown.',
}

// Illustrative module groupings. These must stay equal to the plan features in pricing.js (see tests/content.test.js).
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

// Sample content for the interactive preview. Cell types: plain string, { chip, label } or { stages }.
export const demoModules = [
  {
    id: 'sources',
    name: 'Data sources',
    icon: 'Database',
    stage: 'extract',
    description: 'Source references with category, environment and ownership notes.',
    table: {
      columns: ['Source', 'Category', 'Environment', 'Owner team'],
      rows: [
        ['crm_database', 'Database', 'Production', 'Data engineering'],
        ['billing_exports', 'Files', 'Production', 'Finance systems'],
        ['web_app_events', 'Application', 'Staging', 'Platform'],
        ['partner_orders', 'API', 'Production', 'Integrations'],
        ['budget_planning', 'Spreadsheet', 'Production', 'Analytics'],
      ],
    },
  },
  {
    id: 'pipelines',
    name: 'Pipelines',
    icon: 'Workflow',
    stage: 'transform',
    description: 'Each workflow documented as four stages, with version and status notes.',
    table: {
      columns: ['Pipeline', 'Documented stages', 'Version', 'Status note'],
      rows: [
        [
          'orders_daily',
          { stages: ['extract', 'transform', 'validate', 'load'] },
          'v3',
          { chip: 'success', label: 'Documented' },
        ],
        [
          'crm_contacts_sync',
          { stages: ['extract', 'transform', 'validate', 'load'] },
          'v5',
          { chip: 'running', label: 'In review' },
        ],
        [
          'inventory_snapshot',
          { stages: ['extract', 'transform', 'validate'] },
          'v1',
          { chip: 'draft', label: 'Draft' },
        ],
      ],
    },
  },
  {
    id: 'rules',
    name: 'Transformation rules',
    icon: 'ListChecks',
    stage: 'validate',
    description: 'Transformation and validation rules, kept with the workflow they belong to.',
    table: {
      columns: ['Rule', 'Applies to', 'Version', 'Kind'],
      rows: [
        ['Normalize order dates', 'orders_daily', 'v2', { chip: 'running', label: 'Transform' }],
        ['Map currency codes', 'orders_daily', 'v1', { chip: 'running', label: 'Transform' }],
        ['Completeness check', 'crm_contacts_sync', 'v4', { chip: 'warning', label: 'Validate' }],
        ['Duplicate key check', 'inventory_snapshot', 'v1', { chip: 'warning', label: 'Validate' }],
      ],
    },
  },
  {
    id: 'history',
    name: 'Processing history',
    icon: 'History',
    stage: 'load',
    description: 'Available run records: time, pipeline reference and status classification.',
    table: {
      columns: ['Time', 'Pipeline', 'Status'],
      rows: [
        ['06:00', 'orders_daily', { chip: 'success', label: 'Success' }],
        ['05:40', 'crm_contacts_sync', { chip: 'success', label: 'Success' }],
        ['05:15', 'inventory_snapshot', { chip: 'warning', label: 'Warning' }],
        ['04:50', 'billing_events', { chip: 'failed', label: 'Failed' }],
        ['04:05', 'web_sessions_rollup', { chip: 'running', label: 'Running' }],
      ],
    },
  },
  {
    id: 'quality',
    name: 'Data quality',
    icon: 'ChartNoAxesCombined',
    stage: 'validate',
    description: 'Summaries of completeness and consistency observations for review.',
    bars: [
      { label: 'Completeness', value: 98 },
      { label: 'Consistency', value: 96 },
      { label: 'Timeliness', value: 93 },
      { label: 'Uniqueness', value: 99 },
    ],
  },
  {
    id: 'governance',
    name: 'Governance and traceability',
    icon: 'ShieldCheck',
    stage: null,
    description: 'Planned roles and an activity trail, so ownership and changes stay connected.',
    table: {
      columns: ['Role', 'Planned access'],
      rows: [
        ['Owner', 'Manage sources, pipelines and members'],
        ['Editor', 'Edit pipeline and rule documentation'],
        ['Reviewer', 'Review records and quality summaries'],
        ['Viewer', 'Read-only access to approved records'],
      ],
    },
    activity: [
      'Rule “Map currency codes” updated to v2',
      'Source “partner_orders” assigned to Integrations',
      'Pipeline “crm_contacts_sync” moved to review',
    ],
  },
]
