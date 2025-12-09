// Transaction model/schema for validation
export const transactionSchema = {
  date: 'string', // YYYY-MM-DD
  time: 'string', // Optional, HH:mm
  type: 'string', // "income" or "expense"
  category: 'string',
  amount: 'number',
  notes: 'string', // Optional
};

// Validate transaction data
export function validateTransaction(data, isUpdate = false) {
  const errors = [];

  if (!isUpdate) {
    // Required fields for creation
    if (!data.date || typeof data.date !== 'string') {
      errors.push('date is required and must be a string (YYYY-MM-DD)');
    }
    if (!data.category || typeof data.category !== 'string') {
      errors.push('category is required and must be a string');
    }
    if (data.amount === undefined || typeof data.amount !== 'number') {
      errors.push('amount is required and must be a number');
    }
    if (!data.type || !['income', 'expense'].includes(data.type)) {
      errors.push('type must be "income" or "expense"');
    }
  }

  // Optional field validation (if provided)
  if (data.time !== undefined && typeof data.time !== 'string') {
    errors.push('time must be a string (HH:mm)');
  }
  if (data.notes !== undefined && typeof data.notes !== 'string') {
    errors.push('notes must be a string');
  }

  return {
    isValid: errors.length === 0,
    errors,
  };
}
