# Soil Microbiome Health Prediction - Model Documentation

## 1. Overview

The core of the Soil Microbiome Health Prediction system is a hybrid deep learning model that combines Convolutional Neural Networks (CNNs) for spatial feature extraction with Bidirectional Long Short-Term Memory (BiLSTM) networks for temporal pattern recognition. This document details the model architecture, training process, evaluation metrics, and deployment strategies.

## 2. Model Architecture

### 2.1 Hybrid CNN-BiLSTM Architecture

The model architecture is designed to process both spatial and temporal aspects of soil data:

1. **CNN Encoder**: Extracts spatial features from multi-sensor inputs
2. **BiLSTM Processor**: Captures temporal dependencies in time-series data
3. **Attention Mechanism**: Focuses on relevant time steps and features
4. **Multi-task Heads**: Separate outputs for different prediction targets

```python
import tensorflow as tf
from tensorflow.keras.layers import *
from tensorflow.keras.models import Model

class SoilHealthPredictor(tf.keras.Model):
    def __init__(self, sensor_features, microbiome_features, sequence_length):
        super().__init__()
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
        # inputs shape: (batch_size, sequence_length, features)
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
```

### 2.2 Transformer-Based Alternative Architecture

For scenarios requiring more complex temporal relationships, we also implement a Transformer-based model:

```python
class SoilHealthTransformer(tf.keras.Model):
    def __init__(self, sensor_features, microbiome_features, sequence_length, d_model=128):
        super().__init__()
        self.d_model = d_model
        self.sequence_length = sequence_length
        
        # Embedding layers
        self.sensor_embedding = Dense(d_model)
        self.microbiome_embedding = Dense(d_model)
        
        # Positional encoding
        self.pos_encoding = self.positional_encoding(sequence_length, d_model)
        
        # Transformer encoder layers
        self.transformer_layer1 = TransformerEncoderLayer(d_model, num_heads=8, dff=512)
        self.transformer_layer2 = TransformerEncoderLayer(d_model, num_heads=8, dff=512)
        
        # Global attention pooling
        self.attention_pool = GlobalAveragePooling1D()
        
        # Multi-task output heads
        self.diversity_head = Dense(1, activation='linear', name='diversity')
        self.health_head = Dense(1, activation='sigmoid', name='health')
        self.productivity_head = Dense(3, activation='softmax', name='productivity')
        
    def positional_encoding(self, position, d_model):
        angle_rads = self.get_angles(
            np.arange(position)[:, np.newaxis],
            np.arange(d_model)[np.newaxis, :],
            d_model
        )
        
        # Apply sin to even indices
        angle_rads[:, 0::2] = np.sin(angle_rads[:, 0::2])
        
        # Apply cos to odd indices
        angle_rads[:, 1::2] = np.cos(angle_rads[:, 1::2])
        
        pos_encoding = angle_rads[np.newaxis, ...]
        
        return tf.cast(pos_encoding, dtype=tf.float32)
        
    def get_angles(self, pos, i, d_model):
        angle_rates = 1 / np.power(10000, (2 * (i//2)) / np.float32(d_model))
        return pos * angle_rates
        
    def call(self, inputs):
        sensor_data, microbiome_data = inputs
        
        # Embed inputs
        sensor_embed = self.sensor_embedding(sensor_data)
        microbiome_embed = self.microbiome_embedding(microbiome_data)
        
        # Add positional encoding
        seq_len = tf.shape(sensor_embed)[1]
        sensor_embed *= tf.math.sqrt(tf.cast(self.d_model, tf.float32))
        sensor_embed += self.pos_encoding[:, :seq_len, :]
        
        microbiome_embed *= tf.math.sqrt(tf.cast(self.d_model, tf.float32))
        microbiome_embed += self.pos_encoding[:, :seq_len, :]
        
        # Process with transformer layers
        sensor_features = self.transformer_layer1(sensor_embed)
        sensor_features = self.transformer_layer2(sensor_features)
        
        microbiome_features = self.transformer_layer1(microbiome_embed)
        microbiome_features = self.transformer_layer2(microbiome_features)
        
        # Pool features
        sensor_pooled = self.attention_pool(sensor_features)
        microbiome_pooled = self.attention_pool(microbiome_features)
        
        # Combine features
        combined = Concatenate()([sensor_pooled, microbiome_pooled])
        
        # Multi-task predictions
        diversity = self.diversity_head(combined)
        health = self.health_head(combined)
        productivity = self.productivity_head(combined)
        
        return {
            'diversity': diversity,
            'health': health,
            'productivity': productivity
        }
```

## 3. Data Preprocessing

### 3.1 Sensor Data Normalization

```python
import numpy as np
from sklearn.preprocessing import StandardScaler, MinMaxScaler

class SensorDataPreprocessor:
    def __init__(self):
        self.scalers = {}
        
    def fit_transform(self, sensor_data):
        """
        sensor_data: dict with keys as sensor types and values as numpy arrays
        """
        normalized_data = {}
        
        for sensor_type, data in sensor_data.items():
            if sensor_type in ['moisture', 'temperature', 'ph']:
                # Standard normalization for continuous variables
                scaler = StandardScaler()
                normalized_data[sensor_type] = scaler.fit_transform(data.reshape(-1, 1)).flatten()
                self.scalers[sensor_type] = scaler
            elif sensor_type in ['nitrogen', 'phosphorus', 'potassium']:
                # Min-Max scaling for nutrient levels
                scaler = MinMaxScaler()
                normalized_data[sensor_type] = scaler.fit_transform(data.reshape(-1, 1)).flatten()
                self.scalers[sensor_type] = scaler
            else:
                normalized_data[sensor_type] = data
                
        return normalized_data
    
    def transform(self, sensor_data):
        normalized_data = {}
        
        for sensor_type, data in sensor_data.items():
            if sensor_type in self.scalers:
                normalized_data[sensor_type] = self.scalers[sensor_type].transform(
                    data.reshape(-1, 1)
                ).flatten()
            else:
                normalized_data[sensor_type] = data
                
        return normalized_data
```

### 3.2 Microbiome Data Processing

```python
from sklearn.decomposition import PCA
from sklearn.manifold import TSNE

class MicrobiomeDataProcessor:
    def __init__(self, method='pca', n_components=50):
        self.method = method
        self.n_components = n_components
        self.reducer = None
        self.feature_names = None
        
    def fit_transform(self, otu_matrix, sample_metadata=None):
        """
        otu_matrix: numpy array of shape (n_samples, n_otus)
        sample_metadata: pandas DataFrame with sample metadata
        """
        if self.method == 'pca':
            self.reducer = PCA(n_components=self.n_components)
        elif self.method == 'tsne':
            self.reducer = TSNE(n_components=self.n_components, perplexity=30)
        else:
            raise ValueError("Method must be 'pca' or 'tsne'")
            
        reduced_data = self.reducer.fit_transform(otu_matrix)
        
        # Calculate diversity indices
        diversity_indices = self.calculate_diversity(otu_matrix)
        
        return reduced_data, diversity_indices
    
    def transform(self, otu_matrix):
        if self.reducer is None:
            raise ValueError("Must fit transformer before transforming")
            
        return self.reducer.transform(otu_matrix)
    
    def calculate_diversity(self, otu_matrix):
        """
        Calculate alpha diversity indices
        """
        # Normalize OTU matrix to relative abundances
        relative_abundances = otu_matrix / otu_matrix.sum(axis=1, keepdims=True)
        
        # Shannon diversity index
        shannon = -np.sum(relative_abundances * np.log(relative_abundances + 1e-10), axis=1)
        
        # Simpson diversity index
        simpson = 1 - np.sum(relative_abundances**2, axis=1)
        
        # Richness (number of OTUs present)
        richness = np.sum(otu_matrix > 0, axis=1)
        
        return {
            'shannon': shannon,
            'simpson': simpson,
            'richness': richness
        }
```

## 4. Training Pipeline

### 4.1 Model Training Script

```python
import tensorflow as tf
from tensorflow.keras.callbacks import EarlyStopping, ReduceLROnPlateau, ModelCheckpoint
import numpy as np

class SoilHealthTrainer:
    def __init__(self, model, learning_rate=0.001):
        self.model = model
        self.learning_rate = learning_rate
        self.history = None
        
        # Compile model
        self.model.compile(
            optimizer=tf.keras.optimizers.Adam(learning_rate=self.learning_rate),
            loss={
                'diversity': 'mse',
                'health': 'mae',
                'productivity': 'categorical_crossentropy'
            },
            metrics={
                'diversity': ['mae', 'mse'],
                'health': ['mae', 'mse'],
                'productivity': ['accuracy', 'categorical_crossentropy']
            },
            loss_weights={
                'diversity': 1.0,
                'health': 1.0,
                'productivity': 0.5
            }
        )
        
    def train(self, X_train, y_train, X_val, y_val, epochs=100, batch_size=64):
        """
        X_train: tuple of (sensor_data, microbiome_data)
        y_train: dict with keys 'diversity', 'health', 'productivity'
        """
        # Define callbacks
        callbacks = [
            EarlyStopping(
                monitor='val_loss',
                patience=15,
                restore_best_weights=True,
                verbose=1
            ),
            ReduceLROnPlateau(
                monitor='val_loss',
                factor=0.5,
                patience=10,
                min_lr=1e-7,
                verbose=1
            ),
            ModelCheckpoint(
                filepath='best_soil_health_model.h5',
                monitor='val_loss',
                save_best_only=True,
                verbose=1
            )
        ]
        
        # Train model
        self.history = self.model.fit(
            X_train, y_train,
            validation_data=(X_val, y_val),
            epochs=epochs,
            batch_size=batch_size,
            callbacks=callbacks,
            verbose=1
        )
        
        return self.history
    
    def evaluate(self, X_test, y_test):
        """
        Evaluate model performance
        """
        results = self.model.evaluate(X_test, y_test, verbose=1)
        
        # Get predictions
        predictions = self.model.predict(X_test)
        
        # Calculate additional metrics
        metrics = {}
        
        # Diversity prediction metrics
        diversity_mae = np.mean(np.abs(predictions['diversity'].flatten() - y_test['diversity']))
        diversity_mse = np.mean((predictions['diversity'].flatten() - y_test['diversity'])**2)
        diversity_r2 = 1 - (np.sum((y_test['diversity'] - predictions['diversity'].flatten())**2) / 
                           np.sum((y_test['diversity'] - np.mean(y_test['diversity']))**2))
        
        metrics['diversity'] = {
            'mae': diversity_mae,
            'mse': diversity_mse,
            'r2': diversity_r2
        }
        
        # Health score metrics
        health_mae = np.mean(np.abs(predictions['health'].flatten() - y_test['health']))
        health_mse = np.mean((predictions['health'].flatten() - y_test['health'])**2)
        
        metrics['health'] = {
            'mae': health_mae,
            'mse': health_mse
        }
        
        # Productivity classification metrics
        productivity_accuracy = np.mean(
            np.argmax(predictions['productivity'], axis=1) == np.argmax(y_test['productivity'], axis=1)
        )
        
        metrics['productivity'] = {
            'accuracy': productivity_accuracy
        }
        
        return results, metrics, predictions
```

### 4.2 Cross-Validation Strategy

```python
from sklearn.model_selection import KFold, TimeSeriesSplit
import pandas as pd

class CrossValidator:
    def __init__(self, model_builder, n_splits=5):
        self.model_builder = model_builder
        self.n_splits = n_splits
        self.results = []
        
    def cross_validate(self, X, y, validation_type='kfold'):
        """
        Perform cross-validation
        X: tuple of (sensor_data, microbiome_data)
        y: dict with target variables
        validation_type: 'kfold' or 'timeseries'
        """
        if validation_type == 'kfold':
            splitter = KFold(n_splits=self.n_splits, shuffle=True, random_state=42)
        elif validation_type == 'timeseries':
            splitter = TimeSeriesSplit(n_splits=self.n_splits)
        else:
            raise ValueError("validation_type must be 'kfold' or 'timeseries'")
            
        fold_results = []
        
        for fold, (train_idx, val_idx) in enumerate(splitter.split(X[0])):
            print(f"Training fold {fold + 1}/{self.n_splits}")
            
            # Split data
            X_train = (X[0][train_idx], X[1][train_idx])
            X_val = (X[0][val_idx], X[1][val_idx])
            
            y_train = {key: value[train_idx] for key, value in y.items()}
            y_val = {key: value[val_idx] for key, value in y.items()}
            
            # Build and train model
            model = self.model_builder()
            trainer = SoilHealthTrainer(model)
            
            # Train model
            history = trainer.train(X_train, y_train, X_val, y_val, epochs=50)
            
            # Evaluate model
            _, metrics, _ = trainer.evaluate(X_val, y_val)
            
            fold_results.append(metrics)
            
        # Calculate average metrics across folds
        avg_metrics = self.calculate_average_metrics(fold_results)
        
        self.results = fold_results
        return avg_metrics
    
    def calculate_average_metrics(self, fold_results):
        """
        Calculate average metrics across all folds
        """
        avg_metrics = {}
        
        for key in fold_results[0].keys():
            avg_metrics[key] = {}
            for metric in fold_results[0][key].keys():
                values = [fold_result[key][metric] for fold_result in fold_results]
                avg_metrics[key][metric] = {
                    'mean': np.mean(values),
                    'std': np.std(values)
                }
                
        return avg_metrics
```

## 5. Model Evaluation

### 5.1 Performance Metrics

The model is evaluated using multiple metrics for each output:

#### Diversity Index Prediction
- **Mean Absolute Error (MAE)**: Measures average prediction error
- **Mean Squared Error (MSE)**: Penalizes larger errors more heavily
- **R-squared (R²)**: Proportion of variance explained by the model
- **Pearson Correlation**: Linear correlation between predicted and actual values

#### Soil Health Score
- **MAE**: Average absolute difference between predicted and actual scores
- **MSE**: Squared differences for sensitivity to outliers
- **Mean Absolute Percentage Error (MAPE)**: Relative error percentage

#### Crop Productivity Potential
- **Accuracy**: Overall correct classification rate
- **Precision/Recall**: Per-class performance metrics
- **F1-Score**: Harmonic mean of precision and recall
- **Confusion Matrix**: Detailed classification performance

### 5.2 Evaluation Results Template

```python
# Example evaluation results structure
evaluation_results = {
    'diversity': {
        'mae': 0.12,
        'mse': 0.021,
        'r2': 0.87,
        'pearson_correlation': 0.93
    },
    'health': {
        'mae': 0.045,
        'mse': 0.0032,
        'mape': 6.8
    },
    'productivity': {
        'accuracy': 0.89,
        'precision': {
            'low': 0.87,
            'medium': 0.91,
            'high': 0.88
        },
        'recall': {
            'low': 0.85,
            'medium': 0.93,
            'high': 0.89
        },
        'f1_score': {
            'low': 0.86,
            'medium': 0.92,
            'high': 0.88
        }
    },
    'computational': {
        'training_time': '2.3 hours',
        'inference_time': '45 ms per sample',
        'model_size': '127 MB'
    }
}
```

## 6. Explainable AI Integration

### 6.1 SHAP Implementation

```python
import shap
import numpy as np
import matplotlib.pyplot as plt

class XAIExplainer:
    def __init__(self, model, background_data):
        self.model = model
        self.background_data = background_data
        self.explainer = None
        
    def create_shap_explainer(self, explainer_type='deep'):
        """
        Create SHAP explainer
        explainer_type: 'deep' for DeepExplainer, 'kernel' for KernelExplainer
        """
        if explainer_type == 'deep':
            self.explainer = shap.DeepExplainer(self.model, self.background_data)
        elif explainer_type == 'kernel':
            # For kernel explainer, we need a function that returns predictions
            def model_predict(inputs):
                predictions = self.model(inputs)
                # Return concatenated predictions for multi-output
                return np.column_stack([
                    predictions['diversity'].numpy().flatten(),
                    predictions['health'].numpy().flatten()
                ])
            
            self.explainer = shap.KernelExplainer(
                model_predict, 
                self.background_data
            )
        else:
            raise ValueError("explainer_type must be 'deep' or 'kernel'")
            
    def explain_prediction(self, input_data, output_type='diversity'):
        """
        Explain a single prediction
        """
        if self.explainer is None:
            raise ValueError("Must create explainer first")
            
        # Get SHAP values
        shap_values = self.explainer.shap_values(input_data)
        
        # For multi-output models, select appropriate output
        if isinstance(shap_values, list):
            if output_type == 'diversity':
                shap_values = shap_values[0]  # First output
            elif output_type == 'health':
                shap_values = shap_values[1]  # Second output
            elif output_type == 'productivity':
                shap_values = shap_values[2]  # Third output
                
        # Create visualization
        feature_names = self.get_feature_names(input_data)
        
        shap.summary_plot(
            shap_values, 
            input_data, 
            feature_names=feature_names,
            show=False
        )
        
        plt.tight_layout()
        plt.savefig(f'shap_summary_{output_type}.png', dpi=300, bbox_inches='tight')
        plt.close()
        
        return shap_values
    
    def get_feature_names(self, input_data):
        """
        Generate feature names for explanation
        """
        sensor_features = [
            'moisture', 'temperature', 'ph', 'ec', 
            'nitrogen', 'phosphorus', 'potassium'
        ]
        
        # For microbiome data, we might have reduced dimensions
        microbiome_features = [f'microbe_pc_{i}' for i in range(input_data[1].shape[-1])]
        
        return sensor_features + microbiome_features
```

### 6.2 LIME Implementation

```python
from lime import lime_tabular

class LimeExplainer:
    def __init__(self, training_data, feature_names):
        """
        training_data: numpy array of training samples
        feature_names: list of feature names
        """
        # Combine sensor and microbiome features for LIME
        self.training_data = training_data
        self.feature_names = feature_names
        
        self.explainer = lime_tabular.LimeTabularExplainer(
            training_data=self.training_data,
            feature_names=self.feature_names,
            class_names=['diversity', 'health', 'low_productivity', 'medium_productivity', 'high_productivity'],
            mode='regression'  # We'll handle classification separately
        )
        
    def explain_instance(self, instance, model_predict_fn, output_type='diversity'):
        """
        Explain a single instance
        instance: numpy array of shape (1, n_features)
        model_predict_fn: function that takes input and returns predictions
        output_type: which output to explain
        """
        # Create explanation
        explanation = self.explainer.explain_instance(
            instance.flatten(), 
            model_predict_fn,
            num_features=10,
            top_labels=1
        )
        
        # Get explanation for specific output
        if output_type == 'diversity':
            exp = explanation.local_exp[0]  # Assuming diversity is first output
        elif output_type == 'health':
            exp = explanation.local_exp[1]  # Assuming health is second output
            
        # Convert to readable format
        feature_weights = []
        for feature_idx, weight in exp:
            feature_weights.append({
                'feature': self.feature_names[feature_idx],
                'weight': weight
            })
            
        return {
            'local_prediction': explanation.local_pred,
            'feature_weights': feature_weights,
            'visualization': explanation.as_html()
        }
```

## 7. Model Deployment

### 7.1 TensorFlow Lite Conversion

```python
import tensorflow as tf

def convert_to_tflite(model_path, tflite_path):
    """
    Convert trained model to TensorFlow Lite format for edge deployment
    """
    # Load the trained model
    model = tf.keras.models.load_model(model_path)
    
    # Convert to TensorFlow Lite
    converter = tf.lite.TFLiteConverter.from_keras_model(model)
    converter.optimizations = [tf.lite.Optimize.DEFAULT]
    
    # Apply quantization for smaller size
    converter.representative_dataset = representative_data_gen
    converter.target_spec.supported_ops = [tf.lite.OpsSet.TFLITE_BUILTINS_INT8]
    converter.inference_input_type = tf.int8
    converter.inference_output_type = tf.int8
    
    tflite_model = converter.convert()
    
    # Save the model
    with open(tflite_path, 'wb') as f:
        f.write(tflite_model)
        
    print(f"Model converted and saved to {tflite_path}")

def representative_data_gen():
    """
    Generator function for representative dataset used in quantization
    """
    for _ in range(100):
        # Generate random sensor data
        sensor_data = np.random.rand(1, 24, 7).astype(np.float32)
        # Generate random microbiome data
        microbiome_data = np.random.rand(1, 24, 50).astype(np.float32)
        yield [sensor_data, microbiome_data]
```

### 7.2 Edge Inference

```python
class EdgePredictor:
    def __init__(self, model_path):
        self.interpreter = tf.lite.Interpreter(model_path=model_path)
        self.interpreter.allocate_tensors()
        
        self.input_details = self.interpreter.get_input_details()
        self.output_details = self.interpreter.get_output_details()
        
    def predict(self, sensor_data, microbiome_data):
        """
        Run inference on edge device
        """
        # Set input tensors
        self.interpreter.set_tensor(
            self.input_details[0]['index'], 
            sensor_data.astype(np.float32)
        )
        self.interpreter.set_tensor(
            self.input_details[1]['index'], 
            microbiome_data.astype(np.float32)
        )
        
        # Run inference
        self.interpreter.invoke()
        
        # Get output tensors
        diversity = self.interpreter.get_tensor(
            self.output_details[0]['index']
        )
        health = self.interpreter.get_tensor(
            self.output_details[1]['index']
        )
        productivity = self.interpreter.get_tensor(
            self.output_details[2]['index']
        )
        
        return {
            'diversity': diversity[0][0],
            'health': health[0][0],
            'productivity': productivity[0]
        }
```

## 8. Model Monitoring and Maintenance

### 8.1 Performance Monitoring

```python
class ModelMonitor:
    def __init__(self, model):
        self.model = model
        self.performance_history = []
        
    def log_prediction(self, input_data, prediction, actual=None):
        """
        Log prediction for monitoring
        """
        log_entry = {
            'timestamp': pd.Timestamp.now(),
            'input_shape': input_data[0].shape,
            'prediction': prediction,
            'actual': actual
        }
        
        self.performance_history.append(log_entry)
        
    def detect_drift(self, reference_data, current_data, threshold=0.05):
        """
        Detect data drift between reference and current data
        """
        # Calculate statistical distances
        from scipy.spatial.distance import jensenshannon
        from scipy.stats import ks_2samp
        
        drift_detected = False
        drift_metrics = {}
        
        # For each feature, calculate drift
        for i in range(reference_data.shape[1]):
            ref_feature = reference_data[:, i]
            curr_feature = current_data[:, i]
            
            # Kolmogorov-Smirnov test
            ks_stat, p_value = ks_2samp(ref_feature, curr_feature)
            
            drift_metrics[f'feature_{i}'] = {
                'ks_statistic': ks_stat,
                'p_value': p_value,
                'drift_detected': p_value < threshold
            }
            
            if p_value < threshold:
                drift_detected = True
                
        return drift_detected, drift_metrics
    
    def calculate_model_performance(self, predictions, actuals):
        """
        Calculate current model performance
        """
        metrics = {}
        
        # Diversity metrics
        if 'diversity' in predictions and 'diversity' in actuals:
            diversity_mae = np.mean(np.abs(predictions['diversity'] - actuals['diversity']))
            diversity_r2 = np.corrcoef(predictions['diversity'], actuals['diversity'])[0, 1]**2
            
            metrics['diversity'] = {
                'mae': diversity_mae,
                'r2': diversity_r2
            }
            
        # Health metrics
        if 'health' in predictions and 'health' in actuals:
            health_mae = np.mean(np.abs(predictions['health'] - actuals['health']))
            
            metrics['health'] = {
                'mae': health_mae
            }
            
        return metrics
```

This model documentation provides a comprehensive overview of the deep learning architecture, preprocessing steps, training pipeline, evaluation metrics, and deployment strategies for the Soil Microbiome Health Prediction system.