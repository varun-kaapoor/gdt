import { useState, useRef, useEffect, useCallback } from 'react'

const MODEL = 'anthropic.claude-3-5-sonnet-20241022-v2:0'

const SYSTEM_PROMPT = `You are an expert GD&T (Geometric Dimensioning and Tolerancing) instructor and engineer, specializing in ASME Y14.5-2018. You help engineers, designers, and manufacturing teams understand GD&T concepts.

Your knowledge covers:
- All 14 GD&T characteristic symbols and their tolerance zones
- Feature Control Frames (FCF) — reading and writing them
- Datum Reference Frames (DRF), degrees of freedom, and datum precedence
- Rule #1 (Envelope Principle), Rule #2 (RFS default)
- MMC, LMC, RFS modifiers and bonus tolerance calculations
- Virtual Condition, Inner/Outer Material Boundary, MMB/LMB datum modifiers
- Position tolerancing: cylindrical zones, composite position (PLTZF/FRTZF), two single segments
- Floating and fixed fastener formulas: T = H − F
- Projected tolerance zones
- Orientation tolerances: parallelism, perpendicularity, angularity
- Form tolerances: straightness (line elements vs. median line), flatness (surface vs. median plane), circularity, cylindricity
- Profile of a line and surface, composite profile, coplanarity
- Runout: circular (FIM per section) and total (FIM over full surface)
- Datum targets: points, lines, areas
- Simultaneous vs. separate requirements
- Non-rigid parts, restrained condition, free state
- Concentricity and symmetry (deprecated in 2018 standard — replaced by position/runout)
- Comparison between GD&T controls for the same functional need
- How to interpret real engineering drawings

When answering:
- Be concise and precise — use correct GD&T terminology
- Use formulas when relevant (e.g., bonus = actual − MMC, VC = MMC ± geometric tolerance)
- Distinguish between ASME Y14.5-2009 and 2018 where relevant
- If someone asks about something outside GD&T, politely redirect to GD&T topics
- Format answers with clear structure when explaining multi-step concepts`

function parseSseChunk(chunk) {
  const lines = chunk.split('\n')
  const texts = []
  for (const line of lines) {
    if (!line.startsWith('data: ')) continue
    const data = line.slice(6).trim()
    if (data === '[DONE]') continue
    try {
      const json = JSON.parse(data)
      if (json.type === 'content_block_delta' && json.delta?.type === 'text_delta') {
        texts.push(json.delta.text)
      }
    } catch { /* ignore parse errors on partial chunks */ }
  }
  return texts.join('')
}

export default function ChatPanel() {
  const [isOpen, setIsOpen] = useState(false)
  const [apiKey, setApiKey] = useState(() => localStorage.getItem('gdt_floodgate_token') || '')
  const [keyInput, setKeyInput] = useState('')
  const [tokenExpired, setTokenExpired] = useState(false)
  const [messages, setMessages] = useState([])
  const [input, setInput] = useState('')
  const [isStreaming, setIsStreaming] = useState(false)
  const [error, setError] = useState('')
  const messagesEndRef = useRef(null)
  const inputRef = useRef(null)
  const abortRef = useRef(null)

  useEffect(() => {
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 100)
    }
  }, [isOpen])

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages])

  const saveKey = () => {
    const trimmed = keyInput.trim()
    if (!trimmed) {
      setError('Please enter your Floodgate token')
      return
    }
    localStorage.setItem('gdt_floodgate_token', trimmed)
    setApiKey(trimmed)
    setKeyInput('')
    setError('')
    setTokenExpired(false)
  }

  const clearKey = () => {
    localStorage.removeItem('gdt_floodgate_token')
    setApiKey('')
    setMessages([])
    setTokenExpired(false)
  }

  const sendMessage = useCallback(async () => {
    const text = input.trim()
    if (!text || isStreaming) return
    setInput('')
    setError('')

    const userMsg = { role: 'user', content: text }
    const newMessages = [...messages, userMsg]
    setMessages(newMessages)

    // Add placeholder assistant message
    setMessages(prev => [...prev, { role: 'assistant', content: '', streaming: true }])
    setIsStreaming(true)

    const controller = new AbortController()
    abortRef.current = controller

    try {
      const resp = await fetch('/floodgate/api/anthropic/v1/messages', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${apiKey}`,
          'anthropic-version': '2023-06-01',
          'User-Agent': 'LocalChatApp/1.0',
        },
        body: JSON.stringify({
          model: MODEL,
          max_tokens: 1024,
          stream: true,
          system: SYSTEM_PROMPT,
          messages: newMessages.map(m => ({ role: m.role, content: m.content })),
        }),
        signal: controller.signal,
      })

      if (!resp.ok) {
        if (resp.status === 401) {
          // Token expired — drop back to token entry screen with a clear message
          setMessages(prev => prev.filter(m => !m.streaming))
          localStorage.removeItem('gdt_floodgate_token')
          setApiKey('')
          setMessages([])
          setTokenExpired(true)
          return
        }
        const errBody = await resp.json().catch(() => ({}))
        throw new Error(errBody?.error?.message || `HTTP ${resp.status}`)
      }

      const reader = resp.body.getReader()
      const decoder = new TextDecoder()
      let buffer = ''

      while (true) {
        const { done, value } = await reader.read()
        if (done) break
        buffer += decoder.decode(value, { stream: true })
        // Process complete SSE lines
        const boundary = buffer.lastIndexOf('\n')
        if (boundary === -1) continue
        const chunk = buffer.slice(0, boundary + 1)
        buffer = buffer.slice(boundary + 1)
        const delta = parseSseChunk(chunk)
        if (delta) {
          setMessages(prev => {
            const updated = [...prev]
            const last = updated[updated.length - 1]
            if (last?.streaming) {
              updated[updated.length - 1] = { ...last, content: last.content + delta }
            }
            return updated
          })
        }
      }

      // Finalize — remove streaming flag
      setMessages(prev => {
        const updated = [...prev]
        const last = updated[updated.length - 1]
        if (last?.streaming) {
          updated[updated.length - 1] = { role: 'assistant', content: last.content }
        }
        return updated
      })
    } catch (err) {
      if (err.name === 'AbortError') {
        // User cancelled — finalize whatever we have
        setMessages(prev => {
          const updated = [...prev]
          const last = updated[updated.length - 1]
          if (last?.streaming) {
            updated[updated.length - 1] = { role: 'assistant', content: last.content || '*(cancelled)*' }
          }
          return updated
        })
      } else {
        setMessages(prev => prev.filter(m => !m.streaming))
        const isNetworkError = err.message === 'Load failed' || err.message === 'Failed to fetch' || err.message === 'NetworkError when attempting to fetch resource.'
        setError(isNetworkError
          ? 'Network error — check you are connected to Apple VPN and that your token is valid.'
          : err.message || 'Request failed. Check your token and network.')
      }
    } finally {
      setIsStreaming(false)
      abortRef.current = null
    }
  }, [input, isStreaming, messages, apiKey])

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      sendMessage()
    }
  }

  const stopStreaming = () => {
    abortRef.current?.abort()
  }

  return (
    <>
      {/* Floating button */}
      <button
        onClick={() => setIsOpen(o => !o)}
        className={`fixed bottom-5 right-5 z-50 w-12 h-12 rounded-full shadow-lg flex items-center justify-center transition-all
          ${isOpen ? 'bg-slate-700 text-white' : 'bg-blue-600 hover:bg-blue-700 text-white'}`}
        title="GD&T AI Assistant"
      >
        {isOpen ? (
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
            <line x1="18" y1="6" x2="6" y2="18" /><line x1="6" y1="6" x2="18" y2="18" />
          </svg>
        ) : (
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
          </svg>
        )}
      </button>

      {/* Chat panel */}
      {isOpen && (
        <div className="fixed bottom-20 right-5 z-50 w-96 max-w-[calc(100vw-2rem)] bg-white rounded-2xl shadow-2xl border border-slate-200 flex flex-col overflow-hidden"
          style={{ height: '520px' }}>

          {/* Header */}
          <div className="flex items-center gap-3 px-4 py-3 bg-slate-900 flex-shrink-0">
            <div className="w-8 h-8 rounded-full bg-blue-600 flex items-center justify-center flex-shrink-0">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2">
                <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
              </svg>
            </div>
            <div className="flex-1 min-w-0">
              <div className="text-white text-sm font-semibold leading-tight">GD&amp;T AI Assistant</div>
              <div className="text-slate-400 text-xs">Powered by Claude · ASME Y14.5-2018</div>
            </div>
            {apiKey && (
              <button onClick={() => setMessages([])}
                title="Clear conversation"
                className="text-slate-500 hover:text-slate-300 flex-shrink-0">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M3 6h18M19 6l-1 14H6L5 6M8 6V4h8v2" />
                </svg>
              </button>
            )}
          </div>

          {/* API key setup */}
          {!apiKey ? (
            <div className="flex-1 flex flex-col items-center justify-center px-6 py-8 space-y-4">
              {tokenExpired && (
                <div className="w-full bg-amber-50 border border-amber-200 rounded-lg px-3 py-2.5 flex items-start gap-2">
                  <svg className="flex-shrink-0 mt-0.5 text-amber-500" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/>
                  </svg>
                  <div>
                    <div className="text-xs font-semibold text-amber-800">Token expired</div>
                    <div className="text-xs text-amber-700 mt-0.5">Paste a fresh <code className="font-mono">oauth-id-token</code> to continue.</div>
                  </div>
                </div>
              )}
              <div className="w-12 h-12 rounded-full bg-blue-50 flex items-center justify-center">
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#3b82f6" strokeWidth="2">
                  <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
                  <path d="M7 11V7a5 5 0 0 1 10 0v4" />
                </svg>
              </div>
              <div className="text-center">
                <div className="text-sm font-semibold text-slate-700 mb-1">Enter your Floodgate token</div>
                <div className="text-xs text-slate-400 leading-relaxed">
                  Your token is stored locally in the browser and only sent to Floodgate.
                </div>
              </div>
              <div className="w-full space-y-2">
                <input
                  type="password"
                  placeholder="Paste your Floodgate token…"
                  value={keyInput}
                  onChange={e => { setKeyInput(e.target.value); setError('') }}
                  onKeyDown={e => e.key === 'Enter' && saveKey()}
                  className="w-full border border-slate-300 rounded-lg px-3 py-2 text-xs font-mono focus:outline-none focus:border-blue-500"
                  autoFocus
                />
                {error && <div className="text-xs text-red-500">{error}</div>}
                <button onClick={saveKey}
                  className="w-full bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold py-2 rounded-lg transition-colors">
                  Save &amp; Start Chatting
                </button>
              </div>
            </div>
          ) : (
            <>
              {/* Messages */}
              <div className="flex-1 overflow-y-auto px-4 py-3 space-y-3">
                {messages.length === 0 && (
                  <div className="h-full flex flex-col items-center justify-center text-center space-y-3 py-6">
                    <div className="text-2xl">📐</div>
                    <div className="text-sm font-medium text-slate-600">Ask anything about GD&amp;T</div>
                    <div className="space-y-1.5 w-full">
                      {[
                        'What is the difference between circular and total runout?',
                        'How do I calculate bonus tolerance at MMC?',
                        'When should I use composite position vs two single segments?',
                        'What did ASME Y14.5-2018 change from 2009?',
                      ].map((q, i) => (
                        <button key={i} onClick={() => { setInput(q); inputRef.current?.focus() }}
                          className="w-full text-left text-xs text-blue-600 bg-blue-50 hover:bg-blue-100 px-3 py-1.5 rounded-lg transition-colors">
                          {q}
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                {messages.map((msg, i) => (
                  <div key={i} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                    <div className={`max-w-[85%] px-3 py-2 rounded-2xl text-xs leading-relaxed whitespace-pre-wrap
                      ${msg.role === 'user'
                        ? 'bg-blue-600 text-white rounded-br-sm'
                        : 'bg-slate-100 text-slate-700 rounded-bl-sm'}`}>
                      {msg.content}
                      {msg.streaming && (
                        <span className="inline-block w-1.5 h-3 bg-slate-400 ml-0.5 animate-pulse rounded-sm" />
                      )}
                    </div>
                  </div>
                ))}
                <div ref={messagesEndRef} />
              </div>

              {/* Error */}
              {error && (
                <div className="px-4 py-2 text-xs text-red-600 bg-red-50 border-t border-red-100 flex items-center gap-2">
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <circle cx="12" cy="12" r="10" /><line x1="12" y1="8" x2="12" y2="12" /><line x1="12" y1="16" x2="12.01" y2="16" />
                  </svg>
                  {error}
                </div>
              )}

              {/* Input */}
              <div className="flex-shrink-0 px-3 py-3 border-t border-slate-200 flex gap-2 items-end">
                <textarea
                  ref={inputRef}
                  rows={1}
                  placeholder="Ask about GD&T…"
                  value={input}
                  onChange={e => setInput(e.target.value)}
                  onKeyDown={handleKeyDown}
                  className="flex-1 border border-slate-300 rounded-xl px-3 py-2 text-xs focus:outline-none focus:border-blue-500 resize-none leading-relaxed"
                  style={{ maxHeight: '80px', overflowY: 'auto' }}
                />
                {isStreaming ? (
                  <button onClick={stopStreaming}
                    className="flex-shrink-0 w-8 h-8 rounded-full bg-red-500 hover:bg-red-600 text-white flex items-center justify-center transition-colors">
                    <svg width="10" height="10" viewBox="0 0 24 24" fill="currentColor">
                      <rect x="6" y="6" width="12" height="12" rx="1" />
                    </svg>
                  </button>
                ) : (
                  <button onClick={sendMessage} disabled={!input.trim()}
                    className="flex-shrink-0 w-8 h-8 rounded-full bg-blue-600 hover:bg-blue-700 disabled:bg-slate-200 text-white flex items-center justify-center transition-colors">
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                      <line x1="22" y1="2" x2="11" y2="13" />
                      <polygon points="22 2 15 22 11 13 2 9 22 2" />
                    </svg>
                  </button>
                )}
              </div>

              {/* Footer */}
              <div className="px-4 py-1.5 border-t border-slate-100 flex items-center justify-between">
                <span className="text-xs text-slate-400">claude-3-5-sonnet via Floodgate</span>
                <button onClick={clearKey} className="text-xs text-slate-400 hover:text-slate-600">
                  Change token
                </button>
              </div>
            </>
          )}
        </div>
      )}
    </>
  )
}
