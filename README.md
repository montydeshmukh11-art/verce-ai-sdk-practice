# next-ai — Vercel AI SDK Practice Project

A Next.js practice project built purely to explore and experiment with core features of the **Vercel AI SDK** (`ai`, `@ai-sdk/react`, and `@ai-sdk/groq`).

> [!NOTE]
> - **Manual URL Navigation:** The home page (`/`) has **not** been edited and still shows the default Next.js starter template. There are no navigation links on the home page—to view a topic, edit the URL in your browser directly (for example, `http://localhost:3000/ui/chat`).
> - **Styling:** Because this is strictly a practice project focused on AI SDK functionality, please ignore the minimal/unpolished styling across the pages.

---

## Tech Stack

- **Framework:** Next.js (`16.5.3`) with App Router & TypeScript
- **AI SDK:** `ai`, `@ai-sdk/react`, `@ai-sdk/groq` (using `qwen/qwen3.8-27b`)
- **Validation:** `zod`
- **Styling:** Tailwind CSS

---

## Available Routes & Topics

Visit any of the following routes directly in your browser after starting the dev server:

| UI Route | API Endpoint | Topic / AI SDK Features Covered |
| --- | --- | --- |
| `/ui/ai-chat` | `/api/ai-chat` | Basic non-streaming text generation using `generateText` and `fetch`. |
| `/ui/stream` | `/api/streamText` | Streaming text completions using `streamText`, `toUIMessageStream`, `createUIMessageStreamResponse`, and `useCompletion` (also logs token usage). |
| `/ui/chat` | `/api/chat` | Multi-turn streaming chat using `useChat` with `DefaultChatTransport`, `convertToModelMessages`, and `streamText`. |
| `/ui/structured` | `/api/structured-data` | Streaming structured JSON output (a recipe generator) using `streamText` with `Output.object`, a `zod` schema (`recipeSchema`), and `useObject`. |
| `/ui/tools` | `/api/tools` | Tool calling in chat using `tool`, `InferUITools`, `stepCountIs`, and `useChat` (includes a practice `getWeather` tool with mock data for `goutham` and `metropolis`). |

---

## Getting Started

1. **Install dependencies:**

   ```bash
   npm install
   ```

2. **Configure environment variables:**

   Create a `.env.local` file in the project root with your Groq API key:

   ```env
   GROQ_API_KEY=your_groq_api_key_here
   ```

3. **Run the development server:**

   ```bash
   npm run dev
   ```

4. **Navigate to a topic:**

   Open your browser and go directly to one of the routes above, such as:
   - `http://localhost:3000/ui/ai-chat`
   - `http://localhost:3000/ui/stream`
   - `http://localhost:3000/ui/chat`
   - `http://localhost:3000/ui/structured`
   - `http://localhost:3000/ui/tools`

