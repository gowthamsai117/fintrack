# Financial Tracker Backend (Node.js + Firebase)

A Node.js/Express backend for the Financial Tracker application using Firebase Firestore as the database.

## Setup

### Prerequisites
- Node.js 18.x or higher
- Firebase project with Firestore database enabled

### Installation

1. Install dependencies:
```bash
npm install
```

2. Create a `.env` file in the backend directory (copy from `.env.example`):
```bash
cp .env.example .env
```

3. Get Firebase credentials:
   - Go to Firebase Console → Project Settings
   - Generate a new private key (Service Accounts tab)
   - Copy `projectId`, `privateKey`, and `clientEmail` to your `.env` file

4. Your `.env` should look like:
```
PORT=8000
FIREBASE_PROJECT_ID=your-project-id
FIREBASE_PRIVATE_KEY="-----BEGIN PRIVATE KEY-----\n...\n-----END PRIVATE KEY-----\n"
FIREBASE_CLIENT_EMAIL=firebase-adminsdk-xxx@your-project-id.iam.gserviceaccount.com
NODE_ENV=development
```

### Running Locally

Development mode:
```bash
npm run dev
```

The server will start on `http://localhost:8000`

## API Endpoints

### Transactions

- `GET /api/transactions` - List all transactions
- `POST /api/transactions` - Create new transaction
- `GET /api/transactions/:id` - Get single transaction
- `PUT /api/transactions/:id` - Update transaction
- `DELETE /api/transactions/:id` - Delete transaction

### Reports

- `GET /api/reports/summary` - Get summary (total and count)

### Health Check

- `GET /api/health` - Check server status

## Transaction Schema

```json
{
  "date": "2025-12-09",
  "time": "14:30",
  "type": "expense",
  "category": "Food",
  "amount": 25.50,
  "notes": "Lunch"
}
```

### Fields
- `date` (required): Date in YYYY-MM-DD format
- `time` (optional): Time in HH:mm format
- `type` (required): "income" or "expense"
- `category` (required): Transaction category
- `amount` (required): Amount as a number
- `notes` (optional): Additional notes

## Deployment

### Netlify Functions (Recommended for Netlify)

The backend can be deployed as Netlify Functions or as a standalone Node.js service.

**For standalone Node.js service:**
1. Deploy to Heroku, Railway, Render, or similar
2. Set environment variables on the hosting platform
3. Update frontend API URL to point to your backend URL

**Environment Variables on hosting:**
- `PORT`
- `FIREBASE_PROJECT_ID`
- `FIREBASE_PRIVATE_KEY`
- `FIREBASE_CLIENT_EMAIL`
- `NODE_ENV=production`

## Database (Firebase Firestore)

The backend uses Google Cloud Firestore as the database. Collections:

### `transactions` Collection
Each document represents a transaction with fields:
- `date` (string)
- `time` (string)
- `type` (string)
- `category` (string)
- `amount` (number)
- `notes` (string)
- `createdAt` (timestamp)
- `updatedAt` (timestamp)

Data is automatically sorted by date in descending order.

## Development Notes

- No database migrations needed (Firestore is schemaless)
- CORS is enabled for localhost:3000 and Netlify domains
- All errors are logged to console
- Validation happens on both frontend and backend
