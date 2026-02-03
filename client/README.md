# Polish Exercises Client

React + TypeScript frontend for the Polish Exercises learning platform.

## Quick Start

```bash
# Install dependencies
npm install

# Development (with hot reload)
npm run dev

# Build
npm run build

# Preview production build
npm run preview
```

## Architecture

### Components

- **ExerciseList**: Displays available exercises and allows selection
- **ExerciseQuiz**: Interactive quiz interface with question navigation
- **App**: Main application component managing state and navigation

### Services

- **exerciseService**: API client for communicating with the backend

### State Management

Uses React hooks (useState) for component-level state management. The app maintains:

- Current view (list or quiz)
- Selected exercise type
- Quiz progress and answers
- Results

## File Structure

```
src/
├── components/
│   ├── ExerciseList.tsx     # Exercise selection
│   └── ExerciseQuiz.tsx     # Quiz interface
├── services/
│   └── exerciseService.ts   # API client
├── styles/
│   ├── App.css             # Main app styles
│   ├── ExerciseList.css    # Exercise list styles
│   └── ExerciseQuiz.css    # Quiz styles
├── types/
│   └── index.ts            # TypeScript types
├── App.tsx                 # Main app component
├── main.tsx               # Entry point
└── index.css              # Global styles
```

## Key Features

### ExerciseList Component
- Fetches and displays available exercises
- Loading and error states
- Click to start an exercise

### ExerciseQuiz Component
- Question navigation with prev/next buttons
- Quick question indicator buttons
- Progress tracking
- Answer review after submission
- Detailed results with explanations

### Responsive Design
- Mobile-first approach
- Grid layout for exercises
- Touch-friendly buttons and controls
- Responsive typography

## API Integration

The client communicates with the backend through the exerciseService:

- `getAvailableExercises()` - Fetch all exercises
- `getExercise(type)` - Get specific exercise with questions
- `submitAnswers(data)` - Submit answers and get results

## Development Server

The Vite dev server is configured to proxy API calls:

```
/api/* -> http://localhost:5000/api/*
```

This allows frontend and backend to develop independently.

## Building for Production

```bash
npm run build
```

This creates optimized production builds in the `dist/` directory using Vite's tree-shaking and code splitting.

## Styling

The app uses CSS3 with CSS variables for theming:

- Primary color: #2563eb (blue)
- Secondary color: #10b981 (green)
- Error color: #ef4444 (red)

All colors are defined in `index.css` and can be easily customized.

## Browser Support

Modern browsers with ES2020+ support (Chrome, Firefox, Safari, Edge).
