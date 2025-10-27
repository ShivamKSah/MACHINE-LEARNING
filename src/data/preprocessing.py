"""
Data preprocessing utilities for Soil Microbiome Health Prediction system
"""
import pandas as pd
import numpy as np
from sklearn.preprocessing import StandardScaler, MinMaxScaler
from sklearn.decomposition import PCA
import json
from typing import Dict, List, Tuple, Any


class SensorDataPreprocessor:
    """
    Preprocessing pipeline for IoT sensor data
    """
    
    def __init__(self):
        self.scalers = {}
        
    def fit_transform(self, sensor_data: pd.DataFrame) -> pd.DataFrame:
        """
        Fit scalers and transform sensor data
        
        Args:
            sensor_data (pd.DataFrame): DataFrame with sensor readings
            
        Returns:
            pd.DataFrame: Normalized sensor data
        """
        normalized_data = sensor_data.copy()
        
        # Define normalization strategies for different sensor types
        standard_features = ['temperature', 'ph', 'ec']
        minmax_features = ['moisture', 'nitrogen', 'phosphorus', 'potassium']
        
        # Standard normalization for continuous variables
        for feature in standard_features:
            if feature in normalized_data.columns:
                scaler = StandardScaler()
                normalized_data[feature] = scaler.fit_transform(
                    normalized_data[feature].values.reshape(-1, 1)
                ).flatten()
                self.scalers[feature] = scaler
                
        # Min-Max scaling for bounded variables
        for feature in minmax_features:
            if feature in normalized_data.columns:
                scaler = MinMaxScaler()
                normalized_data[feature] = scaler.fit_transform(
                    normalized_data[feature].values.reshape(-1, 1)
                ).flatten()
                self.scalers[feature] = scaler
                
        return normalized_data
    
    def transform(self, sensor_data: pd.DataFrame) -> pd.DataFrame:
        """
        Transform sensor data using fitted scalers
        
        Args:
            sensor_data (pd.DataFrame): DataFrame with sensor readings
            
        Returns:
            pd.DataFrame: Normalized sensor data
        """
        normalized_data = sensor_data.copy()
        
        for feature, scaler in self.scalers.items():
            if feature in normalized_data.columns:
                normalized_data[feature] = scaler.transform(
                    normalized_data[feature].values.reshape(-1, 1)
                ).flatten()
                
        return normalized_data


class MicrobiomeDataProcessor:
    """
    Processing pipeline for microbiome data
    """
    
    def __init__(self, n_components: int = 50):
        self.n_components = n_components
        self.pca = PCA(n_components=n_components)
        self.feature_names = None
        
    def fit_transform(self, otu_table: np.ndarray) -> Tuple[np.ndarray, Dict[str, np.ndarray]]:
        """
        Fit PCA and transform OTU table, calculate diversity indices
        
        Args:
            otu_table (np.ndarray): OTU abundance table (samples x OTUs)
            
        Returns:
            tuple: (reduced_data, diversity_indices)
        """
        # Convert to relative abundance
        relative_abundance = otu_table / otu_table.sum(axis=1, keepdims=True)
        
        # Apply PCA for dimensionality reduction
        reduced_data = self.pca.fit_transform(relative_abundance)
        
        # Store feature names
        self.feature_names = [f"PC{i+1}" for i in range(self.n_components)]
        
        # Calculate diversity indices
        diversity_indices = self.calculate_diversity(otu_table)
        
        return reduced_data, diversity_indices
    
    def transform(self, otu_table: np.ndarray) -> np.ndarray:
        """
        Transform OTU table using fitted PCA
        
        Args:
            otu_table (np.ndarray): OTU abundance table (samples x OTUs)
            
        Returns:
            np.ndarray: Reduced dimensionality data
        """
        if self.pca is None:
            raise ValueError("Must fit transformer before transforming")
            
        # Convert to relative abundance
        relative_abundance = otu_table / otu_table.sum(axis=1, keepdims=True)
        
        return self.pca.transform(relative_abundance)
    
    def calculate_diversity(self, otu_table: np.ndarray) -> Dict[str, np.ndarray]:
        """
        Calculate alpha diversity indices from OTU table
        
        Args:
            otu_table (np.ndarray): OTU abundance table (samples x OTUs)
            
        Returns:
            dict: Diversity indices (shannon, simpson, richness)
        """
        # Convert to relative abundance
        relative_abundances = otu_table / otu_table.sum(axis=1, keepdims=True)
        
        # Shannon diversity index
        shannon = -np.sum(relative_abundances * np.log(relative_abundances + 1e-10), axis=1)
        
        # Simpson diversity index
        simpson = 1 - np.sum(relative_abundances**2, axis=1)
        
        # Richness (number of OTUs present)
        richness = np.sum(otu_table > 0, axis=1)
        
        return {
            'shannon': shannon,
            'simpson': simpson,
            'richness': richness
        }


class DataFusionPipeline:
    """
    Pipeline for fusing sensor and microbiome data
    """
    
    def __init__(self, sequence_length: int = 24):
        self.sequence_length = sequence_length
        
    def create_sequences(self, 
                        sensor_data: pd.DataFrame, 
                        microbiome_data: np.ndarray,
                        diversity_indices: Dict[str, np.ndarray]) -> Tuple[np.ndarray, np.ndarray, np.ndarray]:
        """
        Create time-series sequences for model training
        
        Args:
            sensor_data (pd.DataFrame): Time-indexed sensor data
            microbiome_data (np.ndarray): PCA-reduced microbiome features
            diversity_indices (dict): Calculated diversity indices
            
        Returns:
            tuple: (sensor_sequences, microbiome_sequences, targets)
        """
        # Ensure data is sorted by time
        sensor_data = sensor_data.sort_index()
        
        # Create sequences
        sensor_sequences = []
        microbiome_sequences = []
        targets = []
        
        # Get the minimum length to avoid index errors
        min_length = min(len(sensor_data), len(microbiome_data), len(diversity_indices['shannon']))
        
        for i in range(self.sequence_length, min_length):
            # Sensor sequence (last N time points)
            sensor_seq = sensor_data.iloc[i-self.sequence_length:i][[
                'moisture', 'temperature', 'ph', 'ec', 'nitrogen', 'phosphorus', 'potassium'
            ]].values
            sensor_sequences.append(sensor_seq)
            
            # Microbiome sequence (using the same time point for simplicity)
            # In practice, this would be more complex
            microbiome_seq = np.tile(microbiome_data[i], (self.sequence_length, 1))
            microbiome_sequences.append(microbiome_seq)
            
            # Target variables (current time point)
            target = np.array([
                diversity_indices['shannon'][i],
                0.5,  # Placeholder for health score
                1, 0, 0  # Placeholder for productivity (one-hot encoded)
            ])
            targets.append(target)
            
        return (
            np.array(sensor_sequences),
            np.array(microbiome_sequences),
            np.array(targets)
        )


def load_sample_data() -> Tuple[pd.DataFrame, np.ndarray]:
    """
    Load sample sensor and microbiome data for testing
    
    Returns:
        tuple: (sensor_data, otu_table)
    """
    # Create sample sensor data
    dates = pd.date_range('2023-01-01', periods=100, freq='H')
    sensor_data = pd.DataFrame({
        'timestamp': dates,
        'moisture': np.random.uniform(20, 40, 100),
        'temperature': np.random.uniform(15, 30, 100),
        'ph': np.random.uniform(6.0, 7.5, 100),
        'ec': np.random.uniform(0.5, 2.0, 100),
        'nitrogen': np.random.uniform(20, 60, 100),
        'phosphorus': np.random.uniform(10, 30, 100),
        'potassium': np.random.uniform(150, 250, 100)
    }).set_index('timestamp')
    
    # Create sample OTU table
    otu_table = np.random.poisson(lam=50, size=(100, 1000))
    
    return sensor_data, otu_table


if __name__ == "__main__":
    # Example usage
    print("Testing Data Preprocessing Pipeline...")
    
    # Load sample data
    sensor_data, otu_table = load_sample_data()
    print(f"Loaded sensor data shape: {sensor_data.shape}")
    print(f"Loaded OTU table shape: {otu_table.shape}")
    
    # Preprocess sensor data
    sensor_preprocessor = SensorDataPreprocessor()
    normalized_sensor_data = sensor_preprocessor.fit_transform(sensor_data)
    print(f"Normalized sensor data shape: {normalized_sensor_data.shape}")
    
    # Process microbiome data
    microbiome_processor = MicrobiomeDataProcessor(n_components=50)
    reduced_microbiome, diversity_indices = microbiome_processor.fit_transform(otu_table)
    print(f"Reduced microbiome data shape: {reduced_microbiome.shape}")
    print(f"Diversity indices calculated: {list(diversity_indices.keys())}")
    
    # Create sequences for model training
    fusion_pipeline = DataFusionPipeline(sequence_length=24)
    sensor_seq, microbiome_seq, targets = fusion_pipeline.create_sequences(
        normalized_sensor_data, reduced_microbiome, diversity_indices
    )
    print(f"Sensor sequences shape: {sensor_seq.shape}")
    print(f"Microbiome sequences shape: {microbiome_seq.shape}")
    print(f"Targets shape: {targets.shape}")