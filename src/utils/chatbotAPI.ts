import axios from 'axios';

const GEMINI_API_KEY = import.meta.env.VITE_GEMINI_API_KEY;
const GEMINI_API_URL = 'https://generativelanguage.googleapis.com/v1beta/models/gemini-pro:generateContent';

interface ChatMessage {
  message: string;
  userId: string;
  context?: any;
}

interface GeminiResponse {
  candidates: Array<{
    content: {
      parts: Array<{
        text: string;
      }>;
    };
  }>;
}

class ChatbotAPI {
  private conversationHistory: Map<string, any[]> = new Map();

  async sendMessage(message: string, userId: string): Promise<{ data: { response: string } }> {
    try {
      // Get user's conversation history
      const history = this.conversationHistory.get(userId) || [];
      
      // Create context-aware prompt for EcoFinds marketplace
      const systemPrompt = `You are an AI shopping assistant for EcoFinds, a sustainable marketplace for pre-owned items. Your role is to:

1. Help users find products based on their needs and location
2. Negotiate prices with sellers on behalf of buyers (within their budget)
3. Provide product recommendations based on specifications
4. Answer questions about sustainability and eco-friendly shopping
5. Assist with natural language product searches
6. Help with location-based searches (e.g., "near Jaipur", "in Delhi")

Key capabilities:
- Product search with specifications (RAM, storage, condition, etc.)
- Price negotiation (simulate realistic negotiations within buyer's budget)
- Location-based recommendations
- Sustainability advice
- Product comparisons
- Budget-conscious suggestions

Example interactions:
- "Find me a second-hand laptop under ₹20,000 near Jaipur with at least 8GB RAM"
- "Negotiate the price of this laptop from ₹25,000 to ₹18,000"
- "Show me sustainable clothing options in good condition"

Be helpful, friendly, and focus on sustainable shopping practices. Always consider the user's budget and location preferences.

User message: ${message}`;

      const response = await axios.post(
        `${GEMINI_API_URL}?key=${GEMINI_API_KEY}`,
        {
          contents: [
            {
              parts: [
                {
                  text: systemPrompt
                }
              ]
            }
          ],
          generationConfig: {
            temperature: 0.7,
            topK: 40,
            topP: 0.95,
            maxOutputTokens: 1024,
          }
        },
        {
          headers: {
            'Content-Type': 'application/json',
          }
        }
      );

      const geminiResponse: GeminiResponse = response.data;
      const botResponse = geminiResponse.candidates[0]?.content?.parts[0]?.text || 
        "I'm sorry, I couldn't process that request. Could you please try again?";

      // Update conversation history
      history.push({ role: 'user', content: message });
      history.push({ role: 'assistant', content: botResponse });
      this.conversationHistory.set(userId, history.slice(-10)); // Keep last 10 messages

      return {
        data: {
          response: botResponse
        }
      };
    } catch (error) {
      console.error('Gemini API error:', error);
      
      // Fallback responses based on message content
      const fallbackResponse = this.getFallbackResponse(message);
      
      return {
        data: {
          response: fallbackResponse
        }
      };
    }
  }

  private getFallbackResponse(message: string): string {
    const lowerMessage = message.toLowerCase();
    
    if (lowerMessage.includes('laptop') && lowerMessage.includes('jaipur')) {
      return "I can help you find laptops near Jaipur! Based on your requirements for a laptop under ₹20,000 with 8GB RAM, I'd recommend checking our Electronics category. I can also help negotiate prices with sellers. What's your preferred brand or any other specific requirements?";
    }
    
    if (lowerMessage.includes('negotiate') || lowerMessage.includes('price')) {
      return "I'd be happy to help you negotiate! I can contact sellers on your behalf and try to get you a better price. What's your target budget for this item? I'll work within your range to get the best deal possible.";
    }
    
    if (lowerMessage.includes('laptop') || lowerMessage.includes('computer')) {
      return "I can help you find laptops! Based on your requirements, I'd recommend checking our Electronics category. What's your budget range and any specific requirements like RAM, storage, or brand preferences?";
    }
    
    if (lowerMessage.includes('clothing') || lowerMessage.includes('clothes')) {
      return "Great! I can help you find sustainable clothing options. What type of clothing are you looking for? I can search by size, style, brand, or condition to find the perfect eco-friendly pieces.";
    }
    
    if (lowerMessage.includes('near') || lowerMessage.includes('location')) {
      return "I can help you find items near your location! This helps reduce shipping costs and environmental impact. What area are you located in, and what are you looking for?";
    }
    
    return "I'm here to help you find amazing pre-owned items! You can ask me to search for specific products, help negotiate prices, or get recommendations. What are you looking for today?";
  }

  async searchProducts(query: string, filters?: any): Promise<any> {
    // This would integrate with your product search API
    return {
      products: [],
      message: `I'm searching for "${query}" with your specified criteria. Let me find the best matches for you!`
    };
  }

  async negotiatePrice(productId: string, currentPrice: number, targetPrice: number, userId: string): Promise<any> {
    // Simulate negotiation logic
    const negotiationResult = Math.random() > 0.3; // 70% success rate
    const finalPrice = negotiationResult ? 
      targetPrice + (currentPrice - targetPrice) * 0.2 : 
      currentPrice * 0.85;
    
    return {
      success: negotiationResult,
      finalPrice,
      message: negotiationResult ? 
        `Great news! I was able to negotiate the price down to ₹${finalPrice.toFixed(2)}!` :
        `The seller countered with ₹${finalPrice.toFixed(2)}. Would you like me to try again or accept this offer?`
    };
  }
}

export const chatbotAPI = new ChatbotAPI();