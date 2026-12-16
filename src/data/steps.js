export const steps = [
  {
    id: 'extract',
    number: 1,
    title: 'Extract',
    description: 'Record the source reference and ownership context.',
  },
  {
    id: 'transform',
    number: 2,
    title: 'Transform',
    description: 'Document transformation rules and versions.',
  },
  {
    id: 'validate',
    number: 3,
    title: 'Validate',
    description: 'Record checks, criteria and available outcomes.',
  },
  {
    id: 'load',
    number: 4,
    title: 'Load',
    description: 'Document destination details and processing notes.',
  },
]

export const howItWorks = {
  eyebrow: 'How it works',
  title: 'Describe the workflow, then review its records',
  description:
    'Represent an integration as a sequence of documented stages, source and destination references, transformation rules and validation configurations.',
  note: 'These stages describe records in the proposed workspace; the site does not execute them.',
}
