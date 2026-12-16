export const steps = [
  {
    id: 'extract',
    number: 1,
    title: 'Extract',
    description: 'Record the source reference and ownership context.',
    color: 'text-stage-extract',
    border: 'border-stage-extract/35',
    background: 'bg-stage-extract/10',
  },
  {
    id: 'transform',
    number: 2,
    title: 'Transform',
    description: 'Document transformation rules and versions.',
    color: 'text-stage-transform',
    border: 'border-stage-transform/35',
    background: 'bg-stage-transform/10',
  },
  {
    id: 'validate',
    number: 3,
    title: 'Validate',
    description: 'Record checks, criteria and available outcomes.',
    color: 'text-stage-validate',
    border: 'border-stage-validate/35',
    background: 'bg-stage-validate/10',
  },
  {
    id: 'load',
    number: 4,
    title: 'Load',
    description: 'Document destination details and processing notes.',
    color: 'text-stage-load',
    border: 'border-stage-load/35',
    background: 'bg-stage-load/10',
  },
]

export const howItWorks = {
  eyebrow: 'How it works',
  title: 'Describe the workflow, then review its records',
  description:
    'Represent an integration as a sequence of documented stages, source and destination references, transformation rules and validation configurations.',
  note: 'These stages describe records in the proposed workspace; the site does not execute them.',
}
