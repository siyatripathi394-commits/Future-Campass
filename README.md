<div align="center">
<img width="1200" height="475" alt="GHBanner" src="https://github.com/user-attachments/assets/0aa67016-6eaf-458a-adb2-6e31a0763ed6" />
</div>

# Run and deploy your AI Studio app

This contains everything you need to run your app locally.

View your app in AI Studio: https://ai.studio/apps/drive/1rMxGJu85BrCMx4zyhZBgQHNFyA_fD4nl

## Run Locally

**Prerequisites:**  Node.js


1. Install dependencies:
   `npm install`
2. Copy `.env.example` to `.env` and set your `GEMINI_API_KEY`.
3. Run the app (starts both vite and the local GenAI proxy server):
   `npm run dev`

Development notes:
- The app no longer calls the GenAI SDK from the browser. Instead it POSTs to `/api/genai/generate`, which the local server proxies to the Google GenAI SDK using the `GEMINI_API_KEY` from the environment. This avoids CORS issues and exposing your API key.
