#!/usr/bin/env node

/**
 * API Test Suite for Financial Tracker Backend
 * Tests all endpoints with mock data
 */

import http from 'http';

const API_BASE = 'http://localhost:8000';

console.log('🧪 Financial Tracker Backend - API Test Suite\n');
console.log(`Testing: ${API_BASE}\n`);

const tests = [];
let passed = 0;
let failed = 0;

// Helper function to make HTTP requests
function makeRequest(method, path, data = null) {
  return new Promise((resolve, reject) => {
    const url = new URL(path, API_BASE);
    const options = {
      hostname: url.hostname,
      port: url.port,
      path: url.pathname + url.search,
      method: method,
      headers: {
        'Content-Type': 'application/json',
      }
    };

    const req = http.request(options, (res) => {
      let responseData = '';

      res.on('data', (chunk) => {
        responseData += chunk;
      });

      res.on('end', () => {
        try {
          resolve({
            status: res.statusCode,
            headers: res.headers,
            body: responseData ? JSON.parse(responseData) : null
          });
        } catch (e) {
          resolve({
            status: res.statusCode,
            headers: res.headers,
            body: responseData
          });
        }
      });
    });

    req.on('error', reject);

    if (data) {
      req.write(JSON.stringify(data));
    }

    req.end();
  });
}

// Test functions
async function testHealthCheck() {
  console.log('Test 1: Health Check');
  try {
    const response = await makeRequest('GET', '/api/health');
    if (response.status === 200 && response.body.status === 'ok') {
      console.log('  ✓ PASS: Health endpoint working');
      console.log(`    Response: ${JSON.stringify(response.body)}\n`);
      passed++;
    } else {
      console.log('  ✗ FAIL: Unexpected response');
      console.log(`    Status: ${response.status}`);
      console.log(`    Body: ${JSON.stringify(response.body)}\n`);
      failed++;
    }
  } catch (error) {
    console.log(`  ✗ FAIL: ${error.message}\n`);
    failed++;
  }
}

async function testGetTransactions() {
  console.log('Test 2: GET /api/transactions');
  try {
    const response = await makeRequest('GET', '/api/transactions');
    if (response.status === 200 && Array.isArray(response.body)) {
      console.log('  ✓ PASS: Returns array');
      console.log(`    Count: ${response.body.length}`);
      if (response.body.length > 0) {
        console.log(`    First item keys: ${Object.keys(response.body[0]).join(', ')}\n`);
      } else {
        console.log('    (Empty array - no transactions yet)\n');
      }
      passed++;
    } else {
      console.log('  ✗ FAIL: Should return array');
      console.log(`    Status: ${response.status}\n`);
      failed++;
    }
  } catch (error) {
    console.log(`  ✗ FAIL: ${error.message}\n`);
    failed++;
  }
}

async function testCreateTransaction() {
  console.log('Test 3: POST /api/transactions');
  const testData = {
    date: '2025-12-09',
    type: 'expense',
    category: 'Test',
    amount: 10.00,
    notes: 'Test transaction'
  };

  try {
    const response = await makeRequest('POST', '/api/transactions', testData);
    if (response.status === 201 && response.body.id) {
      console.log('  ✓ PASS: Transaction created');
      console.log(`    ID: ${response.body.id}`);
      console.log(`    Amount: ${response.body.amount}\n`);
      passed++;
      return response.body.id;
    } else {
      console.log('  ✗ FAIL: Should return 201');
      console.log(`    Status: ${response.status}`);
      console.log(`    Body: ${JSON.stringify(response.body)}\n`);
      failed++;
      return null;
    }
  } catch (error) {
    console.log(`  ✗ FAIL: ${error.message}\n`);
    failed++;
    return null;
  }
}

async function testValidation() {
  console.log('Test 4: Validation - Missing required field');
  const invalidData = {
    date: '2025-12-09',
    category: 'Test'
    // Missing 'type' and 'amount'
  };

  try {
    const response = await makeRequest('POST', '/api/transactions', invalidData);
    if (response.status === 400 && response.body.errors) {
      console.log('  ✓ PASS: Validation working');
      console.log(`    Errors: ${response.body.errors.length}`);
      response.body.errors.forEach(err => console.log(`      - ${err}`));
      console.log();
      passed++;
    } else {
      console.log('  ✗ FAIL: Should return 400 with errors');
      console.log(`    Status: ${response.status}\n`);
      failed++;
    }
  } catch (error) {
    console.log(`  ✗ FAIL: ${error.message}\n`);
    failed++;
  }
}

async function testGetSummary() {
  console.log('Test 5: GET /api/reports/summary');
  try {
    const response = await makeRequest('GET', '/api/reports/summary');
    if (response.status === 200 && typeof response.body.total !== 'undefined') {
      console.log('  ✓ PASS: Summary endpoint working');
      console.log(`    Total: ${response.body.total}`);
      console.log(`    Count: ${response.body.count}\n`);
      passed++;
    } else {
      console.log('  ✗ FAIL: Unexpected response');
      console.log(`    Status: ${response.status}\n`);
      failed++;
    }
  } catch (error) {
    console.log(`  ✗ FAIL: ${error.message}\n`);
    failed++;
  }
}

async function test404() {
  console.log('Test 6: 404 Error Handling');
  try {
    const response = await makeRequest('GET', '/api/invalid-endpoint');
    if (response.status === 404) {
      console.log('  ✓ PASS: Returns 404 for invalid endpoint');
      console.log(`    Response: ${JSON.stringify(response.body)}\n`);
      passed++;
    } else {
      console.log('  ✗ FAIL: Should return 404');
      console.log(`    Status: ${response.status}\n`);
      failed++;
    }
  } catch (error) {
    console.log(`  ✗ FAIL: ${error.message}\n`);
    failed++;
  }
}

// Run all tests
async function runTests() {
  await testHealthCheck();
  await testGetTransactions();
  const transactionId = await testCreateTransaction();
  await testValidation();
  await testGetSummary();
  await test404();

  // Summary
  console.log('═'.repeat(50));
  console.log('Test Summary:');
  console.log(`  ✓ Passed: ${passed}`);
  console.log(`  ✗ Failed: ${failed}`);
  console.log(`  Total: ${passed + failed}`);
  console.log('═'.repeat(50));

  if (failed === 0) {
    console.log('\n✅ All tests passed!\n');
  } else {
    console.log(`\n⚠️  ${failed} test(s) failed\n`);
  }

  process.exit(failed > 0 ? 1 : 0);
}

// Start tests
runTests().catch(err => {
  console.error('Test suite error:', err);
  process.exit(1);
});
