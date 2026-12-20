# RJ Axis Group — React website v2.0

A responsive corporate site with RJ Axis Digital, RJ Axis IoT, contact enquiries, and **AKSHA**, an AI assistant backed by the OpenAI Responses API.

## 1. Run locally on your Mac (VS Code)

Install Node.js 22 or newer (https://nodejs.org/). Extract the ZIP, then open the **RJ-Axis-React** folder in VS Code. Open the integrated terminal and run:

```bash
npm install
cp .env.example .env
npm run dev
```

Open **http://localhost:5173**. The dev command starts both Vite (frontend) and Express (API). The default API port is 3001. Don't use VS Code Live Server for this project; it cannot run the React build or the OpenAI server. If changing the API port, update the target in vite.config.js as well.

The site runs without an API key, but AKSHA intentionally explains that AI is not configured rather than pretending to generate answers.

## 2. Activate AKSHA with OpenAI

1. Sign in to https://platform.openai.com/ and set up API billing/credits if required.
2. Create a restricted project API key at https://platform.openai.com/api-keys.
3. Open the local **.env** file (not .env.example) and fill:

```dotenv
OPENAI_API_KEY=replace_with_your_real_api_key
OPENAI_MODEL=gpt-6.1-terra
PORT=3001
```

4. Save, stop the server with Ctrl+C, run `npm run dev` again and ask AKSHA a question.

Do not share the key, commit .env, put a key in React code, or use VITE_OPENAI_API_KEY. The browser calls /api/chat, and only the Node.js server contacts OpenAI. Project-specific model access varies: choose an available Responses API model by changing OPENAI_MODEL. API usage is billed separately from ChatGPT subscriptions.

## 3. Production hosting

### Vercel

This project contains a Vercel serverless function at api/chat.js (same shared chat implementation as the local server) and vercel.json.

1. Push the extracted folder to your Git repository (keep .env out of Git).
2. Import that repository in Vercel and choose Vite. Build command: npm run build; output: dist.
3. In Vercel Settings → Environment Variables, add OPENAI_API_KEY and OPENAI_MODEL (production and preview as needed), then deploy/redeploy.
4. Test AKSHA on the resulting HTTPS site. Connect your domain if desired.
5. Update the canonical/OG domain in index.html if you use a different final domain.

### Node.js hosting

```bash
npm install
npm run build
npm start
```

Visit http://localhost:3001 (or PORT configured in the hosting environment). The Express server serves the production build and the API together. For public deployment use HTTPS through your hosting provider or reverse proxy. Behind a proxy, configure Express trust proxy only for trusted proxies if deploying per-IP rate limiting.

Static-only hosts can serve the website but will not run AKSHA without a separate backend and routing for /api/chat.

## 4. AKSHA behavior and safeguards

- Uses the official OpenAI JavaScript SDK and the Responses API with a server-defined company-specific prompt.
- Shared knowledge from src/content.js keeps the website and chatbot consistent. Answers in English, Hindi or Hinglish as appropriate.
- Maintains up to 12 conversation messages in requests; no application-side persistent chat storage. The service provider processes messages. The AI can make errors.
- Displays response, loading, errors, retry, new conversation, and a direct human contact link.
- Does not pretend to make appointments, send enquiries or promise prices or performance guarantees.
- Rejects invalid inputs/roles, limits request and output sizes, blocks cross-origin requests, has a timeout, avoids revealing provider errors, and rate limits requests. The Vercel per-instance rate limiter is best-effort only.
- Before a public release: configure a project budget/alerts and durable edge/WAF abuse controls with your host; review your privacy disclosures, test the live API using your own key, and confirm all company details are accurate.

## 5. Contact form

The form validates a name and phone/email, then opens an email draft in the visitor’s configured email client. It **does not** claim to send or store a lead. The visitor must send the draft. The site includes direct phone and email links. For automatic lead delivery, connect an email/CRM backend with appropriate spam protection and privacy controls.

## 6. Project structure

- src/App.jsx — page sections, responsive navigation, enquiry form
- src/Aksha.jsx — AI chat experience
- src/content.js — company details, services and products
- src/styles.css — branding and responsive design
- server/chat.js — company knowledge prompt, request validation and OpenAI integration
- server/index.js — local development and Node production server
- api/chat.js — Vercel serverless endpoint
- public/ — original RJ logo mark and illustrative factory image
- tests/chat.test.js — automated API validation and mocked SDK tests

## 7. Verification

```bash
npm test
npm run build
```

The source package includes a dependency lockfile. The project was built and tested; desktop and mobile browser checks covered navigation, contact preselection, chatbot open/reset/close and the missing-key response. The actual live OpenAI response still requires your own API credentials. No real API key is included.

## Asset credits

Factory image by LISK OBE on Unsplash (Unsplash License), used as illustrative imagery and not a photograph of RJ Axis Group’s facility:
https://unsplash.com/photos/industrial-factory-interior-with-large-machinery-and-overhead-lighting-cdBOHC22CU4

Manrope and DM Sans fonts are locally bundled through Fontsource (SIL Open Font License), and their license files are available in the installed packages. Icons: Lucide (ISC). The original RJ logo mark is adapted from the supplied source.

OpenAI API documentation: https://developers.openai.com/api/docs/quickstart
