# Quick Reference - Node.js Backend + Firebase

## Local Development (5 minutes)

### 1. Get Firebase Credentials
- Go to [firebase.google.com/console](https://firebase.google.com/console)
- Create project → Enable Firestore
- Settings → Service Accounts → Generate Private Key

### 2. Create `backend/.env`
```env
PORT=8000
FIREBASE_PROJECT_ID=your-id
FIREBASE_PRIVATE_KEY=your-key
FIREBASE_CLIENT_EMAIL=your-email
NODE_ENV=development
```

### 3. Start Servers
```bash
# Terminal 1: Backend
cd backend
npm install
npm run dev

# Terminal 2: Frontend
cd frontend
npm run dev
```

Visit: http://localhost:3000

---

## Deployment Quick Links

| Platform | Link | Setup Time |
|----------|------|-----------|
| Railway | https://railway.app/ | 5 min ⭐ |
| Render | https://render.com/ | 5 min |
| Heroku | https://heroku.com/ | 10 min |

### Deployment Steps (Railway)
1. Connect GitHub repo
2. Add 3 Firebase env vars
3. Deploy (auto-deploys on push)
4. Copy backend URL → Add to frontend `.env.local`

---

## API Endpoints

```bash
# Health check
curl http://localhost:8000/api/health

# List transactions
curl http://localhost:8000/api/transactions

# Create
curl -X POST http://localhost:8000/api/transactions \
  -H "Content-Type: application/json" \
  -d '{"date":"2025-12-09","type":"expense","category":"Food","amount":25.50}'

# Get one
curl http://localhost:8000/api/transactions/{id}

# Update
curl -X PUT http://localhost:8000/api/transactions/{id} \
  -H "Content-Type: application/json" \
  -d '{"amount":30.00}'

# Delete
curl -X DELETE http://localhost:8000/api/transactions/{id}

# Summary
curl http://localhost:8000/api/reports/summary
```

---

## Environment Variables

### Backend `.env` (3 required)
```
FIREBASE_PROJECT_ID      ← From Firebase
FIREBASE_PRIVATE_KEY     ← From Firebase
FIREBASE_CLIENT_EMAIL    ← From Firebase
PORT=8000
NODE_ENV=development
```

### Frontend `.env.local` (1 required)
```
NEXT_PUBLIC_API_BASE=http://localhost:8000
# In production: https://your-backend-url
```

---

## Transaction Model

```json
{
  "date": "2025-12-09",      // Required: YYYY-MM-DD
  "time": "14:30",           // Optional: HH:mm
  "type": "expense",         // Required: "income" or "expense"
  "category": "Food",        // Required: string
  "amount": 25.50,           // Required: number
  "notes": "Lunch"           // Optional: string
}
```

---

## Firestore Structure

```
transactions/ (collection)
├── doc-id-1
│   ├── date: "2025-12-09"
│   ├── amount: 25.50
│   ├── type: "expense"
│   ├── category: "Food"
│   ├── notes: "Lunch"
│   ├── createdAt: timestamp
│   └── updatedAt: timestamp
└── doc-id-2
    └── ...
```

---

## Troubleshooting

| Issue | Solution |
|-------|----------|
| `Cannot find module` | `cd backend && npm install` |
| `Firebase credentials not found` | Check `.env` has all 3 vars |
| `CORS error` | Check `NEXT_PUBLIC_API_BASE` is set |
| `Port already in use` | Change `PORT` in `.env` |
| `Build fails` | Ensure Node 18+, run `npm run build` locally |

---

## Files Changed

**New/Updated:**
- `backend/server.js` - Express server
- `backend/firebase.js` - Firebase setup
- `backend/crud.js` - DB operations
- `backend/models.js` - Validation
- `backend/package.json` - Dependencies
- `frontend/lib/api.ts` - ID type (string)
- `netlify.toml` - Config updated
- `netlify/functions/api.js` - Optional serverless

**Removed/No longer needed:**
- `backend/app/` - Old Python code (can delete)
- `backend/requirements.txt` - Python deps
- `backend/Procfile` - Heroku Python config

---

## Key Differences

| Aspect | Python | Node.js |
|--------|--------|---------|
| IDs | Auto-int (1,2,3) | Strings (Firebase) |
| Database | SQLite local | Firestore cloud |
| Server | `uvicorn` | Express |
| Env vars | `DATABASE_URL` | `FIREBASE_*` |
| Deployment | Via Heroku/Render | Railway/Render |

---

## Useful Commands

```bash
# Backend
npm run dev              # Start dev server
npm start               # Start production

# Frontend
npm run dev             # Start dev server
npm run build           # Build for production

# Git
git add .
git commit -m "Migrate to Node.js + Firebase"
git push origin main    # Auto-deploys if on Netlify
```

---

## Next Steps

1. [ ] Get Firebase credentials
2. [ ] Create `backend/.env`
3. [ ] Run backend locally
4. [ ] Test API with curl
5. [ ] Deploy to Railway
6. [ ] Deploy frontend to Netlify

---

## Need Help?

- **Backend docs:** `backend/README.md`
- **Deployment guide:** `DEPLOYMENT.md`
- **Migration notes:** `MIGRATION.md`
- **Firebase:** https://firebase.google.com/docs
- **Express:** https://expressjs.com/

**Ready? Start with:** `cd backend && npm install && npm run dev` 🚀
