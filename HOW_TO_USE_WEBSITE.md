# How to Use the Soil Microbiome Health Prediction Website

## Easy Setup and Usage Guide

### Quick Start (Windows)

1. **Run the Application**:
   - Double-click on the `start_app.bat` file
   - OR open Command Prompt and run: `py run_web_app.py`

2. **Access the Website**:
   - Open your web browser (Chrome, Firefox, Edge)
   - Go to: http://localhost:5000

### Quick Start (Mac/Linux)

1. **Run the Application**:
   - Open Terminal
   - Navigate to this folder
   - Run: `./start_app.sh` or `python3 run_web_app.py`

2. **Access the Website**:
   - Open your web browser
   - Go to: http://localhost:5000

## Manual Setup (If Needed)

If the automatic setup doesn't work:

1. **Install Required Packages**:
   ```bash
   py -m pip install Flask==2.3.2 pandas==2.0.3 numpy==1.24.3
   ```

2. **Run the Application**:
   ```bash
   py web_app.py
   ```

3. **Access the Website**:
   - Open your browser to: http://localhost:5000

## Website Features

### Home Page
- Project overview and description
- Key features of the soil health prediction system
- Navigation to the dashboard

### Dashboard
- **Real-time Metrics**: Current soil health score, microbial diversity, moisture levels
- **Historical Charts**: Trends over time for soil health and nutrients
- **Field Overview**: Comparison of multiple fields
- **Recommendations**: Actionable insights based on current conditions

## Navigation

- **Home**: Project information and features
- **Dashboard**: Real-time soil health monitoring
- **Features**: Key capabilities of the system
- **About**: Information about the project
- **Contact**: Get in touch with the team

## Using the Dashboard

1. **View Metrics**: See current soil health indicators at a glance
2. **Select Fields**: Use the dropdown to view specific field data
3. **Date Range**: Adjust date ranges for historical data
4. **Refresh**: Click the refresh button to update data
5. **View Recommendations**: Scroll down to see actionable insights

## System Requirements

- **Operating System**: Windows 10+, macOS 10.12+, or Linux
- **Python**: Version 3.7 or higher (already installed on this system)
- **Browser**: Any modern web browser
- **Memory**: 4GB RAM minimum
- **Storage**: 100MB available space

## Troubleshooting

### Common Issues and Solutions

1. **"Python was not found" Error**:
   - Use `py` instead of `python` on Windows
   - Install Python from https://www.python.org/downloads/

2. **"Module not found" Error**:
   - Install required packages: `py -m pip install -r web_app_requirements.txt`

3. **Website Not Loading**:
   - Make sure the application is running
   - Check that you're using the correct address: http://localhost:5000
   - Try refreshing the page

4. **Port Already in Use**:
   - The application might already be running
   - Close other terminal windows running the app
   - Or change the port in web_app.py

### Stopping the Application

- Press Ctrl+C in the terminal/command prompt
- Close the terminal/command prompt window

## About This System

The Soil Microbiome Health Prediction system uses advanced artificial intelligence to:

- Monitor soil health in real-time using IoT sensors
- Predict soil conditions and productivity
- Provide actionable recommendations for farmers
- Support sustainable agriculture practices

### Technology Stack

- **Backend**: Flask (Python web framework)
- **Frontend**: HTML, CSS, JavaScript
- **Data Visualization**: Chart.js
- **Machine Learning**: CNN-BiLSTM hybrid model (simulated in this demo)

## Support

For technical issues or questions about the soil health system:

- Email: support@soilhealthai.com
- Phone: +1 (555) 123-4567

---
*This application was developed as part of an advanced research project in agricultural technology and deep learning.*