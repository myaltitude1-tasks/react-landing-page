import { useState } from 'react'
import { privacyNotice } from '../../data/privacyNotice.js'

const STORAGE_KEY = 'nuvique-privacy-notice-dismissed'

function wasDismissed() {
  try {
    return window.localStorage.getItem(STORAGE_KEY) === 'true'
  } catch {
    return false
  }
}

export default function PrivacyNotice() {
  const [visible, setVisible] = useState(() => !wasDismissed())

  function dismiss() {
    try {
      window.localStorage.setItem(STORAGE_KEY, 'true')
    } catch {
      // The notice can still be dismissed for this page view when storage is unavailable.
    }
    setVisible(false)
  }

  if (!visible) return null

  return (
    <aside
      role="region"
      aria-label="Privacy and browser storage notice"
      className="surface-dark fixed bottom-20 left-4 right-4 z-40 rounded-2xl border border-ink-600 p-4 shadow-lift sm:bottom-5 sm:right-24 sm:max-w-[42rem] sm:p-5"
    >
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between sm:gap-6">
        <div>
          <h2 className="font-display text-sm font-semibold text-text-on-dark">
            {privacyNotice.title}
          </h2>
          <p className="mt-1 text-sm leading-[1.55] text-text-on-dark-muted">{privacyNotice.text}</p>
          <a
            href="/privacy-policy.html"
            className="mt-1 inline-flex min-h-8 items-center text-sm font-semibold text-flux-400 underline underline-offset-4 hover:text-text-on-dark"
          >
            {privacyNotice.policy}
          </a>
        </div>
        <button
          type="button"
          onClick={dismiss}
          className="inline-flex min-h-10 shrink-0 items-center justify-center rounded-button bg-signal-400 px-4 font-display text-sm font-semibold text-ink-950 hover:bg-signal-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-flux-400"
        >
          {privacyNotice.dismiss}
        </button>
      </div>
    </aside>
  )
}
