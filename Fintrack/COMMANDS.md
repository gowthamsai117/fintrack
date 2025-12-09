# 🔧 COMMAND REFERENCE - Node.js Backend

## Local Development Commands

### Backend Setup
```bash
cd backend
npm install                    # Install dependencies
npm run dev                    # Start dev server (port 8000)
npm start                      # Start production server
```

### Frontend Setup
```bash
cd frontend
npm install                    # Install dependencies
npm run dev                    # Start dev server (port 3000)
npm run build                  # Build for production
```

### Test API Endpoints
```bash
# Health check
curl http://localhost:8000/api/health

# List all transactions
curl http://localhost:8000/api/transactions

# Create transaction
curl -X POST http://localhost:8000/api/transactions \
  -H "Content-Type: application/json" \
  -d '{
    "date": "2025-12-09",
    "type": "expense",
    "category": "Food",
    "amount": 25.50,
    "notes": "Lunch"
  }'

# Get single transaction (replace {id} with actual ID)
curl http://localhost:8000/api/transactions/{id}

# Update transaction
curl -X PUT http://localhost:8000/api/transactions/{id} \
  -H "Content-Type: application/json" \
  -d '{
    "amount": 30.00,
    "notes": "Updated"
  }'

# Delete transaction
curl -X DELETE http://localhost:8000/api/transactions/{id}

# Get summary
curl http://localhost:8000/api/reports/summary
```

---

## Git Commands

### Commit & Push
```bash
# Stage all changes
git add .

# Commit with message
git commit -m "Migrate backend to Node.js + Firebase"

# Push to GitHub
git push origin main

# This auto-deploys if set up on Railway/Netlify
```

### Check Status
```bash
# See what changed
git status

# See recent commits
git log --oneline -10

# See changes in a file
git diff backend/server.js
```

---

## Deployment Commands

### Railway CLI
```bash
# Install Railway CLI (optional)
npm install -g @railway/cli

# Login
railway login

# Deploy from current directory
railway up
```

### Netlify CLI
```bash
# Install Netlify CLI
npm install -g netlify-cli

# Login
netlify login

# Deploy frontend
cd frontend
netlify deploy --prod
```

### Heroku CLI
```bash
# Install Heroku CLI
npm install -g heroku

# Login
heroku login

# Create app
heroku create fintrack-backend

# Set environment variables
heroku config:set FIREBASE_PROJECT_ID=xxx
heroku config:set FIREBASE_PRIVATE_KEY=xxx
heroku config:set FIREBASE_CLIENT_EMAIL=xxx
heroku config:set NODE_ENV=production

# Deploy
git push heroku main

# View logs
heroku logs --tail

# Info about app
heroku apps:info
```

---

## Environment Setup

### Create `.env` File
```bash
# In backend/ directory
cat > .env << EOF
PORT=8000
FIREBASE_PROJECT_ID=your-project-id
FIREBASE_PRIVATE_KEY=your-private-key
FIREBASE_CLIENT_EMAIL=your-email
NODE_ENV=development
EOF
```

### Create `.env.local` File (Frontend)
```bash
# In frontend/ directory
cat > .env.local << EOF
NEXT_PUBLIC_API_BASE=http://localhost:8000
EOF
```

---

## Troubleshooting Commands

### Check Node Version
```bash
node --version     # Should be 18.x or higher
npm --version      # Should be 8.x or higher
```

### Check if Port is in Use
```bash
# Windows PowerShell
netstat -ano | findstr :8000

# Mac/Linux
lsof -i :8000
```

### Kill Process on Port
```bash
# Windows PowerShell
Stop-Process -Id {PID}

# Mac/Linux
kill -9 {PID}
```

### Clear npm Cache
```bash
npm cache clean --force
```

### Reinstall Dependencies
```bash
cd backend
rm -r node_modules
rm package-lock.json
npm install
```

### Test Backend is Running
```bash
# Should return 200 OK
curl -i http://localhost:8000/api/health

# With verbose output
curl -v http://localhost:8000/api/health

# Using Powershell
Invoke-WebRequest -Uri http://localhost:8000/api/health
```

---

## Firebase Commands

### Firebase CLI (Optional)
```bash
# Install Firebase CLI
npm install -g firebase-tools

# Login
firebase login

# List projects
firebase projects:list

# Deploy Firestore rules (if you have them)
firebase deploy --only firestore:rules
```

---

## Docker Commands (Optional)

If running in Docker:

```bash
# Build image
docker build -t fintrack-backend .

# Run container
docker run -p 8000:8000 \
  -e FIREBASE_PROJECT_ID=xxx \
  -e FIREBASE_PRIVATE_KEY=xxx \
  -e FIREBASE_CLIENT_EMAIL=xxx \
  fintrack-backend

# Run in background
docker run -d -p 8000:8000 \
  -e FIREBASE_PROJECT_ID=xxx \
  -e FIREBASE_PRIVATE_KEY=xxx \
  -e FIREBASE_CLIENT_EMAIL=xxx \
  fintrack-backend
```

---

## Useful NPM Commands

```bash
# Check outdated packages
npm outdated

# Update all packages
npm update

# List installed packages
npm list

# Install specific package version
npm install package-name@1.2.3

# Uninstall package
npm uninstall package-name

# Save as development dependency
npm install --save-dev package-name
```

---

## Log Checking Commands

### Local Logs
```bash
# Backend logs appear in terminal where npm run dev is running
# Frontend logs appear in terminal where npm run dev is running
# Check console output for errors
```

### Railway Logs
```bash
# View logs in Railway dashboard:
# 1. Go to railway.app dashboard
# 2. Click your project
# 3. Click "Deployments"
# 4. Click active deployment
# 5. See logs in right panel
```

### Netlify Logs
```bash
# View build logs in Netlify dashboard:
# 1. Go to netlify.com dashboard
# 2. Click your site
# 3. Click "Deploys"
# 4. Click the deployment
# 5. See build log
```

### Firebase Logs
```bash
# View in Firebase console:
# 1. Go to firebase.google.com/console
# 2. Select project
# 3. Go to Firestore Database
# 4. See collection/documents
# 5. Check timestamps
```

---

## Performance Commands

### Check Performance Locally
```bash
# Test API response time
curl -w "Time: %{time_total}s\n" \
  http://localhost:8000/api/transactions

# Using Powershell
Measure-Command { Invoke-WebRequest http://localhost:8000/api/transactions }
```

### Monitor Memory Usage
```bash
# Check Node process
node --expose-gc server.js

# View memory in Windows Task Manager
Get-Process node | Select-Object Id, Name, @{Name='Memory(MB)';Expression={$_.PM/1MB}}
```

---

## Quick Start Commands

### Full Local Setup (One Command)
```bash
# From project root
cd backend && npm install && npm run dev &
cd ../frontend && npm install && npm run dev
```

### Or Use PowerShell Script
```bash
# From project root
.\dev.ps1
```

---

## Deployment Checklist Commands

### Before Deploying
```bash
# Check Node version
node --version

# Test local build
cd frontend && npm run build

# Test backend
cd ../backend && npm run dev

# Test API
curl http://localhost:8000/api/health
```

### After Deploying
```bash
# Test backend is live
curl https://your-backend.railway.app/api/health

# Test frontend is live
open https://your-site.netlify.app

# Or with Powershell
Start-Process https://your-site.netlify.app
```

---

## Database Commands

### Firestore Data Inspection
```bash
# Done through Firebase Console:
# 1. firebase.google.com/console
# 2. Select project
# 3. Firestore Database
# 4. View collections/documents
```

### Firestore Rules (Advanced)
```bash
# Update security rules (if using firebase-cli)
firebase deploy --only firestore:rules
```

### Firestore Backups
```bash
# Automatic backups handled by Firebase
# Manual export via console:
# 1. Firebase Console
# 2. Firestore
# 3. Data "..." menu
# 4. Export collection
```

---

## Continuous Deployment

### Auto-Deploy on Git Push
```bash
# Railway auto-deploys on push to main branch (enabled by default)
# Netlify auto-deploys on push to main branch (enabled by default)

# To disable auto-deploy:
# 1. Go to Railway/Netlify dashboard
# 2. Settings
# 3. Turn off "Auto-deploy"

# Manual deploy (if auto-deploy disabled):
# Push code and trigger through dashboard
```

---

## Useful Resources

### Documentation
- Node.js: https://nodejs.org/docs/
- Express: https://expressjs.com/
- Firebase: https://firebase.google.com/docs/firestore
- Railway: https://docs.railway.app/
- Netlify: https://docs.netlify.com/

### Tools
- Postman (API testing): https://www.postman.com/
- cURL (command line): https://curl.se/
- VS Code: https://code.visualstudio.com/

### Online Playgrounds
- Node.js online: https://replit.com/languages/nodejs
- Express example: https://expressjs.com/starter/examples.html

---

## Command Aliases (Optional)

Create aliases in PowerShell profile for quick commands:

```powershell
# Add to $PROFILE:
Set-Alias -Name startdev -Value { cd backend; npm run dev }
Set-Alias -Name startfront -Value { cd ../frontend; npm run dev }
Set-Alias -Name test-api -Value { curl http://localhost:8000/api/health }
```

---

**Last Updated:** December 9, 2025
**Backend Version:** Node.js 18
**Framework:** Express.js 4.18
**Database:** Firebase Firestore
