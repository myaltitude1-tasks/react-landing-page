export const features = {
  eyebrow: 'Product overview',
  title: 'Organize the work around every integration',
  description:
    'A planned management workspace for source administration, pipeline configuration records, transformation documentation and operational review.',
  items: [
    {
      id: 'sources',
      stage: 'extract',
      title: 'Data sources',
      description:
        'Register database, file, application, API and spreadsheet references; add categories, owners, project and environment context.',
      icon: 'Database',
    },
    {
      id: 'pipelines',
      stage: 'transform',
      title: 'Pipeline administration',
      description:
        'Maintain each workflow’s purpose, source and destination references, stage notes, versions and documented status.',
      icon: 'Workflow',
    },
    {
      id: 'rules',
      stage: 'validate',
      title: 'Transformation & validation',
      description:
        'Keep transformation logic and validation configurations documented, reviewable and associated with the relevant workflow.',
      icon: 'ListChecks',
    },
    {
      id: 'history',
      stage: 'load',
      title: 'Processing records',
      description:
        'Review available run dates, pipeline references, status classifications, error summaries and validation outcomes.',
      icon: 'History',
    },
  ],
  spotlight: {
    title: 'Data quality & reporting',
    description:
      'Organize completeness and consistency observations, validation results and identified issues into summaries for operational review.',
    caption: 'Illustrative sample data · no live measurements',
  },
}
