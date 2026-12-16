import { useRef } from 'react'

/**
 * Keyboard support for a tab list: arrow keys, Home and End move focus and select.
 * Usage: const { setRef, onKeyDown } = useRovingTabs(ids, select)
 *   <button ref={setRef(id)} onKeyDown={(e) => onKeyDown(e, index)} ...>
 */
export default function useRovingTabs(ids, select) {
  const refs = useRef({})

  const setRef = (id) => (node) => {
    refs.current[id] = node
  }

  const onKeyDown = (event, index) => {
    const count = ids.length
    let target = null
    if (event.key === 'ArrowRight' || event.key === 'ArrowDown') target = (index + 1) % count
    else if (event.key === 'ArrowLeft' || event.key === 'ArrowUp') target = (index - 1 + count) % count
    else if (event.key === 'Home') target = 0
    else if (event.key === 'End') target = count - 1
    if (target === null) return
    event.preventDefault()
    select(ids[target])
    refs.current[ids[target]]?.focus()
  }

  return { setRef, onKeyDown }
}
