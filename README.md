# English Reading Practice 📚

AI-powered English learning app built with Next.js, Supabase, and Google Gemini.

## Features

### 📖 Reading
- Generate passages on any topic with adjustable difficulty levels (beginner, intermediate, advanced)
- Random topic generation across humanities, science, culture, and more
- Customizable passage length

### 🎧 Listening
- Google Text-to-Speech integration
- Multiple accent support (US, UK, Australia, India)
- Adjustable playback speed

### 📚 Vocabulary
- Click-to-save words from passages
- Automatic definitions, part of speech, and example sentences via LLM
- Flashcard and game-based review system
- Auto-deletion after 3 masteries

### ✅ Quizzes
- Auto-generated 3-question multiple choice quizzes per passage
- Instant grading and feedback

### ✍️ Writing
- Write short reflections after reading
- AI-powered feedback on grammar, structure, and vocabulary
- Encouraging improvement suggestions

### 📱 PWA Support
- Install as home screen app on iPhone
- Offline-capable vocabulary review mini-app

## Tech Stack

- **Frontend**: Next.js 15 with TypeScript
- **Styling**: Tailwind CSS
- **Database**: Supabase (PostgreSQL)
- **AI**: Google Gemini API
- **TTS**: Google Cloud Text-to-Speech

## Getting Started

### Prerequisites

- Node.js 18+ and npm
- Supabase account
- Google Cloud account (for Gemini API and TTS)

### Installation

1. Clone the repository
```bash
git clone <repository-url>
cd csk190
```

2. Install dependencies
```bash
npm install
```

3. Set up environment variables
```bash
cp .env.example .env
```

Edit `.env` and add your API keys:
- `NEXT_PUBLIC_SUPABASE_URL`: Your Supabase project URL
- `NEXT_PUBLIC_SUPABASE_ANON_KEY`: Your Supabase anonymous key
- `GEMINI_API_KEY`: Your Google Gemini API key
- `GOOGLE_CLOUD_API_KEY`: Your Google Cloud API key (for TTS)

4. Set up Supabase database

Run the SQL schema in your Supabase SQL Editor:
```bash
cat supabase/schema.sql
```

Copy and paste the contents into Supabase SQL Editor and run.

5. Run the development server
```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Database Schema

- **passages**: Reading passages with title, content, topic, difficulty
- **words**: Vocabulary words with definitions, examples, mastery tracking
- **quizzes**: Auto-generated quizzes for each passage
- **writings**: User writing submissions with AI feedback

## Learning Routine

1. Generate passage on topic of interest
2. Listen to the passage
3. Read and interpret
4. Take comprehension quiz
5. Quick re-reading
6. Discussion about content
7. Write short reflection
8. Receive AI feedback
9. Save passage for later review

**Time**: ~1.5 hours for 2 passages

## License

MIT
