#!/bin/bash

# Soil Health Prediction App Startup Script

echo "Soil Microbiome Health Prediction - Starting Application"
echo "===================================================="

# Check if Python is installed
if ! command -v python3 &> /dev/null && ! command -v py &> /dev/null
then
    echo "Python 3 is not installed"
    echo "Please install Python 3 from https://www.python.org/downloads/"
    exit 1
fi

echo "Python found. Starting application..."
echo ""

# Open web browser (works on most systems)
echo "Opening web browser..."
if command -v xdg-open &> /dev/null
then
    xdg-open http://localhost:5000
elif command -v open &> /dev/null
then
    open http://localhost:5000
fi

echo "Starting the Soil Health Prediction application..."
echo "Press Ctrl+C to stop the application"
echo ""

python3 run_web_app.py || py run_web_app.py