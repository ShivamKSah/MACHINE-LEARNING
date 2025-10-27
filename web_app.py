from flask import Flask, render_template, jsonify, request
import numpy as np
import pandas as pd
from datetime import datetime, timedelta
import json
import os

app = Flask(__name__, template_folder='templates', static_folder='static')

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
        # Create more realistic patterns with natural fluctuations around a baseline
        # Remove the continuous upward trend and use more natural variations
        seasonal_factor = np.sin(2 * np.pi * i / 30) * 0.05  # Seasonal variation
        random_factor = np.random.normal(0, 0.03)  # Random daily variation
        
        # Base values with small natural fluctuations
        health_score = max(0.65, min(0.85, 0.75 + seasonal_factor + random_factor))
        diversity_score = max(5.8, min(7.2, 6.5 + seasonal_factor * 1.5 + random_factor * 1.2))
        moisture = max(25, min(40, 32 + seasonal_factor * 3 + random_factor * 2))
        temperature = max(18, min(28, 22 + seasonal_factor * 2 + random_factor * 1.5))
        ph_value = max(6.2, min(7.2, 6.7 + seasonal_factor * 0.2 + random_factor * 0.1))
        nitrogen = max(35, min(55, 45 + seasonal_factor * 3 + random_factor * 2.5))
        phosphorus = max(22, min(35, 28 + seasonal_factor * 2 + random_factor * 1.8))
        potassium = max(160, min(220, 190 + seasonal_factor * 5 + random_factor * 4))
        
        data.append({
            'date': date.isoformat(),
            'soil_health_score': health_score,
            'microbial_diversity': diversity_score,
            'moisture': moisture,
            'temperature': temperature,
            'ph': ph_value,
            'nitrogen': nitrogen,
            'phosphorus': phosphorus,
            'potassium': potassium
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

def generate_ncbi_microbiome_data():
    """Generate simulated NCBI 16S rRNA microbiome data"""
    # Simulated bacterial phyla based on typical soil microbiome composition
    phyla = [
        {'name': 'Proteobacteria', 'percentage': 35.2, 'role': 'Nitrogen fixation, decomposition'},
        {'name': 'Actinobacteria', 'percentage': 25.8, 'role': 'Organic matter decomposition'},
        {'name': 'Acidobacteria', 'percentage': 15.4, 'role': 'Soil acid tolerance'},
        {'name': 'Firmicutes', 'percentage': 8.7, 'role': 'Spore-forming bacteria'},
        {'name': 'Bacteroidetes', 'percentage': 7.3, 'role': 'Organic matter breakdown'},
        {'name': 'Verrucomicrobia', 'percentage': 4.1, 'role': 'Soil health indicator'},
        {'name': 'Planctomycetes', 'percentage': 2.2, 'role': 'Nitrogen cycling'},
        {'name': 'Chloroflexi', 'percentage': 1.3, 'role': 'Aerobic respiration'}
    ]
    
    # Simulated beneficial genera
    beneficial_genera = [
        {'name': 'Pseudomonas', 'function': 'Plant growth promotion'},
        {'name': 'Bacillus', 'function': 'Disease suppression'},
        {'name': 'Rhizobium', 'function': 'Nitrogen fixation'},
        {'name': 'Mycobacterium', 'function': 'Organic matter decomposition'},
        {'name': 'Streptomyces', 'function': 'Antibiotic production'}
    ]
    
    # Simulated pathogenic genera
    pathogenic_genera = [
        {'name': 'Ralstonia', 'risk': 'Bacterial wilt'},
        {'name': 'Agrobacterium', 'risk': 'Crown gall'},
        {'name': 'Xanthomonas', 'risk': 'Leaf spot diseases'}
    ]
    
    return {
        'phyla_distribution': phyla,
        'beneficial_genera': beneficial_genera,
        'pathogenic_genera': pathogenic_genera,
        'diversity_index': np.random.uniform(6.0, 8.5),
        'richness': np.random.randint(200, 500),
        'evenness': np.random.uniform(0.7, 0.9)
    }

def generate_enhanced_recommendations(health_score, diversity, moisture, ph, nitrogen, phosphorus, potassium, temperature):
    """Generate enhanced recommendations based on comprehensive soil metrics"""
    recommendations = []
    
    # Soil Health Recommendations
    if health_score < 0.5:
        recommendations.append({
            'type': 'critical',
            'title': 'Critical Soil Health Issue',
            'message': 'Soil health is severely compromised. Immediate action required to prevent further degradation.',
            'priority': 'high',
            'actions': [
                'Conduct comprehensive soil testing',
                'Apply organic compost (2-3 tons/acre)',
                'Consider cover cropping with legumes',
                'Reduce tillage practices'
            ]
        })
    elif health_score < 0.7:
        recommendations.append({
            'type': 'warning',
            'title': 'Soil Health Improvement Needed',
            'message': 'Soil health is below optimal levels. Implement improvement strategies for better results.',
            'priority': 'medium',
            'actions': [
                'Add organic matter (compost or manure)',
                'Practice crop rotation',
                'Reduce chemical inputs',
                'Monitor soil moisture regularly'
            ]
        })
    else:
        recommendations.append({
            'type': 'success',
            'title': 'Good Soil Health',
            'message': 'Soil health is in good condition. Continue current management practices.',
            'priority': 'low',
            'actions': [
                'Maintain current organic matter inputs',
                'Continue crop rotation practices',
                'Monitor soil health quarterly'
            ]
        })
    
    # Microbial Diversity Recommendations
    if diversity < 4.0:
        recommendations.append({
            'type': 'critical',
            'title': 'Low Microbial Diversity',
            'message': 'Microbial community is severely limited. Biodiversity is crucial for nutrient cycling and soil resilience.',
            'priority': 'high',
            'actions': [
                'Plant diverse cover crops',
                'Apply microbial inoculants',
                'Reduce pesticide use',
                'Add compost teas'
            ]
        })
    elif diversity < 6.0:
        recommendations.append({
            'type': 'warning',
            'title': 'Moderate Microbial Diversity',
            'message': 'Microbial diversity could be improved to enhance soil functions.',
            'priority': 'medium',
            'actions': [
                'Introduce cover crop mixtures',
                'Apply organic amendments',
                'Rotate crop families',
                'Reduce soil compaction'
            ]
        })
    
    # Moisture Recommendations
    if moisture < 15:
        recommendations.append({
            'type': 'critical',
            'title': 'Severe Water Stress',
            'message': 'Soil moisture is critically low. Plants are under severe water stress.',
            'priority': 'high',
            'actions': [
                'Implement drip irrigation',
                'Add mulch to retain moisture',
                'Improve soil organic matter',
                'Consider drought-resistant crops'
            ]
        })
    elif moisture < 25:
        recommendations.append({
            'type': 'warning',
            'title': 'Low Soil Moisture',
            'message': 'Soil moisture is below optimal levels for most crops.',
            'priority': 'medium',
            'actions': [
                'Increase irrigation frequency',
                'Apply organic mulch',
                'Improve soil water retention',
                'Monitor moisture daily'
            ]
        })
    elif moisture > 45:
        recommendations.append({
            'type': 'warning',
            'title': 'Excessive Soil Moisture',
            'message': 'Soil is waterlogged, which can lead to root diseases and nutrient leaching.',
            'priority': 'medium',
            'actions': [
                'Improve drainage systems',
                'Reduce irrigation frequency',
                'Aerate compacted areas',
                'Consider raised beds'
            ]
        })
    
    # pH Recommendations
    if ph < 5.5:
        recommendations.append({
            'type': 'critical',
            'title': 'Highly Acidic Soil',
            'message': 'Soil pH is too acidic for most crops. Nutrient availability is severely limited.',
            'priority': 'high',
            'actions': [
                'Apply agricultural lime (2-3 tons/acre)',
                'Add wood ash sparingly',
                'Plant acid-loving cover crops',
                'Retest pH in 3 months'
            ]
        })
    elif ph < 6.0:
        recommendations.append({
            'type': 'warning',
            'title': 'Acidic Soil',
            'message': 'Soil pH is on the acidic side, limiting nutrient availability.',
            'priority': 'medium',
            'actions': [
                'Apply lime at recommended rates',
                'Use calcitic lime for pH adjustment',
                'Plant legume cover crops',
                'Monitor pH quarterly'
            ]
        })
    elif ph > 8.0:
        recommendations.append({
            'type': 'critical',
            'title': 'Highly Alkaline Soil',
            'message': 'Soil pH is too alkaline, causing nutrient deficiencies.',
            'priority': 'high',
            'actions': [
                'Apply sulfur or aluminum sulfate',
                'Add organic matter regularly',
                'Use acidifying fertilizers',
                'Plant alkaline-tolerant crops'
            ]
        })
    elif ph > 7.5:
        recommendations.append({
            'type': 'warning',
            'title': 'Slightly Alkaline Soil',
            'message': 'Soil pH is slightly high, which may limit nutrient uptake.',
            'priority': 'medium',
            'actions': [
                'Apply sulfur at low rates',
                'Add compost regularly',
                'Use acidifying amendments',
                'Monitor pH changes'
            ]
        })
    
    # Nutrient Recommendations
    if nitrogen < 15:
        recommendations.append({
            'type': 'warning',
            'title': 'Low Nitrogen Levels',
            'message': 'Nitrogen is essential for plant growth and protein synthesis.',
            'priority': 'medium',
            'actions': [
                'Apply organic nitrogen sources (compost, manure)',
                'Plant nitrogen-fixing cover crops',
                'Use slow-release fertilizers',
                'Monitor leaf color for deficiency signs'
            ]
        })
    
    if phosphorus < 8:
        recommendations.append({
            'type': 'warning',
            'title': 'Low Phosphorus Levels',
            'message': 'Phosphorus is crucial for root development and energy transfer.',
            'priority': 'medium',
            'actions': [
                'Apply rock phosphate or bone meal',
                'Use mycorrhizal fungi inoculants',
                'Maintain optimal pH for phosphorus availability',
                'Consider foliar phosphorus sprays'
            ]
        })
    
    if potassium < 40:
        recommendations.append({
            'type': 'warning',
            'title': 'Low Potassium Levels',
            'message': 'Potassium is essential for water regulation and disease resistance.',
            'priority': 'medium',
            'actions': [
                'Apply potassium sulfate or kelp meal',
                'Use wood ash (if pH allows)',
                'Add compost rich in potassium',
                'Monitor for deficiency symptoms'
            ]
        })
    
    # Temperature Recommendations
    if temperature < 10:
        recommendations.append({
            'type': 'info',
            'title': 'Cool Soil Conditions',
            'message': 'Cool soil temperatures may slow nutrient uptake and microbial activity.',
            'priority': 'low',
            'actions': [
                'Use black plastic mulch to warm soil',
                'Plant cold-tolerant varieties',
                'Delay planting until soil warms',
                'Consider season extension tools'
            ]
        })
    elif temperature > 30:
        recommendations.append({
            'type': 'warning',
            'title': 'High Soil Temperature',
            'message': 'High soil temperatures can stress plants and reduce microbial activity.',
            'priority': 'medium',
            'actions': [
                'Apply organic mulch for cooling',
                'Increase irrigation frequency',
                'Plant shade-tolerant varieties',
                'Consider drought-resistant crops'
            ]
        })
    
    # General Recommendations
    if len(recommendations) == 0:
        recommendations.append({
            'type': 'success',
            'title': 'Optimal Soil Conditions',
            'message': 'Your soil conditions are in excellent range for most crops.',
            'priority': 'low',
            'actions': [
                'Continue current management practices',
                'Monitor soil health quarterly',
                'Keep detailed records of inputs and yields',
                'Consider soil testing annually'
            ]
        })
    
    return recommendations

@app.route('/')
def index():
    return render_template('index.html')

@app.route('/dashboard')
def dashboard():
    return render_template('dashboard.html')

@app.route('/about')
def about():
    return render_template('about.html')

@app.route('/contact')
def contact():
    return render_template('contact.html')

@app.route('/analytics')
def analytics():
    return render_template('analytics.html')

@app.route('/recommendations')
def recommendations():
    return render_template('recommendations.html')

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
    nitrogen = float(request.args.get('nitrogen', 45))
    phosphorus = float(request.args.get('phosphorus', 28))
    potassium = float(request.args.get('potassium', 180))
    temperature = float(request.args.get('temperature', 22))
    
    # Generate enhanced recommendations
    recommendations = generate_enhanced_recommendations(health_score, diversity, moisture, ph, nitrogen, phosphorus, potassium, temperature)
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

@app.route('/api/ncbi/microbiome')
def get_ncbi_microbiome_data():
    """Get simulated NCBI 16S rRNA microbiome data"""
    ncbi_data = generate_ncbi_microbiome_data()
    return jsonify(ncbi_data)

@app.route('/api/recommendations/enhanced')
def get_enhanced_recommendations():
    """Get enhanced recommendations with NCBI microbiome insights"""
    # Get parameters from query string or use defaults
    health_score = float(request.args.get('health_score', 0.75))
    diversity = float(request.args.get('diversity', 6.5))
    moisture = float(request.args.get('moisture', 30))
    ph = float(request.args.get('ph', 6.8))
    nitrogen = float(request.args.get('nitrogen', 45))
    phosphorus = float(request.args.get('phosphorus', 28))
    potassium = float(request.args.get('potassium', 180))
    temperature = float(request.args.get('temperature', 22))
    
    # Generate enhanced recommendations
    recommendations = generate_enhanced_recommendations(health_score, diversity, moisture, ph, nitrogen, phosphorus, potassium, temperature)
    
    # Add NCBI microbiome insights
    ncbi_data = generate_ncbi_microbiome_data()
    
    # Add microbiome-specific recommendations
    if ncbi_data['diversity_index'] < 6.0:
        recommendations.append({
            'type': 'warning',
            'title': 'Microbiome Diversity Concern',
            'message': f'NCBI 16S rRNA analysis shows low microbial diversity (Shannon index: {ncbi_data["diversity_index"]:,.2f}).',
            'priority': 'medium',
            'actions': [
                'Incorporate diverse organic amendments',
                'Introduce beneficial microbial inoculants',
                'Reduce use of broad-spectrum pesticides',
                'Plant diverse cover crop mixtures'
            ]
        })
    
    # Check for pathogenic bacteria
    if len(ncbi_data['pathogenic_genera']) > 0:
        pathogen_list = ', '.join([p['name'] for p in ncbi_data['pathogenic_genera']])
        recommendations.append({
            'type': 'critical',
            'title': 'Pathogenic Bacteria Detected',
            'message': f'NCBI analysis detected potential pathogenic bacteria: {pathogen_list}.',
            'priority': 'high',
            'actions': [
                'Implement crop rotation practices',
                'Apply beneficial microbial inoculants',
                'Improve soil drainage',
                'Consider biological control agents'
            ]
        })
    
    return jsonify({
        'recommendations': recommendations,
        'microbiome_data': ncbi_data
    })

if __name__ == '__main__':
    app.run(debug=True, host='0.0.0.0', port=5000)