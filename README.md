# Finance Platform with MERN + AI

Starter scaffold for a finance platform built with:

- MongoDB
- Express
- React
- Node.js
- AI-powered insights endpoints

## Structure

- `server/` Express API, MongoDB models, finance and AI routes
- `client/` React + Vite dashboard starter

## Quick start

1. Install dependencies:
   - `npm install`
   - `npm install --workspace server`
   - `npm install --workspace client`
2. Copy `server/.env.example` to `server/.env`
3. Start the API:
   - `npm run dev:server`
4. Start the client in another terminal:
   - `npm run dev:client`

If you do not have MongoDB running locally, the server can fall back to an in-memory Mongo instance in development when `USE_IN_MEMORY_MONGO=true`.

## Free deployment

Recommended stack:

- Frontend: Vercel Hobby
- Backend API: Render free web service
- Database: MongoDB Atlas free tier

Frontend environment variable:

- `VITE_API_BASE_URL=https://your-backend-url.onrender.com/api`

Backend environment variables:

- `MONGODB_URI=your_atlas_connection_string`
- `CLIENT_URL=https://your-frontend-domain.vercel.app`
- `JWT_SECRET=your_long_random_secret`
- `OPENAI_API_KEY=your_openai_key`
- `OPENAI_MODEL=gpt-5`
- `USE_IN_MEMORY_MONGO=false`

## Deployment setup

### 1. Before pushing to GitHub

- Do not commit `server/.env`
- Keep secrets only in Render/Vercel environment variables
- If your MongoDB password was exposed, rotate it in Atlas before deployment

### 2. Push to GitHub

Run from `/Users/jeel/Desktop/projects`:

```bash
git init
git add .
git commit -m "Initial finance platform"
git branch -M main
git remote add origin https://github.com/YOUR_GITHUB_USERNAME/YOUR_REPO_NAME.git
git push -u origin main
```

### 3. Deploy backend on Render

- Go to [Render](https://render.com/)
- Create a new `Web Service`
- Connect your GitHub repo
- Render can read [render.yaml](/Users/jeel/Desktop/projects/render.yaml), or you can set these manually:
  - Root Directory: `server`
  - Build Command: `npm install`
  - Start Command: `npm start`
- Add environment variables:
  - `MONGODB_URI`
  - `CLIENT_URL`
  - `JWT_SECRET`
  - `OPENAI_API_KEY`
  - `OPENAI_MODEL=gpt-5`
  - `USE_IN_MEMORY_MONGO=false`

### 4. Deploy frontend on Vercel

- Go to [Vercel](https://vercel.com/)
- Import your GitHub repo
- Set the project root directory to `client`
- Vercel can use [vercel.json](/Users/jeel/Desktop/projects/vercel.json)
- Add environment variable:
  - `VITE_API_BASE_URL=https://your-render-service.onrender.com/api`

### 5. Connect frontend and backend

- After Vercel gives you your frontend URL, set Render `CLIENT_URL` to:
  - `https://your-project.vercel.app`
- Redeploy the backend once after changing `CLIENT_URL`

### 6. Verify production

- Open your frontend URL
- Register a new user
- Add a transaction, budget, and portfolio holding
- Confirm data appears in MongoDB Atlas Collections

## MVP included

- JWT auth endpoints
- Transaction CRUD API
- Budget creation and performance tracking
- Finance summary and chart endpoints
- OpenAI-backed AI insights endpoint with fallback behavior
- Dashboard UI, charts, and assistant prompt UI
