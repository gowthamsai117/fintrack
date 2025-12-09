import { db } from './firebase.js';

const TRANSACTIONS_COLLECTION = 'transactions';

// List all transactions
export async function listTransactions() {
  try {
    const snapshot = await db
      .collection(TRANSACTIONS_COLLECTION)
      .orderBy('date', 'desc')
      .get();

    const transactions = [];
    snapshot.forEach((doc) => {
      transactions.push({
        id: doc.id,
        ...doc.data(),
      });
    });

    return transactions;
  } catch (error) {
    console.error('Error listing transactions:', error);
    throw error;
  }
}

// Get single transaction by ID
export async function getTransaction(transactionId) {
  try {
    const doc = await db.collection(TRANSACTIONS_COLLECTION).doc(transactionId).get();

    if (!doc.exists) {
      return null;
    }

    return {
      id: doc.id,
      ...doc.data(),
    };
  } catch (error) {
    console.error('Error getting transaction:', error);
    throw error;
  }
}

// Create new transaction
export async function createTransaction(payload) {
  try {
    const docRef = await db.collection(TRANSACTIONS_COLLECTION).add({
      ...payload,
      createdAt: new Date(),
      updatedAt: new Date(),
    });

    const doc = await docRef.get();
    return {
      id: doc.id,
      ...doc.data(),
    };
  } catch (error) {
    console.error('Error creating transaction:', error);
    throw error;
  }
}

// Update transaction
export async function updateTransaction(transactionId, payload) {
  try {
    const docRef = db.collection(TRANSACTIONS_COLLECTION).doc(transactionId);
    const doc = await docRef.get();

    if (!doc.exists) {
      return null;
    }

    await docRef.update({
      ...payload,
      updatedAt: new Date(),
    });

    const updatedDoc = await docRef.get();
    return {
      id: updatedDoc.id,
      ...updatedDoc.data(),
    };
  } catch (error) {
    console.error('Error updating transaction:', error);
    throw error;
  }
}

// Delete transaction
export async function deleteTransaction(transactionId) {
  try {
    const docRef = db.collection(TRANSACTIONS_COLLECTION).doc(transactionId);
    const doc = await docRef.get();

    if (!doc.exists) {
      return false;
    }

    await docRef.delete();
    return true;
  } catch (error) {
    console.error('Error deleting transaction:', error);
    throw error;
  }
}

// Get summary
export async function getSummary() {
  try {
    const snapshot = await db.collection(TRANSACTIONS_COLLECTION).get();

    let total = 0;
    snapshot.forEach((doc) => {
      const data = doc.data();
      if (data.type === 'income') {
        total += data.amount;
      } else if (data.type === 'expense') {
        total -= data.amount;
      }
    });

    return {
      total,
      count: snapshot.size,
    };
  } catch (error) {
    console.error('Error getting summary:', error);
    throw error;
  }
}
