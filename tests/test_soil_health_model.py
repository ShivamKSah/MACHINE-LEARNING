"""
Unit tests for the Soil Health Prediction Model
"""
import pytest
import numpy as np
import tensorflow as tf
from src.models.soil_health_model import SoilHealthPredictor, create_sample_data, compile_model


class TestSoilHealthPredictor:
    """Test suite for the SoilHealthPredictor model"""
    
    def test_model_initialization(self):
        """Test that the model initializes correctly"""
        model = SoilHealthPredictor()
        assert model is not None
        assert hasattr(model, 'sensor_conv1')
        assert hasattr(model, 'microbiome_lstm1')
        assert hasattr(model, 'diversity_head')
        assert hasattr(model, 'health_head')
        assert hasattr(model, 'productivity_head')
    
    def test_model_forward_pass(self):
        """Test that the model can perform a forward pass"""
        model = SoilHealthPredictor()
        
        # Create sample data
        batch_size = 4
        sequence_length = 24
        sensor_features = 7
        microbiome_features = 50
        
        sensor_data = np.random.rand(batch_size, sequence_length, sensor_features)
        microbiome_data = np.random.rand(batch_size, sequence_length, microbiome_features)
        
        # Test forward pass
        predictions = model([sensor_data, microbiome_data])
        
        # Check output shapes
        assert predictions['diversity'].shape == (batch_size, 1)
        assert predictions['health'].shape == (batch_size, 1)
        assert predictions['productivity'].shape == (batch_size, 3)
        
        # Check output ranges
        assert np.all(predictions['diversity'].numpy() >= -100)  # Arbitrary lower bound
        assert np.all(predictions['diversity'].numpy() <= 100)   # Arbitrary upper bound
        assert np.all(predictions['health'].numpy() >= 0)
        assert np.all(predictions['health'].numpy() <= 1)
        assert np.all(predictions['productivity'].numpy() >= 0)
        assert np.all(predictions['productivity'].numpy() <= 1)
        assert np.allclose(np.sum(predictions['productivity'].numpy(), axis=1), 1.0, atol=1e-6)
    
    def test_model_compilation(self):
        """Test that the model compiles correctly"""
        model = SoilHealthPredictor()
        compiled_model = compile_model(model)
        
        assert compiled_model.optimizer is not None
        assert 'diversity' in compiled_model.loss
        assert 'health' in compiled_model.loss
        assert 'productivity' in compiled_model.loss
    
    def test_sample_data_creation(self):
        """Test that sample data is created correctly"""
        batch_size = 8
        sequence_length = 24
        sensor_features = 7
        microbiome_features = 50
        
        (sensor_data, microbiome_data), targets = create_sample_data(
            batch_size, sequence_length, sensor_features, microbiome_features
        )
        
        # Check shapes
        assert sensor_data.shape == (batch_size, sequence_length, sensor_features)
        assert microbiome_data.shape == (batch_size, sequence_length, microbiome_features)
        assert targets['diversity'].shape == (batch_size, 1)
        assert targets['health'].shape == (batch_size, 1)
        assert targets['productivity'].shape == (batch_size, 3)
        
        # Check value ranges
        assert np.all(sensor_data >= 0) and np.all(sensor_data <= 1)
        assert np.all(microbiome_data >= 0) and np.all(microbiome_data <= 1)
        assert np.all(targets['diversity'] >= 0) and np.all(targets['diversity'] <= 1)
        assert np.all(targets['health'] >= 0) and np.all(targets['health'] <= 1)
        assert np.all(targets['productivity'] >= 0) and np.all(targets['productivity'] <= 1)
        assert np.allclose(np.sum(targets['productivity'], axis=1), 1.0, atol=1e-6)


if __name__ == "__main__":
    pytest.main([__file__])