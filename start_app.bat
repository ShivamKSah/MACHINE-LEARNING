@echo off
title Soil Health Prediction App
echo Soil Microbiome Health Prediction - Starting Application
echo ====================================================

REM Check if Python is installed
py --version >nul 2>&1
if %errorlevel% neq 0 (
    echo Python is not installed or not in PATH
    echo Please install Python from https://www.python.org/downloads/
    echo Make sure to check "Add Python to PATH" during installation
    pause
    exit /b
)

echo Python found. Starting application...
echo.
echo Opening web browser...
start "" http://localhost:5000

echo Starting the Soil Health Prediction application...
echo Press Ctrl+C to stop the application
echo.
py run_web_app.py

pause