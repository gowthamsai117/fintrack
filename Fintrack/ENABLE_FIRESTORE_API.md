# ⚠️ Firestore API Not Enabled

## Error Found
```
PERMISSION_DENIED: Cloud Firestore API has not been used in project fintrack-89d68 
before or it is disabled.
```

## ✅ Solution: Enable Firestore API

### Step 1: Go to Google Cloud Console
1. Open: https://console.cloud.google.com/
2. Make sure your project is selected: **fintrack-89d68**

### Step 2: Enable Firestore API
1. Click **"APIs & Services"** in left menu
2. Click **"+ ENABLE APIS AND SERVICES"** (top button)
3. Search for: **"Firestore API"**
4. Click on **"Cloud Firestore API"**
5. Click **"ENABLE"** button
6. Wait 30-60 seconds for API to be enabled

### Step 3: Verify it's Enabled
- You should see a message: "API enabled"
- The "MANAGE" button should appear instead of "ENABLE"

### Step 4: Try Again
After enabling the API, the backend will work!

Run in terminal:
```powershell
cd backend
node server.js
```

---

## 🚀 Quick Link
Click here to enable directly:
https://console.developers.google.com/apis/api/firestore.googleapis.com/overview?project=fintrack-89d68

---

## Need Help?
If the link doesn't work:
1. Go to https://console.cloud.google.com/
2. Select project **fintrack-89d68**
3. Go to **APIs & Services** → **Library**
4. Search for "Firestore API"
5. Click and enable it

Your Firebase credentials are **100% correct** ✅
Just need to enable this one API!
