# Soil Microbiome Health Prediction using Deep Learning

## Project Overview

This project develops an intelligent, IoT-integrated deep learning system that predicts soil microbiome health, biodiversity, and resilience using real-time soil sensor data and DNA sequencing-based microbiome datasets. The system supports precision agriculture, optimizes crop yield, and promotes sustainable soil management.

## Table of Contents

1. [Problem Statement](#problem-statement)
2. [System Architecture](#system-architecture)
3. [Data Pipeline Flow](#data-pipeline-flow)
4. [Model Explanation](#model-explanation)
5. [Evaluation Plan](#evaluation-plan)
6. [Future Scope](#future-scope)
7. [Ethical and Environmental Considerations](#ethical-and-environmental-considerations)
8. [Tech Stack](#tech-stack)
9. [Directory Structure](#directory-structure)
10. [Installation](#installation)
11. [Usage](#usage)
12. [Web Application](#web-application)
13. [Contributing](#contributing)
14. [License](#license)

## Problem Statement

Modern agriculture faces significant challenges in maintaining soil health while meeting increasing food demands. Traditional soil testing methods are time-consuming, expensive, and provide only snapshots of soil conditions. Farmers lack real-time insights into soil microbiome health, which is crucial for:

- Optimizing fertilizer application
- Preventing soil degradation
- Maximizing crop yields sustainably
- Reducing environmental impact of farming practices

Current solutions fail to integrate real-time sensor data with microbiome genomics, missing critical correlations between abiotic factors (pH, moisture, nutrients) and biotic factors (microbial communities). This project addresses these gaps by developing a predictive model that combines IoT sensor streams with DNA sequencing data to provide actionable insights for precision agriculture.

## System Architecture

```mermaid
graph TB
    A[IoT Sensors] --> B[MQTT Broker]
    C[DNA Sequencing Data] --> D[Data Preprocessing]
    B --> E[Data Ingestion Layer]
    E --> F[Data Fusion Module]
    D --> F
    F --> G[Deep Learning Model]
    G --> H[Prediction Engine]
    H --> I[XAI Module]
    H --> J[Alert System]
    H --> K[Recommendation Engine]
    H --> L[Forecasting Module]
    I --> M[Web Dashboard]
    J --> M
    K --> M
    L --> M
    M --> N[Farmer/Grower Interface]
    O[Edge Device] --> P[TensorFlow Lite Model]
    P --> Q[Local Predictions]
    Q --> B
```

### Architecture Components

1. **Data Collection Layer**
   - IoT sensors for continuous data acquisition (moisture, temperature, pH, EC, NPK levels)
   - DNA sequencing datasets (16S rRNA gene sequencing) from public repositories
   - APIs or MQTT protocols for real-time data streaming

2. **Data Processing Layer**
   - Real-time data ingestion and preprocessing
   - Sensor data normalization and synchronization
   - Feature extraction and dimensionality reduction
   - Missing data imputation

3. **Model Layer**
   - Hybrid deep learning model (CNN + BiLSTM/Transformer)
   - Multi-output prediction for diversity indices and soil health scores
   - Explainable AI integration (SHAP/LIME)
   - Edge-optimized model versions

4. **Application Layer**
   - Real-time prediction engine
   - Alert system for critical conditions
   - Recommendation engine for interventions
   - Temporal forecasting module

5. **Presentation Layer**
   - Geospatial mapping dashboard (React + Mapbox)
   - Interactive visualization of soil health metrics
   - Farmer/grower interface for actionable insights

## Data Pipeline Flow

### 1. Data Sources

#### IoT Sensor Data
- **Moisture sensors**: Measure volumetric water content
- **Temperature sensors**: Monitor soil temperature variations
- **pH sensors**: Track acidity/alkalinity levels
- **Electrical Conductivity (EC) sensors**: Assess salinity and nutrient availability
- **NPK sensors**: Quantify Nitrogen, Phosphorus, and Potassium levels

#### Genomic Data
- **16S rRNA sequencing**: Taxonomic profiling of bacterial communities
- **ITS sequencing**: Fungal community composition
- **Functional gene markers**: Metabolic capabilities of microbial communities
- **Public databases**: NCBI SRA, MGnify, Qiita

### 2. Data Preprocessing & Fusion

#### Sensor Data Processing
1. **Normalization**: Standardize measurements across different sensor types
2. **Timestamp synchronization**: Align readings from distributed sensors
3. **Noise filtering**: Apply Kalman filters or moving averages
4. **Missing data imputation**: Use interpolation or predictive models

#### Genomic Data Processing
1. **Quality control**: Filter low-quality sequences and contaminants
2. **Taxonomic assignment**: Classify operational taxonomic units (OTUs)
3. **Alpha diversity calculation**: Shannon, Simpson, Chao1 indices
4. **Beta diversity analysis**: Bray-Curtis, UniFrac distances

#### Data Fusion
1. **Temporal alignment**: Match sensor readings with sampling times
2. **Feature engineering**: Create composite indicators
3. **Dimensionality reduction**: PCA, t-SNE, or autoencoders for microbiome data
4. **Multi-modal integration**: Combine normalized sensor and genomic features

### 3. Data Storage

#### Time-Series Database
- **TimescaleDB**: Store continuous sensor measurements with timestamps
- **Schema**: sensor_id, timestamp, measurement_type, value

#### Genomic Database
- **MongoDB**: Store processed microbiome profiles and metadata
- **Schema**: sample_id, collection_date, location, diversity_indices, otu_table

#### Metadata Repository
- **PostgreSQL**: Store farm information, crop details, intervention history
- **Schema**: farm_id, field_id, crop_type, planting_date, treatments

## Model Explanation

### Hybrid Deep Learning Architecture

Our model combines Convolutional Neural Networks (CNNs) for spatial feature extraction with Bidirectional Long Short-Term Memory (BiLSTM) networks for temporal pattern recognition:

#### CNN Component
- **Purpose**: Extract spatial patterns from multi-sensor inputs
- **Architecture**: 3 convolutional layers with ReLU activation
- **Filters**: 32→64→128 with 3×3 kernels
- **Pooling**: Max pooling after each conv layer

#### BiLSTM Component
- **Purpose**: Capture temporal dependencies in time-series data
- **Layers**: 2 bidirectional LSTM layers with 128 units each
- **Dropout**: 0.3 between layers to prevent overfitting
- **Sequence processing**: Handle variable-length time windows

#### Attention Mechanism
- **Purpose**: Focus on relevant time steps and features
- **Implementation**: Self-attention over LSTM hidden states
- **Output**: Weighted combination of temporal features

#### Multi-Task Outputs
1. **Microbial Diversity Index**: Continuous value (Shannon/Simpson)
2. **Soil Health Score**: Normalized score (0-1)
3. **Crop Productivity Potential**: Classification (low/medium/high)

### Training Approach

#### Loss Function
- **Multi-task loss**: Weighted sum of individual task losses
- **Diversity regression**: Mean Squared Error
- **Health score regression**: Mean Absolute Error
- **Productivity classification**: Categorical Cross-Entropy

#### Optimization
- **Optimizer**: Adam with learning rate scheduling
- **Batch size**: 64 samples
- **Epochs**: 100 with early stopping
- **Validation**: 20% holdout for performance evaluation

### Explainable AI Integration

#### SHAP (SHapley Additive exPlanations)
- **Method**: Calculate feature importance using Shapley values
- **Implementation**: Kernel SHAP for model-agnostic explanations
- **Visualization**: Waterfall plots for individual predictions
- **Global insights**: Summary plots showing overall feature impact

#### LIME (Local Interpretable Model-agnostic Explanations)
- **Method**: Approximate complex model with interpretable surrogate
- **Implementation**: Linear models around prediction points
- **Use case**: Detailed explanations for farmer recommendations
- **Output**: Feature weights indicating positive/negative influence

## Evaluation Plan

### Model Performance Metrics

#### Regression Tasks
- **Mean Squared Error (MSE)**: For diversity index prediction
- **Mean Absolute Error (MAE)**: Robust metric for health scores
- **R-squared (R²)**: Proportion of variance explained
- **Pearson Correlation**: Linear relationship strength

#### Classification Tasks
- **Accuracy**: Overall correct predictions
- **Precision/Recall**: Per-class performance
- **F1-Score**: Harmonic mean of precision and recall
- **ROC-AUC**: Area under receiver operating characteristic curve

### System Performance Metrics

#### Real-Time Inference
- **Latency**: Time from data input to prediction output
- **Throughput**: Predictions per second
- **Resource utilization**: CPU, memory, and power consumption
- **Edge deployment**: Model size and inference speed on IoT devices

#### Interpretability Score
- **Explanation accuracy**: Human evaluation of explanation quality
- **Feature relevance**: Alignment with domain expert knowledge
- **Trust metrics**: Farmer confidence in system recommendations
- **Transparency**: Clarity of decision-making process

### Validation Strategy

#### Cross-Validation
- **K-fold**: 5-fold cross-validation on historical data
- **Temporal splits**: Preserve time ordering in train/test sets
- **Geographic splits**: Validate across different farms/regions
- **Sensor failure simulation**: Test robustness to missing data

#### External Validation
- **Independent datasets**: Test on publicly available soil microbiome studies
- **Collaborator farms**: Field validation with partner agricultural organizations
- **Benchmark comparison**: Compare against traditional soil testing methods
- **Longitudinal study**: Track prediction accuracy over growing seasons

## Future Scope

### Technical Enhancements
1. **Graph Neural Networks**: Model microbial interaction networks
2. **Reinforcement Learning**: Optimize sampling strategies for data collection
3. **Federated Learning**: Train models across distributed farms while preserving privacy
4. **Synthetic Biology Integration**: Predict impact of microbial inoculants

### Functional Expansions
1. **Disease Prediction**: Extend to plant pathogen detection using soil microbiome
2. **Carbon Sequestration Modeling**: Predict soil carbon storage capacity
3. **Climate Resilience Scoring**: Assess adaptive capacity to weather extremes
4. **Ecosystem Services Valuation**: Quantify economic benefits of soil health improvements

### Commercial Applications
1. **Subscription Service**: SaaS platform for large-scale farms
2. **Insurance Partnerships**: Risk assessment for crop insurance providers
3. **Supply Chain Integration**: Traceability from soil to consumer
4. **Regenerative Agriculture Certification**: Automated verification system

## Ethical and Environmental Considerations

### Data Privacy and Security
- **Farmer data ownership**: Clear policies on data collection and usage rights
- **Encryption**: End-to-end encryption for data transmission and storage
- **Anonymization**: Remove personally identifiable information from datasets
- **Compliance**: Adhere to GDPR, CCPA, and local data protection regulations

### Environmental Impact
- **Reduced Chemical Usage**: Precision application based on actual soil needs
- **Water Conservation**: Optimized irrigation informed by soil moisture dynamics
- **Biodiversity Protection**: Preservation of beneficial microbial communities
- **Carbon Footprint Reduction**: Minimized field operations through targeted interventions

### Social Responsibility
- **Accessibility**: Affordable solutions for smallholder farmers
- **Education**: Training programs for sustainable soil management
- **Equity**: Ensuring technology benefits reach underserved communities
- **Transparency**: Open communication about system limitations and uncertainties

### Sustainable Development Goals Alignment
- **SDG 2: Zero Hunger**: Increase agricultural productivity and sustainability
- **SDG 15: Life on Land**: Protect and restore terrestrial ecosystems
- **SDG 13: Climate Action**: Support climate-resilient agricultural practices
- **SDG 12: Responsible Consumption**: Promote efficient resource use

## Tech Stack

### IoT Layer
- **Hardware**: Raspberry Pi 4, ESP32 microcontrollers
- **Sensors**: Capacitive moisture, DS18B20 temperature, Atlas Scientific pH/EC/NPK
- **Protocols**: MQTT for messaging, CoAP for constrained environments
- **Edge Computing**: Node-RED for flow-based programming

### Backend/ML
- **Languages**: Python 3.9+, SQL
- **Frameworks**: TensorFlow 2.x, PyTorch, Scikit-learn
- **API Framework**: FastAPI for RESTful services
- **Orchestration**: Apache Airflow for pipeline automation

### Data Storage
- **Time-Series**: TimescaleDB (PostgreSQL extension)
- **Document Store**: MongoDB for flexible schema requirements
- **Data Warehouse**: Amazon Redshift/Google BigQuery for analytics
- **Caching**: Redis for frequently accessed predictions

### Frontend
- **Framework**: React 18 with TypeScript
- **UI Library**: TailwindCSS for responsive design
- **Mapping**: Mapbox GL JS for geospatial visualization
- **Charts**: Chart.js and D3.js for data visualization

### Cloud Integration
- **IoT Platform**: AWS IoT Core or Google Cloud IoT Core
- **Compute**: AWS Lambda/Google Cloud Functions for serverless processing
- **Storage**: Amazon S3/Google Cloud Storage for archival data
- **Monitoring**: Prometheus + Grafana for system observability

### Visualization & Analytics
- **Dashboards**: Grafana for real-time monitoring
- **Business Intelligence**: Power BI for executive reporting
- **Scientific Visualization**: Streamlit for interactive model exploration
- **Mobile Apps**: React Native for field worker applications

## Directory Structure

```
soil-microbiome-health/
├── api/                  # REST API services
├── dashboard/            # Web frontend application
├── data/                 # Raw and processed datasets
│   ├── sensors/          # IoT sensor data
│   ├── genomics/         # DNA sequencing data
│   └── processed/        # Cleaned and merged datasets
├── docs/                 # Documentation and research papers
├── edge/                 # Edge deployment code
├── iot/                  # IoT device firmware and configuration
├── ml/                   # Machine learning models and training scripts
│   ├── models/           # Saved model files
│   ├── notebooks/        # Jupyter notebooks for experimentation
│   └── preprocessing/    # Data preprocessing pipelines
├── src/                  # Source code implementation
│   ├── api/              # API service implementation
│   ├── dashboard/        # Dashboard application
│   ├── data/             # Data processing modules
│   ├── iot/              # IoT simulation and management
│   ├── models/           # Machine learning models
│   └── utils/            # Utility functions
├── tests/                # Unit and integration tests
├── web/                  # Web application
│   ├── web_app.py        # Flask application
│   ├── templates/        # HTML templates
│   ├── static/           # CSS, JavaScript, and images
│   └── requirements.txt  # Web app dependencies
└── utils/                # Utility functions and helpers
```

## Installation

1. Clone the repository:
   ```bash
   git clone <repository-url>
   cd soil-microbiome-health
   ```

2. Install dependencies:
   ```bash
   pip install -r requirements.txt
   ```

3. Install additional development dependencies (optional):
   ```bash
   pip install -r requirements-dev.txt
   ```

## Usage

### Running the API Server

```bash
python src/api/main.py
```

The API will be available at `http://localhost:8000`

### Running the Dashboard

#### Option 1: React Dashboard (Recommended)

1. Navigate to the React dashboard directory:
   ```bash
   cd soil-react-dashboard
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the development server:
   ```bash
   npm start
   ```

The dashboard will be available at `http://localhost:3000`

#### Option 2: Streamlit Dashboard

```bash
streamlit run src/dashboard/app.py
```

The dashboard will be available at `http://localhost:8501`

### Running the IoT Sensor Simulator

```bash
python src/iot/sensor_simulator.py
```

### Code Structure

The implementation is organized into the following modules:

- **Models**: Deep learning models in `src/models/`
- **Data Processing**: Preprocessing utilities in `src/data/`
- **API**: REST API endpoints in `src/api/`
- **IoT**: Sensor simulation in `src/iot/`
- **Dashboard**: Visualization interface in `src/dashboard/`

## Web Application

This project includes two complete web applications:

### 1. Flask Web Application
A user-friendly interface built with Flask for monitoring soil health metrics and receiving actionable recommendations.

#### Features
- **Dashboard**: Real-time visualization of soil health metrics
- **Data Charts**: Historical trends for soil health and nutrient levels
- **Field Overview**: Comparison of multiple fields
- **Recommendations**: Actionable insights based on current conditions
- **Responsive Design**: Works on desktop and mobile devices
- **Multi-Page Navigation**: Home, Dashboard, Analytics, About, and Contact pages
- **Enhanced Recommendations**: Detailed, priority-based suggestions with specific actions

### 2. React Web Application
A modern, enhanced interface built with React for comprehensive soil health monitoring and analysis.

#### Features
- **Multi-Page Application**: Home, Dashboard, Analytics, About, and Contact pages
- **Enhanced Dashboard**: Tabbed interface with Overview, Analytics, Field Comparison, and Recommendations
- **Advanced Analytics**: Variable correlation analysis, seasonal patterns, and yield predictions
- **Comprehensive Recommendations**: Detailed cards with priority levels and actionable steps
- **Modern UI**: Responsive design with professional styling
- **Interactive Charts**: Multiple chart types for data visualization

### Easy Installation and Startup

#### Flask Web Application

For the easiest way to start the Flask application:

1. **Double-click on `start_app.bat`** (Windows) or run `./start_app.sh` (Mac/Linux)

OR

1. **Install Python dependencies**:
   ```bash
   pip install -r web/requirements.txt
   ```

2. **Run the application**:
   ```bash
   python web/web_app.py
   ```

3. **Access the application**:
   Open your browser and navigate to `http://localhost:5000`

#### React Web Application

To start the React application:

1. Navigate to the React dashboard directory:
   ```bash
   cd soil-react-dashboard
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the development server:
   ```bash
   npm start
   ```

4. Access the application:
   Open your browser and navigate to `http://localhost:3000`

### Technology Stack

- **Backend**: Flask (Python)
- **Frontend**: HTML, CSS, JavaScript
- **Charts**: Chart.js
- **Data**: REST API endpoints

### Easy-to-Use Features

#### Flask Web Application
- **One-Click Startup**: Simply double-click `start_app.bat` on Windows
- **Automatic Setup**: Required packages are installed automatically
- **Cross-Platform**: Works on Windows, Mac, and Linux
- **No Technical Skills Required**: Simple interface for all users
- **Multi-Page Navigation**: Easy access to all features
- **Enhanced Recommendations**: Detailed, actionable advice

#### React Dashboard
- **Modern Interface**: Attractive, responsive design
- **Professional Charts**: Interactive data visualizations
- **Easy Installation**: Simple npm commands
- **Cross-Platform**: Works on all major operating systems
- **Comprehensive Features**: All pages and analytics in one application
- **Enhanced User Experience**: Tabbed interface and interactive elements

For more detailed information about the web application, see [WEB_APP_README.md](WEB_APP_README.md).

For easy startup instructions, see [README_EASY_START.txt](README_EASY_START.txt) or [EASY_START_GUIDE.md](EASY_START_GUIDE.md).

For information about the React dashboard, see [REACT_DASHBOARD_SUMMARY.md](REACT_DASHBOARD_SUMMARY.md).

For details about the enhanced website features, see [ENHANCED_WEBSITE_FEATURES.md](ENHANCED_WEBSITE_FEATURES.md).

## Contributing

We welcome contributions from the community. Please read our contributing guidelines before submitting pull requests.

## License

This project is licensed under the MIT License - see the LICENSE file for details.

## Project Documentation

For detailed information about the project, please refer to the following documentation files:

- [Project Architecture](PROJECT_ARCHITECTURE.md)
- [Data Pipeline](DATA_PIPELINE.md)
- [Model Documentation](MODEL_DOCUMENTATION.md)
- [Evaluation Plan](EVALUATION_PLAN.md)
- [Research Abstract](RESEARCH_ABSTRACT.md)
- [Dashboard Mockup](DASHBOARD_MOCKUP.md)
- [Deployment Strategy](DEPLOYMENT_STRATEGY.md)
- [Future Scope and Ethics](FUTURE_SCOPE_AND_ETHICS.md)
- [Project Summary](PROJECT_SUMMARY.md)
- [Web Application](WEB_APP_README.md)