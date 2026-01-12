import Groq from 'groq-sdk';
import { config } from '../config/environment';
import { AIMessage } from '../types';

const groq = new Groq({
  apiKey: config.groqApiKey!,
});

export async function callGroq(messages: AIMessage[], maxTokens: number): Promise<string> {
  try {
    if (!config.groqApiKey) {
      throw new Error('GROQ_API_KEY is not set in environment variables');
    }

    const chatCompletion = await groq.chat.completions.create({
      messages: messages.map((msg) => ({
        role: msg.role === 'user' ? 'user' : 'assistant',
        content: msg.content,
      })),
      model: config.groqModel,
      max_tokens: maxTokens,
    });

    const content = chatCompletion.choices[0]?.message?.content || '';
    
    if (!content) {
      console.warn('Empty response from Groq API');
    }
    
    return content;
  } catch (error: any) {
    console.error('Error calling Groq API:', error);
    throw error;
  }
} 