export const chat = {
  title: 'NuVique guide',
  subtitle: 'Guided product Q&A · replies stay in this browser',
  greeting:
    'Hi! I can help explain the NuVique workspace concept. Choose a question or type one below.',
  placeholder: 'Ask about the workspace…',
  send: 'Send message',
  prompts: [
    'What does NuVique manage?',
    'Does it run pipelines?',
    'Who is it for?',
    'How do I request a demo?',
  ],
  answers: {
    product:
      'NuVique is a proposed management workspace for organizing data-source references, documenting pipeline and transformation details, and reviewing processing history and quality records.',
    scope:
      'The current concept is for management and review. It does not include live source connections, automatic ingestion, streaming, or automatic transformation execution.',
    audience:
      'The brief is aimed at data engineers, data architects, database administrators, analytics and BI specialists, and technical platform teams.',
    demo: 'The workspace image is a static sample. To request a conversation, use the Book a demo form; submitting it sends the email address you enter to the configured inbox.',
    pricing:
      'The prices on this page are illustrative sample data, not a live offer. Use the Book a demo form to discuss the concept.',
    privacy:
      'This guide runs locally in your browser and does not send your chat text anywhere. The demo request form is separate and emails only the address you submit.',
    fallback:
      'I’m a guided FAQ for the NuVique concept, not a live AI agent. Try asking about the workspace, pipeline scope, intended users, pricing, or requesting a demo.',
  },
  linkLabel: 'Go to the demo request form',
}
