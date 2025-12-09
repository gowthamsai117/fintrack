# Financial Tracker - Deployment Guide (Node.js + Firebase)

## Architecture

- **Frontend**: Next.js on Netlify
- **Backend**: Node.js + Express (separate service)
- **Database**: Firebase Firestore (cloud-hosted)

## Prerequisites

- GitHub account
- Netlify account (free tier works)
- Firebase account (free tier works)
- Backend hosted on: Railway, Render, or Heroku

---

## Step 1: Firebase Setup

### 1. Create Firebase Project
1. Go to [firebase.google.com](https://firebase.google.com/)
2. Click "Go to console"
3. Create new project (name it `fintrack`)
4. Enable Firestore Database

### 2. Get Firebase Credentials
1. Project Settings (gear icon) → Service Accounts tab
2. Click "Generate New Private Key"
3. Save the JSON file - you'll need:
   - `projectId`
   - `privateKey`
   - `clientEmail`

Keep these secure! You'll use them for backend deployment.

---

## Step 2: Deploy Backend

### Option A: Railway (Recommended - Easiest)

1. Go to [railway.app](https://railway.app/) and sign in with GitHub
2. Click "Create new project" → "Deploy from GitHub repo"
3. Select your repository
4. In Railway dashboard, create environment variables:
   ```
   FIREBASE_PROJECT_ID = your-project-id
   FIREBASE_PRIVATE_KEY = (paste entire key with \n for newlines)
   FIREBASE_CLIENT_EMAIL = firebase-adminsdk-xxx@...iam.gserviceaccount.com
   NODE_ENV = production
   ```
5. Railway detects Node.js and deploys automatically
6. Go to "Deployments" and copy your public URL (e.g., `https://fintrack-backend-production.up.railway.app`)
7. Add `PORT` variable if needed (Railway usually sets this)

### Option B: Render

1. Go to [render.com](https://render.com/) and sign in with GitHub
2. Click "New +" → "Web Service"
3. Select your GitHub repository
4. Settings:
   - **Name**: fintrack-backend
   - **Root Directory**: backend
   - **Build Command**: `npm install`
   - **Start Command**: `node server.js`
   - **Environment**: Node
5. Add environment variables (same as Railway)
6. Click "Create Web Service"
7. Wait for deployment and copy your URL

### Option C: Heroku

```bash
# Install Heroku CLI
npm install -g heroku

# Login
heroku login

# Create app
heroku create fintrack-backend

# Set environment variables
heroku config:set -a fintrack-backend FIREBASE_PROJECT_ID=your-project-id
heroku config:set -a fintrack-backend FIREBASE_CLIENT_EMAIL=your-email
heroku config:set -a fintrack-backend FIREBASE_PRIVATE_KEY="-----BEGIN PRIVATE KEY-----\n...\n-----END PRIVATE KEY-----\n"
heroku config:set -a fintrack-backend NODE_ENV=production

# Deploy
cd backend
git push heroku main

# Get URL
heroku apps:info -a fintrack-backend
```

---

## Step 3: Update Frontend for Backend

### 1. Add Backend URL to Frontend

Create `frontend/.env.local`:
```
NEXT_PUBLIC_API_BASE=https://your-backend-url.railway.app
```

Example for Railway: `https://fintrack-backend-production.up.railway.app`

### 2. Test Locally

```bash
# Terminal 1: Backend
cd backend
npm install
npm run dev

# Terminal 2: Frontend
cd frontend
npm run dev
```

Visit `http://localhost:3000` and test:
- Add a transaction
- Refresh page - data should persist (via API + Firebase)

---

## Step 4: Deploy Frontend to Netlify

### Option A: Netlify Dashboard (Easiest)

1. Go to [netlify.com](https://netlify.com/)
2. Click "Add new site" → "Import an existing project"
3. Choose GitHub and authorize
4. Select your repository
5. Build settings:
   - **Base directory**: `frontend`
   - **Build command**: `npm run build`
   - **Publish directory**: `out`
6. Under "Advanced", add environment variables:
   - `NEXT_PUBLIC_API_BASE` = your backend URL (from Step 3)
   - `NODE_VERSION` = `18`
7. Click "Deploy site"
8. Wait for build to complete
9. Visit your Netlify URL (e.g., `https://your-site.netlify.app`)

### Option B: Netlify CLI

```bash
cd frontend
npm install
npm run build

npm install -g netlify-cli
netlify deploy --prod
```

---

## Step 5: Configure CORS (Important!)

The backend CORS is already configured for:
- `http://localhost:3000` (local development)
- Netlify apps: `*.netlify.app`
- Vercel apps: `*.vercel.app`

No additional changes needed! 🎉

---

## Testing Your Deployment

Once both frontend and backend are deployed:

1. Visit your Netlify URL
2. Add a transaction
3. Refresh the page - data should still be there
4. Open DevTools → Network tab
5. You should see requests going to your backend URL

### Test API Directly

```bash
# Health check
curl https://your-backend-url/api/health

# Get all transactions
curl https://your-backend-url/api/transactions

# Create transaction
curl -X POST https://your-backend-url/api/transactions \
  -H "Content-Type: application/json" \
  -d '{
    "date": "2025-12-09",
    "type": "expense",
    "category": "Food",
    "amount": 25.50,
    "notes": "Lunch"
  }'
```

---

## Troubleshooting

### "Firebase credentials not found" error

**Problem**: Backend can't connect to Firebase

**Solution**:
1. Check environment variables on your hosting platform
2. Verify `FIREBASE_PRIVATE_KEY` - use the full key with `\n` for newlines
3. Example format:
   ```
   -----BEGIN PRIVATE KEY-----
   MIIEvQIBADANBgkqhkiG...
   ...rest of key...
   -----END PRIVATE KEY-----
   ```
   Should be set as: `-----BEGIN PRIVATE KEY-----\n....\n-----END PRIVATE KEY-----\n`

### "CORS error" or "Cannot fetch from backend"

**Problem**: Frontend can't reach backend

**Solution**:
1. Verify `NEXT_PUBLIC_API_BASE` is set correctly in Netlify
2. Rebuild Netlify: Deploys → Trigger deploy
3. Check backend is running: visit `https://your-backend-url/api/health`
4. Check browser console for actual error message

### "Transactions not saving"

**Problem**: Data doesn't persist after refresh

**Solution**:
1. Check `NEXT_PUBLIC_API_BASE` is correct
2. Verify backend is reachable (test API endpoint)
3. Check Firebase database has `transactions` collection
4. Check browser console for errors

### "Build fails on Netlify"

**Problem**: Netlify deployment fails

**Solution**:
1. Check build logs in Netlify dashboard
2. Ensure Node version is 18
3. Try building locally: `cd frontend && npm run build`
4. Verify `next.config.js` exports output: `'export'`

---

## Environment Variables Checklist

### Netlify (Frontend)
- [ ] `NEXT_PUBLIC_API_BASE` = backend URL
- [ ] `NODE_VERSION` = `18`

### Railway/Render/Heroku (Backend)
- [ ] `FIREBASE_PROJECT_ID` = your project ID
- [ ] `FIREBASE_PRIVATE_KEY` = private key (full, with newlines)
- [ ] `FIREBASE_CLIENT_EMAIL` = service account email
- [ ] `NODE_ENV` = `production`
- [ ] `PORT` = `8000` (Railway usually auto-sets)

### Firebase Project
- [ ] Firestore database created
- [ ] Service account created
- [ ] Private key downloaded

---

## Production Checklist

Before going live:

- [ ] Backend deployed and tested
- [ ] Firebase credentials secure (never commit to Git)
- [ ] Frontend `NEXT_PUBLIC_API_BASE` correct
- [ ] Frontend deployed to Netlify
- [ ] Test transactions save across refresh
- [ ] Test on mobile browser
- [ ] Add custom domain (optional)
- [ ] Setup monitoring (optional)

---

## Summary: Quick Deploy

```bash
# 1. Firebase
# - Create project
# - Get credentials
# - Save for backend

# 2. Backend (Railway/Render/Heroku)
# - Connect GitHub repo
# - Add Firebase env vars
# - Deploy (auto-deploys on push)
# - Copy backend URL

# 3. Frontend
# - Update frontend/.env.local with backend URL
# - Push to GitHub
# - Netlify auto-deploys from main branch
# - Visit your Netlify URL

# Done! 🚀
```

---

## File Reference

- Backend setup: `backend/README.md`
- Backend deploy script: `backend/deploy.js`
- Netlify config: `netlify.toml`
- Frontend API: `frontend/lib/api.ts`

---

## Support Resources

- **Firebase Docs**: https://firebase.google.com/docs/firestore
- **Railway Docs**: https://docs.railway.app/
- **Netlify Docs**: https://docs.netlify.com/
- **Express.js**: https://expressjs.com/

