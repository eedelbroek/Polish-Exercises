# Polish Exercises Server

Backend API server for the Polish Exercises platform built with Express.js and TypeScript.

## Quick Start

```bash
# Install dependencies
npm install

# Development (with hot reload)
npm run dev

# Build
npm run build

# Production
npm start
```

## Architecture

### Exercise System

The server uses an extensible architecture pattern for exercises:

- **BaseExercise**: Abstract base class that all exercises extend
- **ExerciseRegistry**: Centralized registry for managing exercise types
- **Exercise Types**: Individual exercise implementations (e.g., PolishCasesExercise)

### File Structure

```
src/
├── exercises/
│   ├── BaseExercise.ts         # Base class and registry
│   ├── PolishCasesExercise.ts  # Polish cases implementation
│   └── index.ts                # Exercise initialization
├── routes/
│   └── exercises.ts            # API routes
├── types/
│   └── exercises.ts            # Type definitions
└── index.ts                    # Server entry point
```

## API Reference

### GET /api/exercises/available

Returns all available exercises.

**Response:**
```json
{
  "success": true,
  "exercises": [
    {
      "id": "polish-cases",
      "name": "Polish Cases (Przypadki)",
      "description": "Practice the six Polish grammatical cases...",
      "category": "polish-cases"
    }
  ]
}
```

### GET /api/exercises/:type

Get questions for a specific exercise type.

**Response:**
```json
{
  "success": true,
  "metadata": { ... },
  "questions": [ ... ]
}
```

### POST /api/exercises/submit

Submit user answers and get results.

**Request:**
```json
{
  "exerciseType": "polish-cases",
  "answers": {
    "1": "Nominative (Mianownik)",
    "2": "Accusative (Biernik)"
  }
}
```

**Response:**
```json
{
  "success": true,
  "score": 85,
  "totalQuestions": 6,
  "correctAnswers": 5,
  "results": [ ... ]
}
```

## Environment Variables

Create a `.env` file in the server directory:

```
PORT=5000
NODE_ENV=development
```

## Development

### TypeScript Compilation

```bash
npm run build
```

### Linting

```bash
npm run lint
```

## Adding New Exercises

See the main README.md for detailed instructions on extending the exercise system.
