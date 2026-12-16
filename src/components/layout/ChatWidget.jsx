import { useEffect, useRef, useState } from 'react'
import { MessageCircle, Send, X } from 'lucide-react'
import { chat } from '../../data/chat.js'

function getAnswer(question) {
  const text = question.toLowerCase()

  if (/price|cost|plan|subscription/.test(text)) return chat.answers.pricing
  if (/privacy|email|data sent|store|save/.test(text)) return chat.answers.privacy
  if (/demo|contact|talk|book/.test(text)) return chat.answers.demo
  if (/who|team|user|role|architect|analyst|engineer/.test(text)) return chat.answers.audience
  if (/live|real.time|stream|connect|execute|run|ingest|process/.test(text))
    return chat.answers.scope
  if (/what|manage|source|pipeline|transform|quality|history|workspace/.test(text)) {
    return chat.answers.product
  }
  return chat.answers.fallback
}

export default function ChatWidget() {
  const [open, setOpen] = useState(false)
  const [draft, setDraft] = useState('')
  const [messages, setMessages] = useState([{ id: 0, role: 'assistant', text: chat.greeting }])
  const counter = useRef(1)
  const inputRef = useRef(null)
  const triggerRef = useRef(null)
  const endRef = useRef(null)

  useEffect(() => {
    if (open) {
      inputRef.current?.focus()
      endRef.current?.scrollIntoView({ block: 'nearest' })
    }
  }, [open, messages.length])

  function submit(question = draft) {
    const text = question.trim()
    if (!text) return

    const userMessage = { id: counter.current++, role: 'user', text }
    const assistantMessage = { id: counter.current++, role: 'assistant', text: getAnswer(text) }
    setMessages((current) => [...current, userMessage, assistantMessage])
    setDraft('')
  }

  function close() {
    setOpen(false)
    triggerRef.current?.focus()
  }

  return (
    <div className="fixed bottom-4 right-4 z-50 sm:bottom-5 sm:right-5">
      {open && (
        <section
          id="nuvique-chat-panel"
          role="dialog"
          aria-labelledby="nuvique-chat-title"
          onKeyDown={(event) => {
            if (event.key === 'Escape') close()
          }}
          className="surface-dark mb-4 flex h-[min(34rem,calc(100dvh-8rem))] w-[min(24rem,calc(100vw-2rem))] flex-col overflow-hidden rounded-3xl border border-ink-600 shadow-lift"
        >
          <header className="flex items-start justify-between gap-3 border-b border-ink-600 px-4 py-4 sm:px-5">
            <div>
              <h2
                id="nuvique-chat-title"
                className="font-display text-base font-semibold text-text-on-dark"
              >
                {chat.title}
              </h2>
              <p className="mt-1 text-xs leading-[1.5] text-text-on-dark-muted">{chat.subtitle}</p>
            </div>
            <button
              type="button"
              onClick={close}
              aria-label="Close chat"
              className="inline-flex size-10 shrink-0 items-center justify-center rounded-button text-text-on-dark-muted hover:bg-ink-800 hover:text-text-on-dark focus-visible:outline-2 focus-visible:outline-flux-400"
            >
              <X size={19} aria-hidden="true" />
            </button>
          </header>

          <div className="min-h-0 flex-1 overflow-y-auto px-4 py-4 sm:px-5" aria-live="polite">
            <div className="grid gap-3">
              {messages.map((message) => (
                <p
                  key={message.id}
                  className={`max-w-[92%] whitespace-pre-wrap rounded-2xl px-3.5 py-3 text-sm leading-[1.6] ${message.role === 'user' ? 'ml-auto rounded-br-md bg-flux-600 text-white' : 'mr-auto rounded-bl-md bg-ink-800 text-text-on-dark'}`}
                >
                  {message.text}
                </p>
              ))}
              <span ref={endRef} aria-hidden="true" />
            </div>

            {messages.length === 1 && (
              <div className="mt-5 grid gap-2">
                <p className="text-xs font-semibold uppercase tracking-[0.12em] text-text-on-dark-muted">
                  Suggested questions
                </p>
                {chat.prompts.map((prompt) => (
                  <button
                    type="button"
                    key={prompt}
                    onClick={() => submit(prompt)}
                    className="min-h-10 rounded-xl border border-ink-600 px-3 text-left text-sm text-text-on-dark-muted hover:border-flux-400/60 hover:bg-ink-800 hover:text-text-on-dark focus-visible:outline-2 focus-visible:outline-flux-400"
                  >
                    {prompt}
                  </button>
                ))}
              </div>
            )}
          </div>

          <form
            className="border-t border-ink-600 p-3 sm:p-4"
            onSubmit={(event) => {
              event.preventDefault()
              submit()
            }}
          >
            <label htmlFor="nuvique-chat-input" className="sr-only">
              Ask the NuVique guide a question
            </label>
            <div className="flex items-center gap-2">
              <input
                ref={inputRef}
                id="nuvique-chat-input"
                value={draft}
                onChange={(event) => setDraft(event.target.value)}
                placeholder={chat.placeholder}
                maxLength={300}
                className="min-h-11 min-w-0 flex-1 rounded-xl border border-ink-600 bg-ink-900 px-3 text-sm text-text-on-dark placeholder:text-text-on-dark-muted focus:border-flux-400 focus-visible:outline-flux-400"
              />
              <button
                type="submit"
                aria-label={chat.send}
                disabled={!draft.trim()}
                className="inline-flex size-11 shrink-0 items-center justify-center rounded-xl bg-signal-400 text-ink-950 hover:bg-signal-300 disabled:cursor-not-allowed disabled:opacity-50 focus-visible:outline-2 focus-visible:outline-flux-400"
              >
                <Send size={17} aria-hidden="true" />
              </button>
            </div>
            <div className="mt-3 flex items-center justify-between gap-3">
              <p className="text-[11px] leading-[1.45] text-text-on-dark-muted">
                Local guide only · your chat is not sent or saved.
              </p>
              <a
                href="#cta"
                onClick={close}
                className="shrink-0 text-xs font-semibold text-flux-400 underline underline-offset-4 hover:text-text-on-dark"
              >
                Request a demo
              </a>
            </div>
          </form>
        </section>
      )}

      <button
        ref={triggerRef}
        type="button"
        aria-label={open ? 'Close NuVique guide' : 'Open NuVique guide'}
        aria-expanded={open}
        aria-controls="nuvique-chat-panel"
        onClick={() => setOpen((value) => !value)}
        className="ml-auto inline-flex min-h-14 items-center justify-center gap-2 rounded-full border border-ink-600 bg-signal-400 px-4 font-display text-sm font-semibold text-ink-950 shadow-lift hover:bg-signal-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-flux-400"
      >
        {open ? <X size={19} aria-hidden="true" /> : <MessageCircle size={19} aria-hidden="true" />}
        <span>{open ? 'Close' : 'Ask NuVique'}</span>
      </button>
    </div>
  )
}
