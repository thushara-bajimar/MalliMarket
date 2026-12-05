import { useState } from 'react'
import { Link } from 'react-router-dom'
import Badge from '../components/Badge.jsx'
import Button from '../components/Button.jsx'
import Card from '../components/Card.jsx'
import Input from '../components/Input.jsx'
import { useAuth } from '../context/AuthContext.jsx'
import { useListings } from '../context/ListingsContext.jsx'
import { getAssistantReply } from '../lib/assistantResponses.js'

const farmerSuggestions = [
  'Which of my products are currently available?',
  'How many orders are pending?',
  'Which products have the highest buyer interest?',
  'What is the total value of my current listings?',
  'How can I improve my product listing?',
  'What should I consider before setting a selling price?',
]

const buyerSuggestions = [
  'Which flowers are currently available in Udupi?',
  'Show products between ₹100 and ₹200',
  'Which products have the highest available quantity?',
  'How do I place a pre-order?',
  'What is the status of my orders?',
]

const initialMessage = (user) => ({
  id: 'welcome',
  sender: 'assistant',
  content: `Hello${user?.fullName ? `, ${user.fullName}` : ''}! Ask me about current listings, order status or pre-orders. I’m a local demo assistant, not a connected AI model.`,
})

const AssistantPage = () => {
  const { currentUser } = useAuth()
  const { allListings, orders } = useListings()
  const [messages, setMessages] = useState(() => [initialMessage(currentUser)])
  const [question, setQuestion] = useState('')
  const [error, setError] = useState('')
  const suggestions = currentUser?.role === 'farmer' ? farmerSuggestions : buyerSuggestions

  const ask = (text) => {
    const prompt = text.trim()
    if (!prompt) {
      setError('Type a question to get started.')
      return
    }
    const response = getAssistantReply({ question: prompt, user: currentUser, listings: allListings, orders })
    const timestamp = Date.now()
    setMessages((current) => [
      ...current,
      { id: `${timestamp}-question`, sender: 'user', content: prompt },
      { id: `${timestamp}-answer`, sender: 'assistant', content: response },
    ])
    setQuestion('')
    setError('')
  }

  const handleSubmit = (event) => {
    event.preventDefault()
    ask(question)
  }

  const startNewConversation = () => {
    setMessages([initialMessage(currentUser)])
    setQuestion('')
    setError('')
  }

  return (
    <div className="mx-auto w-full max-w-5xl px-4 py-8 sm:px-6 sm:py-12 lg:px-8">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <Badge tone="neutral">Local demo assistant</Badge>
          <h1 className="mt-3 text-3xl font-semibold tracking-tight text-ink-900 sm:text-4xl">Malli Assistant</h1>
          <p className="mt-2 max-w-2xl text-sm leading-6 text-ink-500">Ask about your listings or current marketplace data. Responses use simple local rules and the data saved in this browser.</p>
        </div>
        <Button onClick={startNewConversation} variant="secondary">New conversation</Button>
      </div>

      <Card className="mt-6 overflow-hidden">
        <div aria-live="polite" aria-relevant="additions" className="grid max-h-[52vh] min-h-64 gap-4 overflow-y-auto bg-soil-50 p-4 sm:p-6" role="log" aria-label="Assistant conversation">
          {messages.map((message) => (
            <div className={`max-w-[90%] rounded-2xl px-4 py-3 sm:max-w-[82%] ${message.sender === 'user' ? 'ml-auto bg-leaf-700 text-white' : 'mr-auto border border-soil-200 bg-white text-ink-900'}`} key={message.id}>
              <p className={`mb-1 text-[11px] font-semibold uppercase tracking-wide ${message.sender === 'user' ? 'text-leaf-100' : 'text-leaf-700'}`}>
                {message.sender === 'user' ? 'You' : 'Malli Assistant · Demo'}
              </p>
              <p className="whitespace-pre-line wrap-break-word text-sm leading-6">{message.content}</p>
            </div>
          ))}
        </div>

        <div className="p-4 sm:p-6">
          <p className="text-xs font-semibold uppercase tracking-wide text-ink-500">Suggested questions</p>
          <div className="mt-2 flex flex-wrap gap-2">
            {suggestions.map((suggestion) => (
              <Button className="whitespace-normal text-left" key={suggestion} onClick={() => ask(suggestion)} size="sm" variant="secondary">
                {suggestion}
              </Button>
            ))}
          </div>
          <form className="mt-5 flex flex-col gap-2 sm:flex-row" onSubmit={handleSubmit}>
            <Input aria-label="Your question" autoComplete="off" className="flex-1" id="assistant-question" name="question" onChange={(event) => setQuestion(event.target.value)} placeholder="Ask about listings, orders or pre-orders…" value={question} />
            <Button className="sm:self-end" disabled={!question.trim()} type="submit">Ask</Button>
          </form>
          {error && <p className="mt-2 text-sm text-red-700" role="alert">{error}</p>}
          <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-soil-100 pt-4">
            <p className="text-xs leading-5 text-ink-500">No AI model or external API is connected. Listing/order answers come from this browser’s shared data; general tips are rule-based.</p>
            {!currentUser && <Link className="text-xs font-semibold text-leaf-700 hover:text-leaf-900" to="/login">Log in for role-specific answers</Link>}
          </div>
        </div>
      </Card>
    </div>
  )
}

export default AssistantPage
