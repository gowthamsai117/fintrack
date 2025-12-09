#!/usr/bin/env pwsh

# Financial Tracker - Local Development Setup
# Starts both backend and frontend

Write-Host "📦 Financial Tracker - Development Setup`n" -ForegroundColor Cyan

# Check Node.js
$nodeVersion = node -v 2>$null
if (-not $nodeVersion) {
    Write-Host "❌ Node.js not installed. Download from https://nodejs.org/" -ForegroundColor Red
    exit 1
}
Write-Host "✓ Node.js: $nodeVersion" -ForegroundColor Green

# Check backend .env
$backendEnvExists = Test-Path "backend/.env"
if (-not $backendEnvExists) {
    Write-Host "`n⚠️  backend/.env not found!`n" -ForegroundColor Yellow
    Write-Host "Create backend/.env with:" -ForegroundColor Yellow
    Write-Host "  PORT=8000" -ForegroundColor Gray
    Write-Host "  FIREBASE_PROJECT_ID=your-project-id" -ForegroundColor Gray
    Write-Host "  FIREBASE_PRIVATE_KEY=your-private-key" -ForegroundColor Gray
    Write-Host "  FIREBASE_CLIENT_EMAIL=your-email" -ForegroundColor Gray
    Write-Host "  NODE_ENV=development" -ForegroundColor Gray
    Write-Host ""
    Write-Host "Then run this script again.`n" -ForegroundColor Yellow
    exit 1
}

Write-Host "✓ backend/.env configured" -ForegroundColor Green

# Install dependencies if needed
Write-Host "`n📥 Checking dependencies..." -ForegroundColor Cyan

if (-not (Test-Path "backend/node_modules")) {
    Write-Host "Installing backend dependencies..." -ForegroundColor Yellow
    cd backend
    npm install
    cd ..
    Write-Host "✓ Backend dependencies installed" -ForegroundColor Green
}

if (-not (Test-Path "frontend/node_modules")) {
    Write-Host "Installing frontend dependencies..." -ForegroundColor Yellow
    cd frontend
    npm install
    cd ..
    Write-Host "✓ Frontend dependencies installed" -ForegroundColor Green
}

Write-Host "`n✨ Setup complete! Starting development servers...`n" -ForegroundColor Green

# Start backend
Write-Host "🚀 Starting backend on http://localhost:8000" -ForegroundColor Cyan
$backendProcess = Start-Process -FilePath "powershell" -ArgumentList "-NoExit -Command `"cd backend; npm run dev`"" -PassThru

# Give backend time to start
Start-Sleep -Seconds 2

# Start frontend
Write-Host "🚀 Starting frontend on http://localhost:3000" -ForegroundColor Cyan
$frontendProcess = Start-Process -FilePath "powershell" -ArgumentList "-NoExit -Command `"cd frontend; npm run dev`"" -PassThru

Write-Host "`n✓ Both servers started!`n" -ForegroundColor Green
Write-Host "Frontend:  http://localhost:3000" -ForegroundColor Yellow
Write-Host "Backend:   http://localhost:8000" -ForegroundColor Yellow
Write-Host "`nPress Ctrl+C to stop servers`n" -ForegroundColor Gray

# Keep script running
Read-Host "Press Enter to exit"

# Clean up
$backendProcess | Stop-Process
$frontendProcess | Stop-Process
