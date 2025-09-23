import { NextRequest, NextResponse } from 'next/server'

export async function POST(request: NextRequest) {
  try {
    const { message } = await request.json()
    
    if (!message) {
      return NextResponse.json({ error: 'Message is required' }, { status: 400 })
    }

    const apiKey = process.env.GEMINI_API_KEY
    
    if (!apiKey) {
      console.error('Gemini API key not found in environment variables')
      return NextResponse.json({ error: 'Gemini API key not configured' }, { status: 500 })
    }

    console.log('Gemini API key found, making request...')

    const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=${apiKey}`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        contents: [{
          parts: [{
            text: `You are a helpful AI fashion assistant for Pixel Fits, an Indian e-commerce platform specializing in AI-powered fashion recommendations for brown skin tones. 

User message: "${message}"

Please provide a helpful, friendly response about fashion, styling, or our products. Keep responses concise (2-3 sentences) and relevant to Indian fashion, skin tone considerations, and our AI-powered recommendations.`
          }]
        }]
      })
    })

    if (!response.ok) {
      const errorText = await response.text()
      console.error(`Gemini API error: ${response.status}`, errorText)
      throw new Error(`Gemini API error: ${response.status} - ${errorText}`)
    }

    const data = await response.json()
    console.log('Gemini API response received:', data)
    
    if (data.candidates && data.candidates.length > 0) {
      return NextResponse.json({ 
        response: data.candidates[0].content.parts[0].text 
      })
    } else {
      console.error('No candidates in Gemini response:', data)
      throw new Error('No response from Gemini API')
    }
  } catch (error) {
    console.error('Error calling Gemini API:', error)
    return NextResponse.json({ 
      error: 'Failed to get AI response',
      fallback: "I'm sorry, I'm having trouble connecting right now. Please try again in a moment!"
    }, { status: 500 })
  }
}
