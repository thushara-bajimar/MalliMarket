import { useState } from 'react'
import { Link } from 'react-router-dom'
import Badge from '../components/Badge.jsx'
import Button from '../components/Button.jsx'
import Card from '../components/Card.jsx'
import Input from '../components/Input.jsx'
import LoadingIndicator from '../components/LoadingIndicator.jsx'
import { useAuth } from '../context/AuthContext.jsx'

const farmerSuggestions = [
  'Write a listing description for fresh jasmine flowers harvested today.',
  'What should I consider before setting a selling price?',
  'How should I handle flowers after harvest in humid coastal weather?',
  'What details should I include when listing marigold flowers?',
]

const buyerSuggestions = [
  'What should I compare when choosing flower listings in Udupi?',
  'What should I check before ordering flowers from a marketplace listing?',
  'What information should I ask a farmer about a flower listing?',
  'How does a pre-order request for a future harvest generally work?',
  'How can I write a clear flower listing description?',
]

const initialMessage = (user) => ({
  id: 'welcome',
  sender: 'assistant',
  content: `Hello${user?.fullName ? `, ${user.fullName}` : ''}! I’m MalliMarket AI Farming Assistant. Ask me to draft a flower listing description, think through price-setting factors, or learn general flower handling and marketplace practices.`,
})

const AssistantPage = () => {
  const { currentUser } = useAuth()
  const [messages, setMessages] = useState(() => [initialMessage(currentUser)])
  const [question, setQuestion] = useState('')
  const [error, setError] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const [failedQuestion, setFailedQuestion] = useState('')
  const suggestions = currentUser?.role === 'farmer' ? farmerSuggestions : buyerSuggestions

  const ask = async (text, { appendUser = true } = {}) => {
    const prompt = text.trim()
    if (!prompt || isLoading) {
      if (!prompt) setError('Type a question to get started.')
      return
    }
    if (appendUser) {
      setMessages((current) => [...current, { id: `${Date.now()}-question`, sender: 'user', content: prompt }])
      setQuestion('')
    }
    setError('')
    setFailedQuestion('')

    setIsLoading(true)
    try {
      const response = await fetch('/api/assistant', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ question: prompt }),
      })
      const result = await response.json()
      if (!response.ok) throw new Error(result.error || 'The assistant could not answer. Please try again.')
      setMessages((current) => [...current, { id: `${Date.now()}-answer`, sender: 'assistant', content: result.answer }])
    } catch (requestError) {
      setError(requestError.message || 'Could not reach the assistant. Check your connection and try again.')
      setFailedQuestion(prompt)
    } finally {
      setIsLoading(false)
    }
  }

  const handleSubmit = (event) => {
    event.preventDefault()
    if (!question.trim()) {
      setError('Type a question to get started.')
      return
    }
    ask(question)
  }

  const startNewConversation = () => {
    setMessages([initialMessage(currentUser)])
    setQuestion('')
    setError('')
    setFailedQuestion('')
  }

  return (
    <div className="mx-auto w-full max-w-5xl px-4 py-8 sm:px-6 sm:py-12 lg:px-8">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <Badge tone="neutral">AI farming assistant</Badge>
          <h1 className="mt-3 text-3xl font-semibold tracking-tight text-ink-900 sm:text-4xl">Malli Assistant</h1>
          <p className="mt-2 max-w-2xl text-sm leading-6 text-ink-500">Gemini-powered help with flower listings, handling, pricing factors and marketplace questions for Udupi and Dakshina Kannada.</p>
        </div>
        <Button disabled={isLoading} onClick={startNewConversation} variant="secondary">New conversation</Button>
      </div>

      <Card className="mt-6 overflow-hidden">
        <div aria-live="polite" aria-relevant="additions" className="grid max-h-[52vh] min-h-64 gap-4 overflow-y-auto bg-soil-50 p-4 sm:p-6" role="log" aria-label="Assistant conversation">
          {messages.map((message) => (
            <div className={`max-w-[90%] rounded-2xl px-4 py-3 sm:max-w-[82%] ${message.sender === 'user' ? 'ml-auto bg-leaf-700 text-white' : 'mr-auto border border-soil-200 bg-white text-ink-900'}`} key={message.id}>
              <p className={`mb-1 text-[11px] font-semibold uppercase tracking-wide ${message.sender === 'user' ? 'text-leaf-100' : 'text-leaf-700'}`}>
                {message.sender === 'user' ? 'You' : 'MalliMarket AI'}
              </p>
              <p className="whitespace-pre-line wrap-break-word text-sm leading-6">{message.content}</p>
            </div>
          ))}
        </div>

        <div className="p-4 sm:p-6">
          {isLoading && <div className="mb-4"><LoadingIndicator label="MalliMarket AI is thinking…" /></div>}
          <p className="text-xs font-semibold uppercase tracking-wide text-ink-500">Suggested questions</p>
          <div className="mt-2 flex flex-wrap gap-2">
            {suggestions.map((suggestion) => (
              <Button className="whitespace-normal text-left" disabled={isLoading} key={suggestion} onClick={() => ask(suggestion)} size="sm" variant="secondary">
                {suggestion}
              </Button>
            ))}
          </div>
          <form className="mt-5 flex flex-col gap-2 sm:flex-row" onSubmit={handleSubmit}>
            <Input aria-label="Your question" autoComplete="off" className="flex-1" disabled={isLoading} id="assistant-question" name="question" onChange={(event) => setQuestion(event.target.value)} placeholder="Ask about flower care, listing descriptions or pricing factors…" value={question} />
            <Button className="sm:self-end" disabled={!question.trim() || isLoading} type="submit">Ask</Button>
          </form>
          {error && <div className="mt-2 flex flex-wrap items-center gap-3" role="alert"><p className="text-sm text-red-700">{error}</p>{failedQuestion && <Button onClick={() => ask(failedQuestion, { appendUser: false })} size="sm" variant="secondary">Retry</Button>}</div>}
          <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-soil-100 pt-4">
            <p className="text-xs leading-5 text-ink-500">Gemini provides general guidance, not verified market prices or a substitute for local agricultural expertise. It does not read your account’s listing or order data.</p>
            {!currentUser && <Link className="text-xs font-semibold text-leaf-700 hover:text-leaf-900" to="/login">Log in for role-specific answers</Link>}
          </div>
        </div>
      </Card>
    </div>
  )
}

export default AssistantPage
