from flask import Flask, render_template, jsonify, request
import numpy as np
import pandas as pd
from datetime import datetime, timedelta
import json
import os

app = Flask(__name__)

# Sample data generation functions
def generate_sample_data():
    """Generate sample soil health data"""
    dates = pd.date_range(
        start=datetime.now() - timedelta(days=30),
        end=datetime.now(),
        freq='D'
    )
    
    data = []
    for i, date in enumerate(dates):
        # Create some realistic patterns
        seasonal_factor = np.sin(2 * np.pi * i / 30)
        data.append({
            'date': date.isoformat(),
            'soil_health_score': max(0, min(1, 0.75 + seasonal_factor * 0.1 + np.random.normal(0, 0.05))),
            'microbial_diversity': max(0, min(10, 6.5 + seasonal_factor * 0.5 + np.random.normal(0, 0.3))),
            'moisture': max(0, min(100, 30 + seasonal_factor * 10 + np.random.normal(0, 3))),
            'temperature': max(-10, min(50, 22 + seasonal_factor * 5 + np.random.normal(0, 1))),
            'ph': max(0, min(14, 6.8 + seasonal_factor * 0.2 + np.random.normal(0, 0.1))),
            'nitrogen': max(0, min(200, 45 + seasonal_factor * 10 + np.random.normal(0, 5))),
            'phosphorus': max(0, min(100, 28 + seasonal_factor * 5 + np.random.normal(0, 3))),
            'potassium': max(0, min(500, 180 + seasonal_factor * 20 + np.random.normal(0, 10)))
        })
    
    return data

def generate_field_data():
    """Generate sample field data"""
    return {
        'fields': [
            {'id': 'F001', 'name': 'North 40', 'health_score': 0.82, 'diversity': 7.1},
            {'id': 'F002', 'name': 'South 30', 'health_score': 0.75, 'diversity': 6.8},
            {'id': 'F003', 'name': 'East 20', 'health_score': 0.68, 'diversity': 6.2},
            {'id': 'F004', 'name': 'West 15', 'health_score': 0.79, 'diversity': 7.3}
        ]
    }

def generate_recommendations(health_score, diversity, moisture, ph):
    """Generate sample recommendations based on soil metrics"""
    recommendations = []
    
    if health_score < 0.6:
        recommendations.append({
            'type': 'warning',
            'message': 'Soil health is below optimal levels. Consider soil testing and organic amendments.',
            'priority': 'high'
        })
    
    if diversity < 5.0:
        recommendations.append({
            'type': 'info',
            'message': 'Microbial diversity is low. Consider planting cover crops or adding compost.',
            'priority': 'medium'
        })
    
    if moisture < 20:
        recommendations.append({
            'type': 'info',
            'message': 'Soil moisture is low. Increase irrigation frequency.',
            'priority': 'medium'
        })
    elif moisture > 40:
        recommendations.append({
            'type': 'info',
            'message': 'Soil moisture is high. Reduce irrigation to prevent waterlogging.',
            'priority': 'medium'
        })
    
    if ph < 6.0:
        recommendations.append({
            'type': 'info',
            'message': 'Soil pH is acidic. Consider applying lime to raise pH.',
            'priority': 'medium'
        })
    elif ph > 7.5:
        recommendations.append({
            'type': 'info',
            'message': 'Soil pH is alkaline. Consider applying sulfur to lower pH.',
            'priority': 'medium'
        })
    
    if not recommendations:
        recommendations.append({
            'type': 'success',
            'message': 'Current soil conditions are optimal. Continue current management practices.',
            'priority': 'low'
        })
    
    return recommendations

@app.route('/')
def index():
    return render_template('index.html')

@app.route('/dashboard')
def dashboard():
    return render_template('dashboard.html')

@app.route('/api/health')
def health_check():
    return jsonify({'status': 'healthy', 'timestamp': datetime.now().isoformat()})

@app.route('/api/data/history')
def get_historical_data():
    # Generate sample data
    data = generate_sample_data()
    return jsonify(data)

@app.route('/api/data/fields')
def get_field_data():
    # Generate field data
    data = generate_field_data()
    return jsonify(data)

@app.route('/api/data/current')
def get_current_data():
    # Generate current data point
    data = generate_sample_data()[-1]  # Get the most recent data point
    return jsonify(data)

@app.route('/api/recommendations')
def get_recommendations():
    # Get parameters from query string or use defaults
    health_score = float(request.args.get('health_score', 0.75))
    diversity = float(request.args.get('diversity', 6.5))
    moisture = float(request.args.get('moisture', 30))
    ph = float(request.args.get('ph', 6.8))
    
    # Generate recommendations
    recommendations = generate_recommendations(health_score, diversity, moisture, ph)
    return jsonify(recommendations)

@app.route('/api/predict', methods=['POST'])
def predict():
    # In a real implementation, this would call the ML model
    # For now, we'll return sample predictions
    data = request.get_json()
    
    # Generate sample predictions
    predictions = {
        'diversity_index': np.random.uniform(5.0, 8.0),
        'health_score': np.random.uniform(0.6, 0.9),
        'productivity_potential': ['low', 'medium', 'high'][np.random.randint(0, 3)],
        'confidence': np.random.uniform(0.7, 0.95)
    }
    
    return jsonify(predictions)

if __name__ == '__main__':
    app.run(debug=True, host='0.0.0.0', port=5000)