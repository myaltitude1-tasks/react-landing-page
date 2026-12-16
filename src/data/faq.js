export const faq = {
  eyebrow: 'FAQ',
  title: 'Questions about the NuVique concept',
  items: [
    {
      id: 'workspace',
      question: 'What does NuVique do?',
      answer:
        'NuVique is a proposed management workspace for organizing data-source references, documenting pipelines and transformation rules, and reviewing available processing history and data-quality records.',
    },
    {
      id: 'scope',
      question: 'Does NuVique run pipelines or connect to data sources?',
      answer:
        'No. The stated initial scope is structured administration and review. It does not include live connectors, automated ingestion, continuous streaming or automatic transformation execution.',
    },
    {
      id: 'stages',
      question: 'What are the pipeline stages?',
      answer:
        'The proposed records describe Extract, Transform, Validate and Load stages. They document a workflow; the landing page does not execute it.',
    },
    {
      id: 'demo',
      question: 'Is the workspace demo using real data?',
      answer:
        'No. The workspace preview is static and uses illustrative sample data. It does not connect to a source or display live processing measurements.',
    },
    {
      id: 'teams',
      question: 'Who is the workspace intended for?',
      answer:
        'The project brief is aimed at data engineers, data architects, database administrators, analytics and business-intelligence specialists, and technical platform teams.',
    },
    {
      id: 'pricing',
      question: 'Are the prices on this page available plans?',
      answer:
        'No. All prices and plan groupings are illustrative sample data, not an active offer or confirmed subscription schedule.',
    },
    {
      id: 'privacy',
      question: 'What happens when I request a demo?',
      answer:
        'Only the email address you enter is sent to the configured NuVique demo inbox so the team can follow up. The site does not save form submissions in an application database. The guided chat stays in your browser.',
    },
  ],
}
