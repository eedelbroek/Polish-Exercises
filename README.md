# Polish Exercises

An interactive platform for practicing Polish grammar cases with a modern, extensible architecture for adding more exercises.

## Features

- 🇵🇱 **Polish Cases Practice**: Master the six Polish grammatical cases (Nominative, Genitive, Dative, Accusative, Instrumental, Locative)
- 🏗️ **Extensible Architecture**: Easy-to-extend system for adding new exercise types
- 📊 **Interactive Quiz System**: Real-time feedback with explanations
- 🎨 **Modern UI**: Clean, responsive interface built with React
- 📱 **Responsive Design**: Works seamlessly on desktop and mobile devices

## Project Structure

```
Polish Exercises/
├── server/              # Node.js TypeScript backend
│   ├── src/
│   │   ├── exercises/   # Exercise implementations
│   │   ├── routes/      # API routes
│   │   ├── types/       # TypeScript type definitions
│   │   └── index.ts     # Server entry point
│   ├── package.json
│   └── tsconfig.json
├── client/              # React TypeScript frontend
│   ├── src/
│   │   ├── components/  # React components
│   │   ├── services/    # API services
│   │   ├── styles/      # CSS files
│   │   ├── types/       # TypeScript types
│   │   ├── App.tsx
│   │   └── main.tsx
│   ├── index.html
│   ├── package.json
│   └── tsconfig.json
├── package.json         # Root workspace configuration
└── README.md
```

## Installation

### Prerequisites

- Node.js 16+ and npm

### Setup

1. Install dependencies for both server and client:

```bash
npm install
```

This will install dependencies in both `server/` and `client/` directories thanks to the npm workspaces configuration.

## Development

### Running the Development Server

Start both the backend server and React development server:

```bash
npm run dev
```

This runs concurrently:
- **Backend**: `http://localhost:5000` (Express server with API routes)
- **Frontend**: `http://localhost:5173` (Vite dev server)

The frontend is configured to proxy API calls to the backend automatically.

### Building for Production

```bash
npm run build
```

This builds both the server and client applications.

## API Endpoints

### Get Available Exercises

```
GET /api/exercises/available
```

Returns a list of all available exercise metadata.

### Get Specific Exercise

```
GET /api/exercises/:type
```

Returns the questions and metadata for a specific exercise type.

**Parameters:**
- `type` (string): Exercise type ID (e.g., "polish-cases")

### Submit Exercise Answers

```
POST /api/exercises/submit
```

Submits user answers and returns the score and detailed results.

**Request Body:**
```json
{
  "exerciseType": "polish-cases",
  "answers": {
    "1": "Answer text",
    "2": "Answer text"
  }
}
```

## Adding New Exercises

The platform is designed to be easily extensible. Here's how to add a new exercise type:

### 1. Create an Exercise Class

Create a new file in `server/src/exercises/` (e.g., `VerbsExercise.ts`):

```typescript
import { BaseExercise } from './BaseExercise.js';
import { ExerciseMetadata, Exercise } from '../types/exercises.js';

export class VerbsExercise extends BaseExercise {
  getMetadata(): ExerciseMetadata {
    return {
      id: 'verbs',
      name: 'Polish Verbs',
      description: 'Practice Polish verb conjugation',
      category: 'verbs'
    };
  }

  getQuestions(): Exercise[] {
    return [
      {
        id: '1',
        question: 'What is the infinitive form of the verb?',
        options: ['Option A', 'Option B', 'Option C'],
        correctAnswer: 'Option A',
        explanation: 'The explanation here...'
      }
      // Add more questions...
    ];
  }
}
```

### 2. Register the Exercise

In `server/src/exercises/index.ts`, import and register your exercise:

```typescript
import { VerbsExercise } from './VerbsExercise.js';

export function initializeExercises(): void {
  exerciseRegistry.register('polish-cases', new PolishCasesExercise());
  exerciseRegistry.register('verbs', new VerbsExercise()); // Add this line
}
```

### 3. Update Type Definitions

Update `ExerciseType` in `server/src/types/exercises.ts` and `client/src/types/index.ts`:

```typescript
export type ExerciseType = 'polish-cases' | 'verbs' | 'adjectives' | 'vocabulary';
```

That's it! The new exercise will automatically appear in the UI.

## Technology Stack

### Backend
- **Runtime**: Node.js
- **Framework**: Express.js
- **Language**: TypeScript
- **Development**: tsx (TypeScript execution)

### Frontend
- **Library**: React 18
- **Build Tool**: Vite
- **Language**: TypeScript
- **HTTP Client**: Axios
- **Styling**: CSS3

## Scripts

### Root Level
- `npm run dev` - Start both server and client in development mode
- `npm run build` - Build both server and client
- `npm start` - Start the production server

### Server Only
```bash
cd server
npm run dev       # Development with hot reload
npm run build     # Compile TypeScript
npm start         # Run compiled server
npm run lint      # Lint code
```

### Client Only
```bash
cd client
npm run dev       # Development server with hot reload
npm run build     # Build for production
npm run preview   # Preview production build
npm run lint      # Lint code
```

## Contributing

To add new features or exercises:

1. Create a new exercise class following the pattern in the "Adding New Exercises" section
2. Update type definitions if needed
3. Test the exercise through the UI
4. Update this README if adding new documentation

## Future Exercise Ideas

- Polish Verbs (Conjugation)
- Polish Adjectives (Agreement)
- Polish Vocabulary (Themed)
- Sentence Composition
- Listening Comprehension
- Pronunciation Practice

## License

MIT

## Support

For issues, questions, or suggestions, please create an issue in the project repository.

---

Happy learning! Powodzenia! 🇵🇱
