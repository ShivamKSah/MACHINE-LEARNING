# Soil Microbiome Health Prediction - Codebase

This directory contains the implementation code for the Soil Microbiome Health Prediction system.

## Directory Structure

```
src/
├── api/              # REST API services
├── dashboard/        # Web dashboard application
├── data/             # Data preprocessing and processing modules
├── iot/              # IoT sensor simulation and management
├── models/           # Machine learning models
└── utils/            # Utility functions and helpers
```

## Components

### 1. Machine Learning Models (`src/models/`)

- `soil_health_model.py`: Implementation of the hybrid CNN-BiLSTM deep learning model for soil health prediction

### 2. Data Processing (`src/data/`)

- `preprocessing.py`: Data preprocessing utilities for sensor and microbiome data

### 3. API Services (`src/api/`)

- `main.py`: FastAPI application providing REST endpoints for soil health predictions

### 4. IoT Simulation (`src/iot/`)

- `sensor_simulator.py`: Simulator for IoT soil sensors to generate realistic test data

### 5. Dashboard (`src/dashboard/`)

- `app.py`: Streamlit dashboard for visualizing soil health metrics and predictions

## Setup and Installation

1. Install required dependencies:
   ```bash
   pip install -r requirements.txt
   ```

2. Run the API server:
   ```bash
   python src/api/main.py
   ```

3. Run the dashboard:
   ```bash
   streamlit run src/dashboard/app.py
   ```

4. Run the sensor simulator:
   ```bash
   python src/iot/sensor_simulator.py
   ```

## Usage

### API Endpoints

- `GET /`: Root endpoint with system information
- `GET /health`: Health check endpoint
- `POST /predict`: Predict soil health metrics based on sensor and microbiome data
- `GET /model/info`: Get information about the loaded model

### Example API Request

```json
{
  "sensor_data": {
    "sensor_id": "SM001_F001",
    "field_id": "F001",
    "readings": [
      {
        "timestamp": "2023-06-15T14:30:00Z",
        "moisture": 32.5,
        "temperature": 22.3,
        "ph": 6.8,
        "ec": 1.2,
        "nitrogen": 45.2,
        "phosphorus": 28.7,
        "potassium": 189.4
      }
    ]
  },
  "microbiome_data": {
    "sample_id": "SAMN12345678",
    "diversity_shannon": 7.2,
    "diversity_simpson": 0.95,
    "richness": 1247,
    "pca_components": [0.1, 0.2, 0.15, ...]
  }
}
```

## Development

### Running Tests

```bash
pytest tests/
```

### Code Style

The code follows PEP 8 standards. Use `black` for formatting:

```bash
black src/
```

## Contributing

1. Fork the repository
2. Create a feature branch
3. Commit your changes
4. Push to the branch
5. Create a pull request

## License

This project is licensed under the MIT License - see the LICENSE file for details.