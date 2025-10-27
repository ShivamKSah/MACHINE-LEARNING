"""
Soil Microbiome Health Prediction Model
Hybrid CNN-BiLSTM architecture for predicting soil health metrics
"""
import tensorflow as tf
from tensorflow.keras.layers import *
from tensorflow.keras.models import Model
import numpy as np


class SoilHealthPredictor(tf.keras.Model):
    """
    Hybrid deep learning model for soil health prediction
    Combines CNN for spatial feature extraction with BiLSTM for temporal processing
    """
    
    def __init__(self, sensor_features=7, microbiome_features=50, sequence_length=24):
        """
        Initialize the soil health prediction model
        
        Args:
            sensor_features (int): Number of sensor features (moisture, temp, pH, etc.)
            microbiome_features (int): Number of microbiome features (PCA components)
            sequence_length (int): Length of time sequence for temporal processing
        """
        super().__init__()
        self.sensor_features = sensor_features
        self.microbiome_features = microbiome_features
        self.sequence_length = sequence_length
        
        # CNN for spatial feature extraction from sensor data
        self.sensor_conv1 = Conv1D(32, 3, activation='relu', padding='same')
        self.sensor_conv2 = Conv1D(64, 3, activation='relu', padding='same')
        self.sensor_pool = GlobalMaxPooling1D()
        
        # BiLSTM for temporal processing of microbiome data
        self.microbiome_lstm1 = Bidirectional(LSTM(128, return_sequences=True))
        self.dropout1 = Dropout(0.3)
        self.microbiome_lstm2 = Bidirectional(LSTM(64, return_sequences=False))
        self.dropout2 = Dropout(0.3)
        
        # Attention mechanism
        self.attention = Attention()
        
        # Dense layers for feature combination
        self.combined_dense1 = Dense(128, activation='relu')
        self.combined_dense2 = Dense(64, activation='relu')
        self.combined_dropout = Dropout(0.2)
        
        # Multi-task output heads
        self.diversity_head = Dense(1, activation='linear', name='diversity')
        self.health_head = Dense(1, activation='sigmoid', name='health')
        self.productivity_head = Dense(3, activation='softmax', name='productivity')
        
    def call(self, inputs):
        """
        Forward pass through the model
        
        Args:
            inputs: Tuple of (sensor_data, microbiome_data)
                   sensor_data: shape (batch_size, sequence_length, sensor_features)
                   microbiome_data: shape (batch_size, sequence_length, microbiome_features)
                   
        Returns:
            dict: Predictions for diversity, health, and productivity
        """
        sensor_data, microbiome_data = inputs
        
        # Process sensor data with CNN
        sensor_x = self.sensor_conv1(sensor_data)
        sensor_x = self.sensor_conv2(sensor_x)
        sensor_features = self.sensor_pool(sensor_x)
        
        # Process temporal sequences with BiLSTM
        microbe_x = self.microbiome_lstm1(microbiome_data)
        microbe_x = self.dropout1(microbe_x)
        temporal_features = self.microbiome_lstm2(microbe_x)
        temporal_features = self.dropout2(temporal_features)
        
        # Apply attention
        attended_features = self.attention([temporal_features, temporal_features])
        
        # Combine features
        combined = Concatenate()([sensor_features, attended_features])
        combined = self.combined_dense1(combined)
        combined = self.combined_dense2(combined)
        combined = self.combined_dropout(combined)
        
        # Multi-task predictions
        diversity = self.diversity_head(combined)
        health = self.health_head(combined)
        productivity = self.productivity_head(combined)
        
        return {
            'diversity': diversity,
            'health': health,
            'productivity': productivity
        }


def create_sample_data(batch_size=32, sequence_length=24, sensor_features=7, microbiome_features=50):
    """
    Create sample data for testing the model
    
    Returns:
        tuple: (sensor_data, microbiome_data, targets)
    """
    # Sensor data (batch_size, sequence_length, sensor_features)
    sensor_data = np.random.rand(batch_size, sequence_length, sensor_features)
    
    # Microbiome data (batch_size, sequence_length, microbiome_features)
    microbiome_data = np.random.rand(batch_size, sequence_length, microbiome_features)
    
    # Targets
    targets = {
        'diversity': np.random.rand(batch_size, 1),
        'health': np.random.rand(batch_size, 1),
        'productivity': np.random.rand(batch_size, 3)
    }
    
    return (sensor_data, microbiome_data), targets


def compile_model(model):
    """
    Compile the soil health prediction model with appropriate loss functions
    
    Args:
        model (SoilHealthPredictor): The model to compile
    """
    model.compile(
        optimizer=tf.keras.optimizers.Adam(learning_rate=0.001),
        loss={
            'diversity': 'mse',
            'health': 'mae',
            'productivity': 'categorical_crossentropy'
        },
        metrics={
            'diversity': ['mae', 'mse'],
            'health': ['mae', 'mse'],
            'productivity': ['accuracy']
        },
        loss_weights={
            'diversity': 1.0,
            'health': 1.0,
            'productivity': 0.5
        }
    )
    return model


if __name__ == "__main__":
    # Example usage
    print("Creating Soil Health Prediction Model...")
    
    # Initialize model
    model = SoilHealthPredictor()
    
    # Compile model
    model = compile_model(model)
    
    # Create sample data
    (sensor_data, microbiome_data), targets = create_sample_data()
    
    # Test forward pass
    predictions = model([sensor_data, microbiome_data])
    
    print(f"Model input shapes:")
    print(f"  Sensor data: {sensor_data.shape}")
    print(f"  Microbiome data: {microbiome_data.shape}")
    
    print(f"Model output shapes:")
    print(f"  Diversity: {predictions['diversity'].shape}")
    print(f"  Health: {predictions['health'].shape}")
    print(f"  Productivity: {predictions['productivity'].shape}")
    
    # Test model summary
    print("\nModel Summary:")
    model.summary()