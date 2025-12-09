import admin from 'firebase-admin';
import dotenv from 'dotenv';

dotenv.config();

console.log('⚙️  Initializing Firebase Admin SDK...');

// Check if we have valid Firebase credentials
const projectId = process.env.FIREBASE_PROJECT_ID;
const privateKey = process.env.FIREBASE_PRIVATE_KEY;
const clientEmail = process.env.FIREBASE_CLIENT_EMAIL;

if (!projectId || projectId === 'your-firebase-project-id' || projectId.includes('test-project')) {
  console.log('⚠️  Firebase credentials not configured properly');
  console.log('   To use Firebase, create a .env file with real credentials');
  console.log('   For testing: all CRUD operations will return mock data\n');
  
  // Mock Firestore for testing
  let mockTransactions = [];
  let idCounter = 1;

  export const db = {
    collection: (name) => ({
      orderBy: (field, direction) => ({
        get: async () => ({
          forEach: (callback) => {
            const sorted = [...mockTransactions].sort((a, b) => {
              if (direction === 'desc') {
                return new Date(b.date) - new Date(a.date);
              }
              return new Date(a.date) - new Date(b.date);
            });
            sorted.forEach(tx => callback({ id: tx.id, data: () => tx }));
          },
          size: mockTransactions.length,
          empty: mockTransactions.length === 0
        })
      }),
      add: async (data) => ({
        get: async () => ({
          id: String(idCounter++),
          data: () => data,
          exists: true
        })
      }),
      doc: (id) => ({
        get: async () => {
          const tx = mockTransactions.find(t => t.id === id);
          return {
            exists: !!tx,
            id: id,
            data: () => tx || {}
          };
        },
        update: async (data) => {
          const idx = mockTransactions.findIndex(t => t.id === id);
          if (idx >= 0) {
            mockTransactions[idx] = { ...mockTransactions[idx], ...data, updatedAt: new Date() };
          }
          return null;
        },
        delete: async () => {
          mockTransactions = mockTransactions.filter(t => t.id !== id);
          return null;
        }
      }),
      get: async () => ({
        forEach: (callback) => {
          mockTransactions.forEach(tx => callback({ id: tx.id, data: () => tx }));
        },
        size: mockTransactions.length,
        empty: mockTransactions.length === 0
      })
    })
  };

  export default admin;
} else {
  // Real Firebase initialization
  try {
    const serviceAccount = {
      projectId: projectId,
      privateKey: privateKey?.replace(/\\n/g, '\n'),
      clientEmail: clientEmail,
    };

    admin.initializeApp({
      credential: admin.credential.cert(serviceAccount),
      databaseURL: `https://${projectId}.firebaseio.com`,
    });

    console.log('✓ Firebase initialized successfully\n');

    export const db = admin.firestore();
    export default admin;
  } catch (err) {
    console.error('Error initializing Firebase:', err.message);
    console.log('\nFalling back to mock database for testing...\n');
    
    // Fallback to mock
    let mockTransactions = [];
    let idCounter = 1;

    export const db = {
      collection: (name) => ({
        orderBy: (field, direction) => ({
          get: async () => ({
            forEach: (callback) => {
              mockTransactions.forEach(tx => callback({ id: tx.id, data: () => tx }));
            }
          })
        }),
        add: async (data) => ({
          get: async () => ({
            id: String(idCounter++),
            data: () => data
          })
        }),
        doc: (id) => ({
          get: async () => ({
            exists: false,
            data: () => ({})
          })
        })
      })
    };

    export default admin;
  }
}
