@echo off
title Soil Microbiome Health Dashboard
echo Soil Microbiome Health Prediction - React Dashboard
echo ====================================================

REM Check if Node.js is installed
node --version >nul 2>&1
if %errorlevel% neq 0 (
    echo Node.js is not installed or not in PATH
    echo Please install Node.js from https://nodejs.org/
    pause
    exit /b
)

echo Node.js found. Starting React dashboard...
echo.

REM Navigate to the React dashboard directory
cd /d "%~dp0soil-react-dashboard"

REM Check if node_modules exists
if not exist "node_modules" (
    echo Installing dependencies...
    npm install
    if %errorlevel% neq 0 (
        echo Failed to install dependencies
        pause
        exit /b
    )
)

echo Starting the Soil Health Prediction dashboard...
echo.
echo The dashboard will be available at: http://localhost:3000
echo Press Ctrl+C to stop the dashboard
echo.

REM Start the React development server
npm start

pause