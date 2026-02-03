# Getting Started Guide

Welcome to Polish Exercises! This guide will help you get started with developing and running the application.

## Prerequisites

- **Node.js**: Version 16 or higher
- **npm**: Comes with Node.js
- **Git** (optional, for version control)

## Installation

### 1. Navigate to Project Directory

```bash
cd "d:\Work\GitHub\Polish Exercises"
```

### 2. Install Dependencies

```bash
npm install
```

This installs dependencies for both the server and client thanks to npm workspaces.

## Development

### Running the Development Environment

Start both the backend API server and React development server:

```bash
npm run dev
```

This will start:
- **Backend API**: http://localhost:5000
- **Frontend App**: http://localhost:5173

The frontend is automatically configured to proxy API calls to the backend.

### Frontend Only

To run just the React development server:

```bash
cd client
npm run dev
```

### Backend Only

To run just the Express API server:

```bash
cd server
npm run dev
```

## Building for Production

### Build Both Server and Client

```bash
npm run build
```

### Compile TypeScript Only

```bash
cd server
npm run build
```

Then start the production server:

```bash
npm start
```

## Project Structure Overview

```
Polish Exercises/
├── server/                  # Express.js TypeScript backend
│   ├── src/
│   │   ├── exercises/       # Exercise implementations
│   │   ├── routes/          # API endpoints
│   │   ├── types/           # TypeScript types
│   │   └── index.ts         # Server entry point
│   ├── dist/                # Compiled JavaScript (after build)
│   ├── package.json
│   └── tsconfig.json
├── client/                  # React TypeScript frontend
│   ├── src/
│   │   ├── components/      # React components
│   │   ├── services/        # API client
│   │   ├── styles/          # CSS stylesheets
│   │   ├── types/           # TypeScript types
│   │   ├── App.tsx
│   │   └── main.tsx
│   ├── dist/                # Production build (after build)
│   ├── index.html
│   ├── package.json
│   ├── tsconfig.json
│   └── vite.config.ts
├── package.json             # Root workspace configuration
├── README.md
├── .gitignore
└── GETTING_STARTED.md       # This file
```

## Adding a New Exercise

The system is designed to be extensible. Here's how to add a new exercise:

### 1. Create Exercise Class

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
        question: 'What is the infinitive form?',
        options: ['Option A', 'Option B', 'Option C'],
        correctAnswer: 'Option A',
        explanation: 'Explanation here...'
      }
      // Add more questions
    ];
  }
}
```

### 2. Register Exercise

In `server/src/exercises/index.ts`:

```typescript
import { VerbsExercise } from './VerbsExercise.js';

export function initializeExercises(): void {
  exerciseRegistry.register('polish-cases', new PolishCasesExercise());
  exerciseRegistry.register('verbs', new VerbsExercise()); // Add this
}
```

### 3. Update Type Definitions

In `server/src/types/exercises.ts` and `client/src/types/index.ts`:

```typescript
export type ExerciseType = 'polish-cases' | 'verbs' | 'adjectives' | 'vocabulary';
```

That's it! The new exercise will appear in the UI automatically.

## Available Commands

### Root Directory

| Command | Description |
|---------|-------------|
| `npm run dev` | Start both server and client in development mode |
| `npm run build` | Build both server and client for production |
| `npm start` | Start production server |

### Server Directory (`cd server`)

| Command | Description |
|---------|-------------|
| `npm run dev` | Start server with hot reload |
| `npm run build` | Compile TypeScript to JavaScript |
| `npm start` | Run compiled server |
| `npm run lint` | Check code for linting issues |

### Client Directory (`cd client`)

| Command | Description |
|---------|-------------|
| `npm run dev` | Start React dev server with hot reload |
| `npm run build` | Build for production |
| `npm run preview` | Preview production build locally |
| `npm run lint` | Check code for linting issues |

## Troubleshooting

### Port Already in Use

If port 5000 or 5173 is already in use:

**For Server (port 5000):**
```bash
cd server
PORT=3000 npm run dev
```

**For Client (port 5173):**
```bash
cd client
npm run dev -- --port 3001
```

Then update the proxy in `client/vite.config.ts` if needed.

### Dependencies Not Installing

Clear npm cache and reinstall:

```bash
npm cache clean --force
rm -r node_modules package-lock.json
npm install
```

### TypeScript Compilation Errors

Make sure you have the correct Node version:

```bash
node --version  # Should be 16 or higher
```

### API Not Working

1. Ensure the backend is running: http://localhost:5000/api/health
2. Check browser console for CORS errors
3. Verify the proxy is configured in `client/vite.config.ts`

## Next Steps

1. **Explore the Code**: Review the component structure in `client/src/components/`
2. **Add More Questions**: Edit questions in `server/src/exercises/PolishCasesExercise.ts`
3. **Create New Exercises**: Follow the "Adding a New Exercise" section above
4. **Customize Styling**: Modify colors and styles in CSS files in `client/src/styles/`
5. **Deploy**: Build the project and deploy to your hosting platform

## Useful Resources

- [React Documentation](https://react.dev)
- [TypeScript Documentation](https://www.typescriptlang.org)
- [Express.js Documentation](https://expressjs.com)
- [Vite Documentation](https://vitejs.dev)

## Questions or Issues?

Refer to the main README.md for more detailed information about the project architecture and API.

Happy coding! 🇵🇱
