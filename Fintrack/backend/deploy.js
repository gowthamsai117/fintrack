#!/usr/bin/env node

/**
 * Deploy script for Financial Tracker backend
 * Supports Railway, Render, Heroku
 * 
 * Usage:
 *   node deploy.js --platform railway
 *   node deploy.js --platform render
 */

const fs = require('fs');
const path = require('path');
const { exec } = require('child_process');
const readline = require('readline');

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});

function question(prompt) {
  return new Promise((resolve) => {
    rl.question(prompt, (answer) => {
      resolve(answer);
    });
  });
}

async function deploy() {
  console.log('📦 Financial Tracker Backend Deployer\n');

  const platform = process.argv.find((arg) => arg.startsWith('--platform='))?.split('=')[1];

  if (!platform) {
    console.log('Usage: node deploy.js --platform=<railway|render|heroku>');
    rl.close();
    return;
  }

  console.log(`Selected platform: ${platform}\n`);

  const firebaseProjectId = await question('Enter Firebase Project ID: ');
  const firebaseClientEmail = await question('Enter Firebase Client Email: ');
  const firebasePrivateKey = await question(
    'Enter Firebase Private Key (will be pasted): '
  );

  console.log('\n✓ Configuration received\n');

  if (platform === 'railway') {
    console.log('Railway Deployment Steps:');
    console.log('1. Go to https://railway.app/dashboard');
    console.log('2. Create new project and connect GitHub repo');
    console.log('3. Railway will auto-detect Node.js');
    console.log('4. Add these environment variables:');
    console.log(`   FIREBASE_PROJECT_ID=${firebaseProjectId}`);
    console.log(`   FIREBASE_CLIENT_EMAIL=${firebaseClientEmail}`);
    console.log('   FIREBASE_PRIVATE_KEY=[paste the entire key]');
    console.log('5. Railway will deploy automatically on git push\n');
  } else if (platform === 'render') {
    console.log('Render Deployment Steps:');
    console.log('1. Go to https://render.com/');
    console.log('2. Create new Web Service from GitHub repo');
    console.log('3. Set build command: npm install');
    console.log('4. Set start command: node server.js');
    console.log('5. Add these environment variables:');
    console.log(`   FIREBASE_PROJECT_ID=${firebaseProjectId}`);
    console.log(`   FIREBASE_CLIENT_EMAIL=${firebaseClientEmail}`);
    console.log('   FIREBASE_PRIVATE_KEY=[paste the entire key]');
    console.log('6. Deploy\n');
  } else if (platform === 'heroku') {
    console.log('Heroku Deployment:');
    console.log('Run these commands:\n');
    console.log('heroku login');
    console.log('cd backend');
    console.log('heroku create fintrack-backend');
    console.log(`heroku config:set FIREBASE_PROJECT_ID=${firebaseProjectId}`);
    console.log(`heroku config:set FIREBASE_CLIENT_EMAIL=${firebaseClientEmail}`);
    console.log(`heroku config:set FIREBASE_PRIVATE_KEY='${firebasePrivateKey}'`);
    console.log('git push heroku main\n');
  }

  rl.close();
}

deploy().catch(console.error);
