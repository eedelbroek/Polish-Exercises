# Quick Setup for AI Exercises (2 Minutes)

## ⚡ TL;DR Setup

### Step 1: Get API Key (1 min)
```
Go to: https://console.anthropic.com/
→ Create Account
→ API Keys
→ Create Key
→ Copy it
```

### Step 2: Add to .env (30 sec)
```bash
# In server/.env, add:
ANTHROPIC_API_KEY=your_api_key_here
```

### Step 3: Start (30 sec)
```bash
npm run dev
```

## 🎯 Result

- Backend: http://localhost:5000
- Frontend: http://localhost:5174

You now have:
- ✅ Polish Cases (static)
- ✅ Polish Verbs (AI-generated, fresh each time)

## 📝 Add New AI Exercise (5 min)

Create `server/src/exercises/YourExerciseAIExercise.ts`:

```typescript
import { AIExercise } from './AIExercise.js';
import { ExerciseMetadata } from '../types/exercises.js';

export class YourExerciseAIExercise extends AIExercise {
  getMetadata(): ExerciseMetadata {
    return {
      id: 'your-exercise-ai',
      name: 'Your Exercise (AI)',
      description: 'Description here',
      category: 'your-category'
    };
  }

  getPrompt(): string {
    return `Generate 6 questions about... [your topic]`;
  }
}
```

Register in `server/src/exercises/index.ts`:
```typescript
exerciseRegistry.register('your-exercise-ai', new YourExerciseAIExercise());
```

Update types (both server and client):
```typescript
export type ExerciseType = '...' | 'your-exercise-ai';
```

Done! 🎉

---

For full details, see:
- [AI_EXERCISES_SETUP.md](AI_EXERCISES_SETUP.md)
- [AI_IMPLEMENTATION_SUMMARY.md](AI_IMPLEMENTATION_SUMMARY.md)
