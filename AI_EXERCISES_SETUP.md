# AI-Generated Exercises Setup Guide

## Overview

The Polish Exercises platform now supports AI-generated exercises powered by Claude 3.5 Sonnet. When a user selects an AI exercise, questions are generated on-demand based on the exercise's prompt.

## Setup Instructions

### 1. Get an Anthropic API Key

1. Visit https://console.anthropic.com/
2. Sign up for an account (or log in if you already have one)
3. Navigate to "API Keys" 
4. Create a new API key
5. Copy the key (you'll only see it once!)

### 2. Configure Environment Variables

In the `server/` directory, create a `.env` file:

```bash
# Copy from .env.example
cp .env.example .env
```

Edit `.env` and add your API key:

```
ANTHROPIC_API_KEY=your_actual_api_key_here
PORT=5000
NODE_ENV=development
```

⚠️ **Important**: Never commit `.env` to version control. It's already in `.gitignore`.

### 3. Start the Application

```bash
cd "d:\Work\GitHub\Polish Exercises"
npm run dev
```

Visit http://localhost:5173 and you'll see:
- **Polish Cases** (static exercises - unchanged)
- **Polish Verbs (AI-Generated)** (new! generates fresh questions each time)

## How It Works

### AI Exercise Flow

1. User selects "Polish Verbs (AI-Generated)"
2. Frontend requests: `GET /api/exercises/polish-verbs-ai`
3. Backend detects it's an AIExercise
4. Claude service calls Anthropic API with the exercise's prompt
5. Claude generates 6 multiple-choice questions
6. Questions are parsed and returned to the frontend
7. User completes the quiz
8. Next time they select it, fresh questions are generated

### Architecture

**New Files:**
- `server/src/services/claudeService.ts` - Handles Claude API calls
- `server/src/exercises/AIExercise.ts` - Abstract base class for AI exercises
- `server/src/exercises/PolishVerbsAIExercise.ts` - Polish Verbs AI implementation
- `server/.env.example` - Template for environment variables
- `server/.env` - Your actual credentials (not in git)

**Modified Files:**
- `server/src/index.ts` - Loads dotenv configuration
- `server/src/routes/exercises.ts` - Handles AI exercise generation
- `server/src/exercises/index.ts` - Registers PolishVerbsAIExercise
- `server/src/types/exercises.ts` - Added 'polish-verbs-ai' to ExerciseType
- `server/package.json` - Added @anthropic-ai/sdk and dotenv

## Adding More AI Exercises

To add a new AI exercise (e.g., Polish Adjectives):

### 1. Create the Exercise Class

```typescript
// server/src/exercises/PolishAdjectivesAIExercise.ts
import { AIExercise } from './AIExercise.js';
import { ExerciseMetadata } from '../types/exercises.js';

export class PolishAdjectivesAIExercise extends AIExercise {
  getMetadata(): ExerciseMetadata {
    return {
      id: 'polish-adjectives-ai',
      name: 'Polish Adjectives (AI-Generated)',
      description: 'Practice Polish adjective agreement with AI-generated questions.',
      category: 'adjectives'
    };
  }

  getPrompt(): string {
    return `You are a Polish language teacher. Generate exactly 6 multiple-choice questions...
    [your prompt here]`;
  }
}
```

### 2. Register It

In `server/src/exercises/index.ts`:

```typescript
import { PolishAdjectivesAIExercise } from './PolishAdjectivesAIExercise.js';

export function initializeExercises(): void {
  exerciseRegistry.register('polish-cases', new PolishCasesExercise());
  exerciseRegistry.register('polish-verbs-ai', new PolishVerbsAIExercise());
  exerciseRegistry.register('polish-adjectives-ai', new PolishAdjectivesAIExercise()); // Add this
}
```

### 3. Update Type Definitions

In `server/src/types/exercises.ts` and `client/src/types/index.ts`:

```typescript
export type ExerciseType = 'polish-cases' | 'verbs' | 'adjectives' | 'vocabulary' | 'polish-verbs-ai' | 'polish-adjectives-ai';
```

Done! The new exercise will appear in the UI automatically.

## Pricing & Limits

- **Free Tier**: Limited API usage
- **Paid Tier**: Pay-as-you-go pricing
- **Cost per exercise**: ~$0.01-0.02 per 6-question set (varies by prompt length)

Check https://www.anthropic.com/pricing for current rates.

## Troubleshooting

### "API Key not found" error
- Make sure `.env` file exists in the `server/` directory
- Check that `ANTHROPIC_API_KEY` is set correctly
- Restart the dev server after creating `.env`

### "Failed to generate questions" error
- Check API key is valid at https://console.anthropic.com/
- Verify API key has sufficient credits
- Check Claude is responding with valid JSON (inspect server logs)

### Questions are generated but look wrong
- Edit the `getPrompt()` method in the exercise class
- Be more specific about desired topics, difficulty, and format
- Test your prompt at https://console.anthropic.com/

## Static vs AI Exercises

| Feature | Static (Polish Cases) | AI-Generated (Polish Verbs) |
|---------|----------------------|---------------------------|
| Questions | Fixed, pre-written | Generated fresh each time |
| Consistency | Always the same | Varies (always different) |
| Speed | Instant | ~2-3 seconds (API call) |
| Cost | Free | ~$0.01-0.02 per session |
| Storage | In code | Not stored, ephemeral |

## Files to Keep Private

Add to `.gitignore` (already done):
```
.env          # Your API key!
.env.local    # Local overrides
node_modules/ # Dependencies
dist/         # Build output
```

---

**That's it!** Your AI-powered Polish learning platform is ready. Enjoy! 🇵🇱
