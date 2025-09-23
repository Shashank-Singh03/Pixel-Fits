/**
 * Gemini API integration for AI chat functionality
 */

interface GeminiResponse {
  candidates: Array<{
    content: {
      parts: Array<{
        text: string
      }>
    }
  }>
}

export async function generateAIResponse(userMessage: string): Promise<string> {
  try {
    const response = await fetch('/api/gemini', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ message: userMessage })
    })

    const data = await response.json()
    
    if (!response.ok) {
      console.error('API error:', data)
      // Return fallback response instead of throwing error
      return data.fallback || getFallbackResponse(userMessage)
    }
    
    if (data.response) {
      return data.response
    } else if (data.fallback) {
      return data.fallback
    } else {
      return getFallbackResponse(userMessage)
    }
  } catch (error) {
    console.error('Error calling Gemini API:', error)
    return getFallbackResponse(userMessage)
  }
}

function getFallbackResponse(userMessage: string): string {
  const responses = [
    "Based on your preferences, I'd recommend checking out our collection of cotton shirts and light kurtas for this weather.",
    "For your skin tone and height, our blue jeans and white kurtas would look great! They're also evergreen pieces.",
    "I suggest looking at our formal collection - we have some excellent blazers and suits that would be perfect for your needs.",
    "Our AI recommendation system considers weather, skin tone, and height to suggest the best fits. Would you like me to show you some options?",
    "That's a great choice! We have several items in that category. Let me help you find the perfect match.",
    "I can help you with size recommendations, styling tips, or finding specific items. What would you like to know more about?",
    "For Indian fashion, I'd recommend our kurta collection - they're perfect for any occasion and work great with your skin tone!",
    "Our AI analyzes your preferences to suggest the best outfits. Would you like to explore our men's, women's, or kids' collections?",
    "I can help you find the perfect outfit based on weather, your skin tone, and personal style. What are you looking for today?"
  ]
  
  // Simple keyword matching for more relevant responses
  const lowerMessage = userMessage.toLowerCase()
  
  if (lowerMessage.includes('weather') || lowerMessage.includes('hot') || lowerMessage.includes('cold')) {
    return "I can help you choose outfits based on the current weather! Our AI considers temperature and conditions to suggest the perfect clothing."
  }
  
  if (lowerMessage.includes('skin tone') || lowerMessage.includes('brown') || lowerMessage.includes('color')) {
    return "Our AI is specifically designed for brown skin tones! I can suggest colors and styles that will complement your complexion perfectly."
  }
  
  if (lowerMessage.includes('kurta') || lowerMessage.includes('traditional') || lowerMessage.includes('indian')) {
    return "Great choice! We have an amazing collection of kurtas, sarees, and traditional Indian wear. Let me show you some options that would look stunning on you."
  }
  
  if (lowerMessage.includes('formal') || lowerMessage.includes('office') || lowerMessage.includes('work')) {
    return "For formal occasions, I'd recommend our blazers, formal shirts, and elegant sarees. They're perfect for professional settings while maintaining style."
  }
  
  if (lowerMessage.includes('casual') || lowerMessage.includes('everyday') || lowerMessage.includes('comfortable')) {
    return "Our casual collection includes comfortable jeans, t-shirts, and light kurtas perfect for everyday wear. What's your preferred style?"
  }
  
  return responses[Math.floor(Math.random() * responses.length)]
}
