import { Router } from 'express';
import { callGroq } from '../services/ai.service';
import { getSystemPrompt } from '../prompts';
import { AIMessage, ChatResponse, ErrorResponse } from '../types';

const router = Router();

// Chat endpoint
router.post('/', async (req, res) => {
  const userMessages = req.body.messages as any[];

  try {
    const messages: AIMessage[] = [
      {
        role: 'user',
        content: `${getSystemPrompt()}\n\n` + userMessages.map((m: any) => m.content).join('\n'),
      },
    ];

    const output = await callGroq(messages, 8000);
    
    const response: ChatResponse = {
      response: output,
    };
    
    res.json(response);
  } catch (error: any) {
    console.error('Error in chat route:', error);
    const errorMessage = error?.message || 'Failed to process chat request';
    const errorResponse: ErrorResponse = { error: errorMessage };
    res.status(500).json(errorResponse);
  }
});

export default router; 