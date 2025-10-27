#!/usr/bin/env python3
"""
Simple startup script for the Soil Health Web Application
"""

import os
import sys
import subprocess

def install_requirements():
    """Install required packages if not already installed"""
    try:
        import flask
        import pandas
        import numpy
        print("Required packages already installed.")
    except ImportError:
        print("Installing required packages...")
        subprocess.check_call([sys.executable, "-m", "pip", "install", "-r", "web_app_requirements.txt"])
        print("Required packages installed successfully.")

def run_app():
    """Run the Flask web application"""
    print("Starting Soil Health Web Application...")
    print("Access the application at: http://localhost:5000")
    print("Press Ctrl+C to stop the application")
    
    try:
        # Run the web app
        subprocess.run([sys.executable, "web_app.py"], check=True)
    except KeyboardInterrupt:
        print("\nApplication stopped.")
    except Exception as e:
        print(f"Error running application: {e}")

if __name__ == "__main__":
    # Change to the script's directory
    os.chdir(os.path.dirname(os.path.abspath(__file__)))
    
    # Install requirements
    install_requirements()
    
    # Run the application
    run_app()