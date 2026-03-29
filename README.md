# 14Dev — Coding Platform

A full-stack LeetCode-style coding platform with AI chat, video editorials, and code execution.

## Tech Stack

| Layer | Tech |
|-------|------|
| Frontend | React 19, Vite, TailwindCSS, DaisyUI, Redux Toolkit |
| Backend | Node.js, Express 5, MongoDB, Redis |
| Code Execution | Judge0 (via RapidAPI) |
| AI | Google Gemini |
| Media | Cloudinary |

---

## Project Structure

```
14Dev/
├── backend/          # Express API server
│   ├── src/
│   │   ├── config/   # DB & Redis connection
│   │   ├── controllers/
│   │   ├── middleware/
│   │   ├── models/
│   │   ├── routes/
│   │   ├── utils/
│   │   └── index.js
│   ├── .env          # (never commit this)
│   └── .env.example
└── frontend/         # React + Vite app
    ├── src/
    ├── .env          # (never commit this)
    └── .env.example
```

---

## Local Development

### 1. Backend Setup

```bash
cd backend
npm install
cp .env.example .env   # Fill in your values
npm start              # or: npm run dev (with nodemon)
```

### 2. Frontend Setup

```bash
cd frontend
npm install
cp .env.example .env   # Set VITE_API_BASE_URL
npm run dev
```

---

## Deployment

### Option A — Render (Recommended, Free Tier)

#### Deploy Backend on Render

1. Push your code to GitHub (make sure `.env` is in `.gitignore`)
2. Go to [render.com](https://render.com) → New → **Web Service**
3. Connect your GitHub repo
4. Settings:
   - **Root Directory:** `backend`
   - **Build Command:** `npm install`
   - **Start Command:** `npm start`
   - **Environment:** Node
5. Add all environment variables from `.env.example` in the Render dashboard
6. Deploy — copy the generated URL (e.g. `https://14dev-backend.onrender.com`)

#### Deploy Frontend on Render (or Vercel/Netlify)

1. Go to Render → New → **Static Site**
2. Settings:
   - **Root Directory:** `frontend`
   - **Build Command:** `npm install && npm run build`
   - **Publish Directory:** `dist`
3. Add environment variable:
   - `VITE_API_BASE_URL` = `https://14dev-backend.onrender.com` (your backend URL)
4. **Important:** Add a rewrite rule for SPA routing:
   - Source: `/*` → Destination: `/index.html` → Action: Rewrite

---

### Option B — Railway

1. Go to [railway.app](https://railway.app)
2. New Project → Deploy from GitHub
3. Add two services: one for `backend/`, one for `frontend/`
4. Set env variables in Railway dashboard
5. Railway auto-detects Node.js

---

### Option C — VPS (DigitalOcean / AWS EC2)

```bash
# On your server
git clone <your-repo>

# Backend
cd 14Dev/backend
npm install
# Set up .env with production values
# Use PM2 to keep it running:
npm install -g pm2
pm2 start src/index.js --name 14dev-backend
pm2 save && pm2 startup

# Frontend - build and serve via Nginx
cd ../frontend
npm install
npm run build
# Copy dist/ to your Nginx web root
# Configure Nginx (see below)
```

**Nginx config for frontend:**
```nginx
server {
    listen 80;
    server_name your-domain.com;
    root /var/www/14dev/dist;
    index index.html;

    location / {
        try_files $uri $uri/ /index.html;  # Required for React Router
    }
}
```

---

## Environment Variables Reference

### Backend `.env`

| Variable | Description |
|----------|-------------|
| `PORT` | Server port (default: 3000) |
| `DB_CONNECT_STRING` | MongoDB Atlas connection string |
| `JWT_KEY` | Secret for JWT signing (use a long random string) |
| `REDIS_PASS` | Redis Cloud password |
| `JUDGE0_KEY` | RapidAPI key for Judge0 code execution |
| `GEMINI_KEY` | Google Gemini API key |
| `CLOUDINARY_CLOUD_NAME` | Cloudinary cloud name |
| `CLOUDINARY_API_KEY` | Cloudinary API key |
| `CLOUDINARY_API_SECRET` | Cloudinary API secret |
| `ALLOWED_ORIGINS` | Comma-separated list of allowed frontend URLs |

### Frontend `.env`

| Variable | Description |
|----------|-------------|
| `VITE_API_BASE_URL` | Full URL of your deployed backend |

---

## Important Pre-Deployment Checklist

- [ ] Never commit `.env` files to Git
- [ ] Set `ALLOWED_ORIGINS` in backend to your frontend's deployed URL
- [ ] Set `VITE_API_BASE_URL` in frontend to your backend's deployed URL
- [ ] Make sure MongoDB Atlas allows connections from your server IP (or use 0.0.0.0/0 for all)
- [ ] Make sure Redis Cloud allows connections from your server IP
- [ ] Health check endpoint available at `GET /health`
