# Soil Microbiome Health Prediction - Data Pipeline

## 1. Overview

The data pipeline for the Soil Microbiome Health Prediction system orchestrates the flow of information from diverse sources through preprocessing, fusion, and modeling stages to generate actionable insights for precision agriculture. This document details each stage of the pipeline, including data sources, processing steps, storage strategies, and quality assurance measures.

## 2. Data Sources

### 2.1 IoT Sensor Data

#### Sensor Types and Specifications

| Sensor Type | Measurement Range | Accuracy | Sampling Frequency | Communication Protocol |
|-------------|-------------------|----------|-------------------|------------------------|
| Soil Moisture | 0-100% VWC | ±3% | Every 15 minutes | Analog/I2C |
| Soil Temperature | -40°C to +80°C | ±0.5°C | Every 15 minutes | DS18B20 |
| Soil pH | 0-14 pH | ±0.1 pH | Every 30 minutes | Analog |
| Electrical Conductivity | 0-23 mS/cm | ±2% | Every 30 minutes | Analog |
| Nitrogen (N) | 0-2000 ppm | ±5% | Every 2 hours | Optical |
| Phosphorus (P) | 0-1000 ppm | ±5% | Every 2 hours | Optical |
| Potassium (K) | 0-1000 ppm | ±5% | Every 2 hours | Optical |

#### Data Schema

```json
{
  "sensor_id": "SM001_F001",
  "timestamp": "2023-06-15T14:30:00Z",
  "location": {
    "latitude": 37.7749,
    "longitude": -122.4194,
    "field_id": "F001",
    "zone_id": "Z001"
  },
  "measurements": {
    "moisture": {
      "value": 32.5,
      "unit": "percent",
      "status": "normal"
    },
    "temperature": {
      "value": 22.3,
      "unit": "celsius",
      "status": "normal"
    },
    "ph": {
      "value": 6.8,
      "unit": "pH",
      "status": "normal"
    },
    "ec": {
      "value": 1.2,
      "unit": "mS/cm",
      "status": "normal"
    },
    "nitrogen": {
      "value": 45.2,
      "unit": "ppm",
      "status": "normal"
    },
    "phosphorus": {
      "value": 28.7,
      "unit": "ppm",
      "status": "normal"
    },
    "potassium": {
      "value": 189.4,
      "unit": "ppm",
      "status": "normal"
    }
  },
  "device_status": {
    "battery_level": 87.5,
    "signal_strength": -65,
    "last_maintenance": "2023-05-20T10:00:00Z"
  }
}
```

### 2.2 Genomic Data

#### Data Sources

1. **NCBI SRA (Sequence Read Archive)**
   - Accession: PRJNAXXXXXX
   - Sequencing Technology: Illumina MiSeq
   - Target Gene: 16S rRNA (V4 region)
   - Paired-end reads: 2 × 250 bp

2. **MGnify (EBI Metagenomics)**
   - Study: MGYSXXXXXX
   - Processing Pipeline: MGnify standard workflow
   - Output: OTU tables, taxonomic assignments

3. **Qiita**
   - Study ID: 12345
   - Metadata: Soil type, climate, crop history

#### Data Formats

1. **Raw Sequencing Data**
   - Format: FASTQ
   - Quality scores: Phred+33
   - Adapter sequences: TruSeq HT adapters

2. **Processed Genomic Data**
   ```json
   {
     "sample_id": "SAMN12345678",
     "collection_date": "2023-06-15",
     "location": {
       "latitude": 37.7749,
       "longitude": -122.4194,
       "field_id": "F001"
     },
     "sequencing": {
       "platform": "Illumina MiSeq",
       "target_gene": "16S rRNA V4",
       "read_length": "2x250bp"
     },
     "processing": {
       "quality_filtered_reads": 187542,
       "chimera_filtered_reads": 172301,
       "otu_count": 1247,
       "taxonomic_assignment": {
         "Bacteria": 98.7,
         "Archaea": 1.2,
         "Eukaryota": 0.1
       }
     },
     "diversity_indices": {
       "shannon": 7.2,
       "simpson": 0.95,
       "chao1": 1456,
       "ace": 1523
     },
     "dominant_taxa": [
       {
         "taxon": "Bacillus subtilis",
         "relative_abundance": 12.3
       },
       {
         "taxon": "Pseudomonas fluorescens",
         "relative_abundance": 8.7
       }
     ]
   }
   ```

## 3. Data Processing Pipeline

### 3.1 Data Ingestion

#### MQTT Message Format
```json
{
  "topic": "sensors/field001/zoneA",
  "payload": {
    "sensor_id": "SM001_F001_ZA",
    "timestamp": "2023-06-15T14:30:00Z",
    "data": {
      "moisture": 32.5,
      "temperature": 22.3,
      "ph": 6.8
    },
    "metadata": {
      "battery": 87.5,
      "rssi": -65
    }
  }
}
```

#### Genomic Data Ingestion
```python
# Example ingestion script for genomic data
def ingest_genomic_data(file_path, sample_metadata):
    """
    Ingest and process genomic data from sequencing files
    """
    # Parse FASTQ files
    reads = parse_fastq(file_path)
    
    # Quality filtering
    filtered_reads = quality_filter(reads, min_quality=30)
    
    # Chimera removal
    dereplicated_reads = remove_chimeras(filtered_reads)
    
    # OTU clustering
    otus = cluster_otus(dereplicated_reads, similarity_threshold=0.97)
    
    # Taxonomic assignment
    taxonomy = assign_taxonomy(otus, reference_database="silva")
    
    # Diversity calculation
    diversity_indices = calculate_diversity(otus)
    
    # Create processed data structure
    processed_data = {
        "sample_id": sample_metadata["sample_id"],
        "collection_date": sample_metadata["collection_date"],
        "otu_table": otus,
        "taxonomy": taxonomy,
        "diversity": diversity_indices
    }
    
    return processed_data
```

### 3.2 Data Preprocessing

#### Sensor Data Cleaning
```python
import pandas as pd
import numpy as np
from sklearn.preprocessing import StandardScaler

class SensorDataPreprocessor:
    def __init__(self):
        self.scalers = {}
        
    def clean_sensor_data(self, raw_data):
        """
        Clean and preprocess sensor data
        """
        # Convert to DataFrame
        df = pd.DataFrame(raw_data)
        
        # Handle missing values
        df = df.fillna(method='ffill').fillna(method='bfill')
        
        # Remove outliers using IQR method
        for column in ['moisture', 'temperature', 'ph', 'ec', 'nitrogen', 'phosphorus', 'potassium']:
            if column in df.columns:
                Q1 = df[column].quantile(0.25)
                Q3 = df[column].quantile(0.75)
                IQR = Q3 - Q1
                lower_bound = Q1 - 1.5 * IQR
                upper_bound = Q3 + 1.5 * IQR
                df[column] = df[column].clip(lower=lower_bound, upper=upper_bound)
                
        return df
    
    def normalize_sensor_data(self, df):
        """
        Normalize sensor data for model input
        """
        features = ['moisture', 'temperature', 'ph', 'ec', 'nitrogen', 'phosphorus', 'potassium']
        
        for feature in features:
            if feature in df.columns:
                if feature not in self.scalers:
                    self.scalers[feature] = StandardScaler()
                    df[feature] = self.scalers[feature].fit_transform(df[[feature]])
                else:
                    df[feature] = self.scalers[feature].transform(df[[feature]])
                    
        return df
```

#### Genomic Data Processing
```python
from sklearn.decomposition import PCA
import numpy as np

class GenomicDataProcessor:
    def __init__(self, n_components=50):
        self.n_components = n_components
        self.pca = PCA(n_components=n_components)
        self.feature_names = None
        
    def process_otu_data(self, otu_table):
        """
        Process OTU table for machine learning
        """
        # Convert to relative abundance
        relative_abundance = otu_table.div(otu_table.sum(axis=1), axis=0)
        
        # Apply PCA for dimensionality reduction
        reduced_data = self.pca.fit_transform(relative_abundance)
        
        # Store feature names
        self.feature_names = [f"PC{i+1}" for i in range(self.n_components)]
        
        return reduced_data, relative_abundance
    
    def calculate_diversity_indices(self, otu_table):
        """
        Calculate alpha diversity indices
        """
        # Convert to relative abundance
        rel_abund = otu_table.div(otu_table.sum(axis=1), axis=0)
        
        # Shannon diversity
        shannon = -np.sum(rel_abund * np.log(rel_abund + 1e-10), axis=1)
        
        # Simpson diversity
        simpson = 1 - np.sum(rel_abund**2, axis=1)
        
        # Richness (number of OTUs)
        richness = (otu_table > 0).sum(axis=1)
        
        return {
            'shannon': shannon.values,
            'simpson': simpson.values,
            'richness': richness.values
        }
```

### 3.3 Data Fusion

#### Temporal Alignment
```python
import pandas as pd

class DataFusionPipeline:
    def __init__(self, time_window_minutes=60):
        self.time_window = pd.Timedelta(minutes=time_window_minutes)
        
    def align_sensor_and_genomic_data(self, sensor_data, genomic_data):
        """
        Align sensor and genomic data based on timestamps
        """
        # Convert to DataFrames with datetime indices
        sensor_df = pd.DataFrame(sensor_data).set_index('timestamp')
        genomic_df = pd.DataFrame(genomic_data).set_index('collection_date')
        
        # Resample sensor data to match genomic sampling frequency
        sensor_resampled = sensor_df.resample('D').mean()
        
        # Merge datasets
        fused_data = pd.merge_asof(
            sensor_resampled.sort_index(),
            genomic_df.sort_index(),
            left_index=True,
            right_index=True,
            direction='nearest',
            tolerance=self.time_window
        )
        
        return fused_data
    
    def create_model_input_sequences(self, fused_data, sequence_length=24):
        """
        Create time-series sequences for model input
        """
        sequences = []
        targets = []
        
        for i in range(len(fused_data) - sequence_length):
            # Sensor sequence (last N hours)
            sensor_seq = fused_data.iloc[i:i+sequence_length][[
                'moisture', 'temperature', 'ph', 'ec', 'nitrogen', 'phosphorus', 'potassium'
            ]].values
            
            # Genomic features (current day)
            genomic_features = fused_data.iloc[i+sequence_length][[
                'shannon', 'simpson', 'richness'
            ]].values
            
            # Target variables
            target = fused_data.iloc[i+sequence_length][[
                'shannon', 'soil_health_score', 'productivity_class'
            ]].values
            
            sequences.append({
                'sensor_sequence': sensor_seq,
                'genomic_features': genomic_features
            })
            targets.append(target)
            
        return sequences, targets
```

## 4. Data Storage Schema

### 4.1 TimescaleDB Schema (Time-series Sensor Data)

```sql
-- Sensor readings table
CREATE TABLE sensor_readings (
    time TIMESTAMPTZ NOT NULL,
    sensor_id TEXT NOT NULL,
    field_id TEXT NOT NULL,
    zone_id TEXT,
    moisture DOUBLE PRECISION,
    temperature DOUBLE PRECISION,
    ph DOUBLE PRECISION,
    ec DOUBLE PRECISION,
    nitrogen DOUBLE PRECISION,
    phosphorus DOUBLE PRECISION,
    potassium DOUBLE PRECISION,
    battery_level DOUBLE PRECISION,
    signal_strength INTEGER
);

-- Create hypertable for efficient time-series queries
SELECT create_hypertable('sensor_readings', 'time');

-- Indexes for performance
CREATE INDEX idx_sensor_field_time ON sensor_readings (field_id, time DESC);
CREATE INDEX idx_sensor_zone_time ON sensor_readings (zone_id, time DESC);
CREATE INDEX idx_sensor_type_time ON sensor_readings (sensor_id, time DESC);

-- Continuous aggregate for hourly summaries
CREATE MATERIALIZED VIEW sensor_hourly_summary
WITH (timescaledb.continuous) AS
SELECT 
    time_bucket('1 hour', time) as bucket,
    sensor_id,
    field_id,
    AVG(moisture) as avg_moisture,
    AVG(temperature) as avg_temperature,
    AVG(ph) as avg_ph,
    AVG(ec) as avg_ec,
    AVG(nitrogen) as avg_nitrogen,
    AVG(phosphorus) as avg_phosphorus,
    AVG(potassium) as avg_potassium
FROM sensor_readings
GROUP BY bucket, sensor_id, field_id;
```

### 4.2 MongoDB Schema (Genomic and Metadata)

```javascript
// Microbiome samples collection
{
  "_id": ObjectId("507f1f77bcf86cd799439011"),
  "sample_id": "SAMN12345678",
  "collection_date": ISODate("2023-06-15T10:00:00Z"),
  "location": {
    "type": "Point",
    "coordinates": [-122.4194, 37.7749],
    "field_id": "F001",
    "zone_id": "ZA"
  },
  "sequencing": {
    "platform": "Illumina MiSeq",
    "target_gene": "16S rRNA V4",
    "read_length": "2x250bp",
    "raw_reads": 200000,
    "quality_filtered_reads": 187542,
    "chimera_filtered_reads": 172301
  },
  "processing": {
    "otu_count": 1247,
    "taxonomic_assignment": {
      "Bacteria": 98.7,
      "Archaea": 1.2,
      "Eukaryota": 0.1
    },
    "otu_table": [
      {
        "otu_id": "OTU_001",
        "taxonomy": "Bacteria;Firmicutes;Bacilli;Bacillales;Bacillaceae;Bacillus",
        "abundance": 12.3
      }
    ]
  },
  "diversity_indices": {
    "shannon": 7.2,
    "simpson": 0.95,
    "chao1": 1456,
    "ace": 1523
  },
  "metadata": {
    "soil_type": "Sandy loam",
    "crop_type": "Corn",
    "fertilization_history": "Organic compost applied 2023-05-15",
    "irrigation_practices": "Drip irrigation",
    "previous_crop": "Winter wheat"
  }
}

// Fields collection
{
  "_id": ObjectId("507f1f77bcf86cd799439012"),
  "field_id": "F001",
  "farm_id": "FM001",
  "field_name": "North 40",
  "location": {
    "type": "Polygon",
    "coordinates": [[
      [-122.4190, 37.7745],
      [-122.4198, 37.7745],
      [-122.4198, 37.7753],
      [-122.4190, 37.7753],
      [-122.4190, 37.7745]
    ]]
  },
  "size_hectares": 40.5,
  "soil_type": "Sandy loam",
  "climate_zone": "Mediterranean",
  "management_zones": [
    {
      "zone_id": "ZA",
      "zone_name": "Zone A",
      "area_hectares": 15.2,
      "crop_type": "Corn"
    }
  ]
}

// Farmers collection
{
  "_id": ObjectId("507f1f77bcf86cd799439013"),
  "farmer_id": "FR001",
  "farm_id": "FM001",
  "name": "John Smith",
  "email": "john.smith@example.com",
  "phone": "+1-555-0123",
  "location": {
    "address": "123 Farm Road",
    "city": "Sacramento",
    "state": "CA",
    "zip_code": "95814"
  },
  "farms": [
    {
      "farm_id": "FM001",
      "farm_name": "Green Acres",
      "role": "Owner"
    }
  ]
}
```

### 4.3 Redis Schema (Caching and Session Storage)

```redis
# Sensor data cache (last 24 hours)
SET sensor:SM001_F001:latest '{"timestamp": "2023-06-15T14:30:00Z", "moisture": 32.5, "temperature": 22.3}'

# Field health scores (cached predictions)
SET field:F001:health_score '{"score": 0.84, "timestamp": "2023-06-15T14:30:00Z", "expiry": "2023-06-15T15:30:00Z"}'

# User sessions
SET session:abc123def456 '{"user_id": "FR001", "farm_id": "FM001", "expires": "2023-06-15T16:30:00Z"}'

# System configuration
SET config:model_version "v2.1.0"
SET config:prediction_interval "300"  # seconds

# Real-time alerts
LPUSH alerts:F001 '{"type": "low_nitrogen", "severity": "medium", "timestamp": "2023-06-15T14:25:00Z", "zone": "ZA"}'
```

## 5. Data Quality Assurance

### 5.1 Data Validation Rules

#### Sensor Data Validation
```python
class SensorDataValidator:
    def __init__(self):
        self.validation_rules = {
            'moisture': {'min': 0, 'max': 100, 'unit': 'percent'},
            'temperature': {'min': -40, 'max': 80, 'unit': 'celsius'},
            'ph': {'min': 0, 'max': 14, 'unit': 'pH'},
            'ec': {'min': 0, 'max': 23, 'unit': 'mS/cm'},
            'nitrogen': {'min': 0, 'max': 2000, 'unit': 'ppm'},
            'phosphorus': {'min': 0, 'max': 1000, 'unit': 'ppm'},
            'potassium': {'min': 0, 'max': 1000, 'unit': 'ppm'}
        }
        
    def validate_reading(self, reading):
        """
        Validate a single sensor reading
        """
        errors = []
        
        for parameter, rules in self.validation_rules.items():
            if parameter in reading['measurements']:
                value = reading['measurements'][parameter]['value']
                if not (rules['min'] <= value <= rules['max']):
                    errors.append({
                        'parameter': parameter,
                        'value': value,
                        'expected_range': f"{rules['min']}-{rules['max']} {rules['unit']}",
                        'error': 'out_of_range'
                    })
                    
        return len(errors) == 0, errors
```

#### Genomic Data Validation
```python
class GenomicDataValidator:
    def __init__(self):
        self.quality_thresholds = {
            'min_reads': 10000,
            'min_otus': 100,
            'max_missing_taxa': 0.1  # 10%
        }
        
    def validate_sample(self, sample_data):
        """
        Validate genomic sample data
        """
        errors = []
        
        # Check read count
        if sample_data['sequencing']['quality_filtered_reads'] < self.quality_thresholds['min_reads']:
            errors.append({
                'check': 'read_count',
                'value': sample_data['sequencing']['quality_filtered_reads'],
                'threshold': self.quality_thresholds['min_reads'],
                'error': 'insufficient_reads'
            })
            
        # Check OTU count
        if sample_data['processing']['otu_count'] < self.quality_thresholds['min_otus']:
            errors.append({
                'check': 'otu_count',
                'value': sample_data['processing']['otu_count'],
                'threshold': self.quality_thresholds['min_otus'],
                'error': 'insufficient_otus'
            })
            
        # Check taxonomic assignment completeness
        total_assigned = sum(sample_data['processing']['taxonomic_assignment'].values())
        if total_assigned < (100 - self.quality_thresholds['max_missing_taxa'] * 100):
            errors.append({
                'check': 'taxonomic_assignment',
                'value': total_assigned,
                'threshold': (100 - self.quality_thresholds['max_missing_taxa'] * 100),
                'error': 'incomplete_taxonomic_assignment'
            })
            
        return len(errors) == 0, errors
```

### 5.2 Data Quality Monitoring

#### Automated Quality Checks
```python
class DataQualityMonitor:
    def __init__(self, db_connection):
        self.db = db_connection
        self.alerts = []
        
    def check_sensor_data_quality(self):
        """
        Perform automated quality checks on sensor data
        """
        # Check for missing data
        missing_data_query = """
        SELECT sensor_id, COUNT(*) as missing_count
        FROM sensor_readings
        WHERE moisture IS NULL 
           OR temperature IS NULL 
           OR ph IS NULL
        GROUP BY sensor_id
        HAVING COUNT(*) > 10
        """
        
        missing_results = self.db.execute(missing_data_query)
        for row in missing_results:
            self.alerts.append({
                'type': 'missing_data',
                'sensor_id': row['sensor_id'],
                'count': row['missing_count'],
                'severity': 'warning'
            })
            
        # Check for stale data
        stale_data_query = """
        SELECT sensor_id, MAX(time) as last_reading
        FROM sensor_readings
        GROUP BY sensor_id
        HAVING MAX(time) < NOW() - INTERVAL '2 hours'
        """
        
        stale_results = self.db.execute(stale_data_query)
        for row in stale_results:
            self.alerts.append({
                'type': 'stale_data',
                'sensor_id': row['sensor_id'],
                'last_reading': row['last_reading'],
                'severity': 'critical'
            })
            
        return self.alerts
```

This data pipeline documentation provides a comprehensive overview of how data flows through the Soil Microbiome Health Prediction system, from collection through processing, storage, and quality assurance.