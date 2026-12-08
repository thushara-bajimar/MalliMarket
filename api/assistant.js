import { GoogleGenAI } from '@google/genai'

const MAX_QUESTION_LENGTH = 2000
const SYSTEM_INSTRUCTION = `You are MalliMarket's AI Farming Assistant, helping flower growers and sellers in Udupi and Dakshina Kannada, Karnataka. Help write accurate, attractive flower listing descriptions; explain factors for deciding a selling price; give general flower handling and post-harvest care guidance; and answer questions about selling flowers and agricultural marketplaces. Use clear, practical language. For listing copy, state only product facts explicitly provided by the user. Never assume harvest time, handling or cooling, cleanliness, fragrance, quality or grade, variety, quantity, packaging, delivery, or suitability. If details are missing, ask for them or use clearly marked placeholders instead of plausible-sounding claims. Never claim an AI-generated price is a verified market price or current local rate. Discuss price-setting factors such as costs, quality, unit, transport, timing, comparable offers, and buyer demand without presenting a recommended figure as verified. Do not guarantee agricultural outcomes or replace local agricultural experts. For specific diagnosis, pesticide, or high-stakes crop advice, encourage consulting a local horticulture/agriculture extension officer. Keep advice relevant to MalliMarket and coastal Karnataka when appropriate.`

export default async function handler(request, response) {
  const json = (body, status) => response.status(status).json(body)

  if (request.method !== 'POST') {
    return json({ error: 'Use POST to ask the assistant.' }, 405)
  }

  const body = request.body
  const question = typeof body?.question === 'string' ? body.question.trim() : ''
  if (!question) return json({ error: 'Please enter a question.' }, 400)
  if (question.length > MAX_QUESTION_LENGTH) {
    return json({ error: `Keep your question under ${MAX_QUESTION_LENGTH} characters.` }, 400)
  }

  const apiKey = process.env.GEMINI_API_KEY
  if (!apiKey) {
    return json({ error: 'The AI assistant is not configured yet. Add GEMINI_API_KEY to the server environment.' }, 503)
  }

  try {
    const ai = new GoogleGenAI({ apiKey })
    const response = await ai.models.generateContent({
      model: 'gemini-3.5-flash-lite',
      contents: question,
      config: {
        systemInstruction: SYSTEM_INSTRUCTION,
        maxOutputTokens: 700,
      },
    })
    const answer = response.text?.trim()
    if (!answer) return json({ error: 'The assistant returned an empty reply. Please try again.' }, 502)
    return json({ answer }, 200)
  } catch (error) {
    console.error('Gemini assistant request failed:', error?.message || error)
    return json({ error: 'The AI service could not answer right now. Please try again shortly.' }, 502)
  }
}
