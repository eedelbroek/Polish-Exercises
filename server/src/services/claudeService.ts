import Anthropic from '@anthropic-ai/sdk';
import { Exercise } from '../types/exercises.js';

const client = new Anthropic({
  apiKey: process.env.ANTHROPIC_API_KEY
});

export async function generateQuestionsWithClaude(prompt: string): Promise<Exercise[]> {
  try {
    const message = await client.messages.create({
      model: 'claude-3-5-sonnet-20241022',
      max_tokens: 2048,
      messages: [
        {
          role: 'user',
          content: prompt
        }
      ]
    });

    // Extract the text content from the response
    const responseText = message.content
      .filter(block => block.type === 'text')
      .map(block => (block as { type: 'text'; text: string }).text)
      .join('');

    // Parse the JSON response
    const jsonMatch = responseText.match(/\[[\s\S]*\]/);
    if (!jsonMatch) {
      throw new Error('Could not find JSON array in Claude response');
    }

    const questions: Exercise[] = JSON.parse(jsonMatch[0]);

    // Validate the structure
    if (!Array.isArray(questions)) {
      throw new Error('Claude response is not an array');
    }

    // Ensure all questions have required fields
    return questions.map((q, idx) => ({
      id: q.id || String(idx + 1),
      question: q.question,
      options: q.options,
      correctAnswer: q.correctAnswer,
      explanation: q.explanation
    }));
  } catch (error) {
    console.error('Error generating questions with Claude:', error);
    throw new Error(
      `Failed to generate questions: ${error instanceof Error ? error.message : 'Unknown error'}`
    );
  }
}
