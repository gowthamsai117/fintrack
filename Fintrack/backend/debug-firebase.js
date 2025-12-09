import dotenv from 'dotenv';

dotenv.config();

console.log('Environment Variables Check:');
console.log('PORT:', process.env.PORT);
console.log('NODE_ENV:', process.env.NODE_ENV);
console.log('FIREBASE_PROJECT_ID:', process.env.FIREBASE_PROJECT_ID);
console.log('FIREBASE_CLIENT_EMAIL:', process.env.FIREBASE_CLIENT_EMAIL);
console.log('FIREBASE_PRIVATE_KEY (first 50 chars):', process.env.FIREBASE_PRIVATE_KEY?.substring(0, 50));
console.log('FIREBASE_PRIVATE_KEY length:', process.env.FIREBASE_PRIVATE_KEY?.length);

try {
  const serviceAccount = {
    projectId: process.env.FIREBASE_PROJECT_ID,
    privateKey: process.env.FIREBASE_PRIVATE_KEY?.replace(/\\n/g, '\n'),
    clientEmail: process.env.FIREBASE_CLIENT_EMAIL,
  };

  console.log('\nService Account Object:');
  console.log('projectId:', serviceAccount.projectId);
  console.log('clientEmail:', serviceAccount.clientEmail);
  console.log('privateKey (first 50 chars):', serviceAccount.privateKey?.substring(0, 50));
  console.log('privateKey length:', serviceAccount.privateKey?.length);

  import('firebase-admin').then(async (admin) => {
    console.log('\nFirebase Admin SDK imported successfully');
    
    admin.default.initializeApp({
      credential: admin.default.credential.cert(serviceAccount),
    });

    console.log('Firebase initialized successfully!');
    
    // Test Firestore connection
    const db = admin.default.firestore();
    const snapshot = await db.collection('transactions').limit(1).get();
    console.log('Firestore connected! Collection size:', snapshot.size);
    
    process.exit(0);
  }).catch(err => {
    console.error('Firebase initialization error:', err.message);
    process.exit(1);
  });
} catch (error) {
  console.error('Error:', error.message);
  process.exit(1);
}
