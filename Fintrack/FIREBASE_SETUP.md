# 🔥 Firebase Setup Guide for Financial Tracker

This guide walks you through creating a Firebase project and setting up Firestore database for your backend.

---

## 📋 Step-by-Step Instructions

### Step 1: Create Firebase Project (3 minutes)

1. **Go to Firebase Console**
   - Open: https://firebase.google.com/
   - Click **"Go to console"** (top right)
   - Sign in with your Google account

2. **Click "Create a project"**
   - Click the **"+"** button or **"Add project"** button
   
3. **Enter Project Name**
   - Name: `fintrack` (or any name you prefer)
   - Click **Continue**

4. **Enable Google Analytics (Optional)**
   - You can skip this or enable it
   - Click **Create project**
   - Wait for project to be created (30-60 seconds)

5. **Project Created!**
   - You'll be taken to the Firebase Dashboard
   - You should see your project name at the top

---

### Step 2: Create Firestore Database (2 minutes)

1. **Go to Firestore**
   - In left sidebar, click **"Build"** → **"Firestore Database"**
   
2. **Click "Create Database"**
   - Choose location: **us-central1** (or nearest to you)
   - Click **Next**

3. **Select Security Rules**
   - Choose: **"Start in test mode"** (for development)
   - ⚠️ This allows anyone to read/write (OK for testing, change in production)
   - Click **Enable**
   - Wait for database to be created (1-2 minutes)

4. **Firestore Created!**
   - You should see an empty Firestore database
   - URL shows something like: `firestore.googleapis.com/v1/projects/fintrack-xxxxx/databases/(default)`

---

### Step 3: Get Firebase Credentials (3 minutes)

1. **Go to Project Settings**
   - Click **⚙️ Project Settings** (top left, near project name)
   - Or click the gear icon in top-right corner

2. **Go to "Service Accounts" Tab**
   - Click **"Service Accounts"** tab
   - Make sure **"Node.js"** is selected in the language dropdown

3. **Generate Private Key**
   - Click **"Generate new private key"** button
   - A JSON file will download (e.g., `fintrack-firebase-adminsdk-xxxxx.json`)
   - **SAVE THIS FILE SAFELY** ⚠️

4. **Copy the JSON Content**
   - Open the downloaded JSON file in a text editor
   - You'll see:
   ```json
   {
     "type": "service_account",
     "project_id": "fintrack-xxxxx",
     "private_key_id": "xxxxx",
     "private_key": "-----BEGIN PRIVATE KEY-----\n...\n-----END PRIVATE KEY-----\n",
     "client_email": "firebase-adminsdk-xxxxx@fintrack-xxxxx.iam.gserviceaccount.com",
     "client_id": "xxxxxxxxxxxxx",
     ...
   }
   ```

---

### Step 4: Create Backend .env File (2 minutes)

1. **Open File Explorer**
   - Navigate to: `C:\Users\gowth\Desktop\Fintrack\backend\`

2. **Create New File: `.env`**
   - Right-click in the folder
   - Select **"New"** → **"Text Document"**
   - Name it: `.env` (yes, with the dot at the start)
   - If Windows hides the extension, that's OK

3. **Add Firebase Credentials to .env**
   - Open `.env` file in VS Code or text editor
   - Copy this template:
   ```
   PORT=8000
   NODE_ENV=development
   FIREBASE_PROJECT_ID=your_project_id_here
   FIREBASE_PRIVATE_KEY=your_private_key_here
   FIREBASE_CLIENT_EMAIL=your_client_email_here
   ```

4. **Fill in Your Values from JSON**
   - From the JSON file you downloaded:
     - `project_id` → Copy to `FIREBASE_PROJECT_ID`
     - `private_key` → Copy to `FIREBASE_PRIVATE_KEY` (include the entire key with `\n`)
     - `client_email` → Copy to `FIREBASE_CLIENT_EMAIL`

5. **Example .env File**
   ```
   PORT=8000
   NODE_ENV=development
   FIREBASE_PROJECT_ID=fintrack-a1b2c3d4e5
   FIREBASE_PRIVATE_KEY=-----BEGIN PRIVATE KEY-----\nMIIEvQIBADANBgkqhkiG9w0BAQEFAASCBKcwggSjAgEAAoIBAQC/2j4I\n...\n-----END PRIVATE KEY-----\n
   FIREBASE_CLIENT_EMAIL=firebase-adminsdk-a1b2c@fintrack-a1b2c3d4e5.iam.gserviceaccount.com
   ```

6. **Save the .env File**
   - Press `Ctrl+S`
   - Make sure it's in: `backend/` directory

---

### Step 5: Verify .env File Location

Your file structure should look like:

```
Fintrack/
├── backend/
│   ├── .env              ← This file with Firebase credentials
│   ├── server.js
│   ├── firebase.js
│   ├── crud.js
│   ├── models.js
│   ├── package.json
│   └── node_modules/
├── frontend/
└── ...
```

---

### Step 6: Test Firebase Connection (2 minutes)

1. **Open Terminal in VS Code**
   - Press `Ctrl+` (backtick)
   - Or go to **Terminal** → **New Terminal**

2. **Navigate to Backend**
   ```powershell
   cd backend
   ```

3. **Install Dependencies (if not done)**
   ```powershell
   npm install
   ```

4. **Start Backend Server**
   ```powershell
   npm run dev
   ```

5. **Check for Success**
   - Look for output like:
   ```
   ✓ Server running on http://localhost:8000
   ✓ Firebase initialized successfully
   ✓ Connected to Firestore
   ```

6. **Test Health Endpoint**
   - Open new terminal tab
   - Run:
   ```powershell
   curl http://localhost:8000/api/health
   ```
   - Should see:
   ```json
   {"status":"ok","message":"Server is running"}
   ```

---

## 🧪 Test Firebase with API Calls

### Create a Test Transaction

```powershell
# Create a new transaction
curl -X POST http://localhost:8000/api/transactions `
  -H "Content-Type: application/json" `
  -d '{
    "date": "2025-12-09",
    "type": "expense",
    "category": "Food",
    "amount": 25.50,
    "description": "Lunch"
  }'
```

Expected response:
```json
{
  "id": "auto_generated_id",
  "date": "2025-12-09",
  "type": "expense",
  "category": "Food",
  "amount": 25.50,
  "description": "Lunch"
}
```

### List All Transactions

```powershell
curl http://localhost:8000/api/transactions
```

### Get Transaction Summary

```powershell
curl http://localhost:8000/api/reports/summary
```

---

## 🔒 Security Rules (For Production)

### View Current Rules

1. Go to **Firestore Database** in Firebase Console
2. Click **"Rules"** tab
3. Current rules (test mode):
   ```
   rules_version = '2';
   service cloud.firestore {
     match /databases/{database}/documents {
       match /{document=**} {
         allow read, write: if false;
       }
     }
   }
   ```

### Update Rules for Production

Replace with:
```
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /transactions/{document=**} {
      // Only authenticated users can read/write
      allow read, write: if request.auth != null;
    }
  }
}
```

Click **"Publish"** to apply.

---

## 📊 View Data in Firebase Console

1. **Go to Firestore Database**
   - Firebase Console → **Build** → **Firestore Database**

2. **See Collections**
   - You should see a `transactions` collection
   - Click it to see your documents

3. **View Transaction Data**
   - Each transaction will show:
     - Document ID (auto-generated)
     - Fields: date, type, category, amount, description
     - Timestamps: createdAt, updatedAt

---

## ⚠️ Troubleshooting

### Error: "Service account object must contain string 'project_id' property"

**Solution:**
- Check `.env` file has correct values
- Make sure no quotes around the values
- Restart server: `npm run dev`

### Error: "Invalid private_key format"

**Solution:**
- Copy the entire `private_key` value including:
  - `-----BEGIN PRIVATE KEY-----`
  - `-----END PRIVATE KEY-----`
  - All `\n` characters in between
- Don't add extra quotes or modify the key

### Error: "ENOENT: no such file or directory, open '.env'"

**Solution:**
- Make sure `.env` file is in `backend/` directory
- Not in root `Fintrack/` directory
- File should be named exactly: `.env` (with the dot)

### Server starts but can't create transactions

**Solution:**
- Check Firestore Rules are allowing read/write
- Go to Firebase Console → Firestore → Rules tab
- Make sure test mode is enabled or your rules allow operations

---

## ✅ Verification Checklist

- [ ] Firebase project created
- [ ] Firestore database created (us-central1)
- [ ] Service account key downloaded
- [ ] `.env` file created in `backend/` folder
- [ ] `.env` has correct Firebase credentials
- [ ] `npm install` completed
- [ ] `npm run dev` starts successfully
- [ ] Health check returns `{"status":"ok"}`
- [ ] Can create transaction via POST
- [ ] Data shows in Firebase Console
- [ ] Summary endpoint returns totals

---

## 🚀 Next Steps

Once Firebase is set up and working:

1. **Test all CRUD operations** (see api-test.js commands)
2. **Update Frontend** to use backend API
3. **Deploy Backend** to Railway/Render
4. **Deploy Frontend** to Netlify
5. **Update CORS** rules in production

See **DEPLOYMENT.md** for deployment steps.

---

## 📞 Need Help?

- **Firebase Docs:** https://firebase.google.com/docs/firestore
- **Express Docs:** https://expressjs.com/
- **Node.js Docs:** https://nodejs.org/docs/
- **Backend README:** See `backend/README.md`

---

**Status: ✅ Ready to set up Firebase!**
