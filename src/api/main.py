"""
FastAPI application for Soil Microbiome Health Prediction
"""
from fastapi import FastAPI, HTTPException
from pydantic import BaseModel
import numpy as np
import tensorflow as tf
from typing import List, Dict, Optional
import json
import os

# Import our model and preprocessing modules
from src.models.soil_health_model import SoilHealthPredictor
from src.data.preprocessing import SensorDataPreprocessor

# Initialize FastAPI app
app = FastAPI(
    title="Soil Microbiome Health Prediction API",
    description="API for predicting soil health metrics using IoT sensor data and microbiome analysis",
    version="1.0.0"
)

# Global variables for model and preprocessor
model = None
preprocessor = None


class SensorReading(BaseModel):
    """Schema for individual sensor readings"""
    timestamp: str
    moisture: float
    temperature: float
    ph: float
    ec: float
    nitrogen: float
    phosphorus: float
    potassium: float


class SensorDataBatch(BaseModel):
    """Schema for batch of sensor readings"""
    sensor_id: str
    field_id: str
    readings: List[SensorReading]


class MicrobiomeData(BaseModel):
    """Schema for microbiome data"""
    sample_id: str
    diversity_shannon: float
    diversity_simpson: float
    richness: int
    pca_components: List[float]


class PredictionRequest(BaseModel):
    """Schema for prediction request"""
    sensor_data: SensorDataBatch
    microbiome_data: MicrobiomeData


class PredictionResponse(BaseModel):
    """Schema for prediction response"""
    diversity_index: float
    health_score: float
    productivity_potential: List[float]
    confidence_intervals: Optional[Dict[str, List[float]]]
    recommendations: Optional[List[str]]


@app.on_event("startup")
async def load_model():
    """Load the trained model on startup"""
    global model, preprocessor
    
    try:
        # Initialize model
        model = SoilHealthPredictor()
        
        # For demonstration, we'll create a dummy model
        # In production, you would load a trained model:
        # model = tf.keras.models.load_model('path/to/trained/model')
        
        # Initialize preprocessor
        preprocessor = SensorDataPreprocessor()
        
        print("Model loaded successfully")
    except Exception as e:
        print(f"Error loading model: {e}")
        # Create a simple dummy model for demonstration
        model = SoilHealthPredictor()
        preprocessor = SensorDataPreprocessor()


@app.get("/")
async def root():
    """Root endpoint"""
    return {
        "message": "Soil Microbiome Health Prediction API", 
        "version": "1.0.0",
        "status": "operational"
    }


@app.get("/health")
async def health_check():
    """Health check endpoint"""
    return {"status": "healthy", "model_loaded": model is not None}


@app.post("/predict", response_model=PredictionResponse)
async def predict_soil_health(request: PredictionRequest):
    """
    Predict soil health metrics based on sensor and microbiome data
    
    Args:
        request (PredictionRequest): Sensor and microbiome data
        
    Returns:
        PredictionResponse: Predicted soil health metrics
    """
    try:
        # Convert sensor data to numpy array
        sensor_values = []
        for reading in request.sensor_data.readings:
            sensor_values.append([
                reading.moisture,
                reading.temperature,
                reading.ph,
                reading.ec,
                reading.nitrogen,
                reading.phosphorus,
                reading.potassium
            ])
        
        # Convert to numpy array and reshape for model input
        sensor_array = np.array(sensor_values)
        
        # For demonstration, we'll use the last 24 readings
        if len(sensor_array) > 24:
            sensor_array = sensor_array[-24:]
        elif len(sensor_array) < 24:
            # Pad with zeros if less than 24 readings
            padding = np.zeros((24 - len(sensor_array), 7))
            sensor_array = np.vstack([padding, sensor_array])
        
        # Reshape for model input (batch_size, sequence_length, features)
        sensor_input = sensor_array.reshape(1, 24, 7)
        
        # Process microbiome data
        microbiome_input = np.array(request.microbiome_data.pca_components).reshape(1, 24, 50)
        
        # Make prediction
        predictions = model([sensor_input, microbiome_input])
        
        # Extract predictions
        diversity = float(predictions['diversity'].numpy()[0][0])
        health_score = float(predictions['health'].numpy()[0][0])
        productivity = predictions['productivity'].numpy()[0].tolist()
        
        # Generate sample recommendations
        recommendations = generate_recommendations(
            diversity, health_score, request.sensor_data.readings[-1]
        )
        
        return PredictionResponse(
            diversity_index=diversity,
            health_score=health_score,
            productivity_potential=productivity,
            confidence_intervals={
                "diversity": [diversity - 0.1, diversity + 0.1],
                "health": [max(0, health_score - 0.05), min(1, health_score + 0.05)]
            },
            recommendations=recommendations
        )
        
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Prediction error: {str(e)}")


def generate_recommendations(diversity: float, health_score: float, latest_reading: SensorReading) -> List[str]:
    """
    Generate farming recommendations based on predictions
    
    Args:
        diversity (float): Predicted microbial diversity
        health_score (float): Predicted soil health score
        latest_reading (SensorReading): Most recent sensor reading
        
    Returns:
        List[str]: List of recommendations
    """
    recommendations = []
    
    # Diversity-based recommendations
    if diversity < 5.0:
        recommendations.append("Consider adding organic matter to increase microbial diversity")
        recommendations.append("Plant cover crops during off-season to support soil biology")
    
    # Health score-based recommendations
    if health_score < 0.6:
        recommendations.append("Soil health is below optimal levels - consider soil testing")
        recommendations.append("Reduce chemical inputs and increase organic amendments")
    
    # Sensor-based recommendations
    if latest_reading.moisture < 25:
        recommendations.append("Increase irrigation to maintain optimal soil moisture")
    elif latest_reading.moisture > 35:
        recommendations.append("Reduce irrigation to prevent waterlogging")
    
    if latest_reading.ph < 6.0:
        recommendations.append("Apply lime to raise soil pH to optimal range")
    elif latest_reading.ph > 7.5:
        recommendations.append("Apply sulfur to lower soil pH to optimal range")
    
    # Default recommendations if none generated
    if not recommendations:
        recommendations.append("Continue current management practices")
        recommendations.append("Monitor soil health regularly for early changes")
    
    return recommendations


@app.get("/model/info")
async def get_model_info():
    """Get information about the loaded model"""
    if model is None:
        raise HTTPException(status_code=500, detail="Model not loaded")
    
    return {
        "model_type": "Hybrid CNN-BiLSTM",
        "input_shapes": {
            "sensor_data": "(batch_size, 24, 7)",
            "microbiome_data": "(batch_size, 24, 50)"
        },
        "output_metrics": ["diversity_index", "health_score", "productivity_potential"],
        "version": "1.0.0"
    }


if __name__ == "__main__":
    import uvicorn
    
    # Run the API server
    uvicorn.run(
        "src.api.main:app",
        host="0.0.0.0",
        port=8000,
        reload=True,
        log_level="info"
    )