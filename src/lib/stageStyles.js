// Pipeline stage colors. Always look classes up here (Tailwind cannot see class names built from strings).
// Extract = cobalt, Transform = violet, Validate = sun, Load = emerald.
export const stageStyles = {
  extract: {
    tile: 'tile-extract',
    text: 'text-cobalt-300',
    ring: 'border-cobalt-400',
    fill: 'bg-cobalt-500',
  },
  transform: {
    tile: 'tile-transform',
    text: 'text-violet-300',
    ring: 'border-violet-400',
    fill: 'bg-violet-500',
  },
  validate: {
    tile: 'tile-validate',
    text: 'text-sun',
    ring: 'border-sun',
    fill: 'bg-sun-600',
  },
  load: {
    tile: 'tile-load',
    text: 'text-emerald-400',
    ring: 'border-emerald-400',
    fill: 'bg-emerald-500',
  },
}
