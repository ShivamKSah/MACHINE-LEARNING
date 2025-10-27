# Soil Microbiome Health Prediction - Deployment Strategy

## 1. Overview

This document outlines the comprehensive deployment strategy for the Soil Microbiome Health Prediction system, covering both local and cloud deployment options. The strategy ensures scalability, reliability, security, and maintainability while supporting the diverse needs of agricultural stakeholders from small-scale farmers to large agribusiness operations.

## 2. Deployment Architecture

### 2.1 Hybrid Cloud-Edge Architecture

The system employs a hybrid architecture that combines cloud computing for intensive processing and edge computing for real-time decision making:

```
┌─────────────────────────────────────────────────────────────────────────────────────┐
│                                    CLOUD TIER                                       │
│  ┌─────────────────┐  ┌─────────────────┐  ┌─────────────────┐  ┌─────────────────┐ │
│  │   API Gateway   │  │  Load Balancer  │  │   Monitoring    │  │   Analytics     │ │
│  │                 │  │                 │  │                 │  │                 │ │
│  └─────────────────┘  └─────────────────┘  └─────────────────┘  └─────────────────┘ │
│           │                     │                     │                     │      │
│  ┌─────────────────┐  ┌─────────────────┐  ┌─────────────────┐  ┌─────────────────┐ │
│  │  Auth Service   │  │  Data Ingestion │  │ Alert Service   │  │  ML Services    │ │
│  │                 │  │                 │  │                 │  │                 │ │
│  └─────────────────┘  └─────────────────┘  └─────────────────┘  └─────────────────┘ │
│           │                     │                     │                     │      │
│  ┌─────────────────────────────────────────────────────────────────────────────────┐ │
│  │                            Data Storage Layer                                   │ │
│  │  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐         │ │
│  │  │  PostgreSQL  │  │  TimescaleDB │  │   MongoDB    │  │   Redis      │         │ │
│  │  │  Metadata    │  │ Time-series  │  │  Genomics    │  │   Cache      │         │ │
│  │  └──────────────┘  └──────────────┘  └──────────────┘  └──────────────┘         │ │
│  └─────────────────────────────────────────────────────────────────────────────────┘ │
└─────────────────────────────────────────────────────────────────────────────────────┘
                                     │    │
┌─────────────────────────────────────────────────────────────────────────────────────┐
│                                 EDGE TIER                                           │
│  ┌─────────────────┐  ┌─────────────────┐  ┌─────────────────┐  ┌─────────────────┐ │
│  │  Field Gateway  │  │  Sensor Hub     │  │ Edge Inference  │  │ Local Storage   │ │
│  │                 │  │                 │  │                 │  │                 │ │
│  └─────────────────┘  └─────────────────┘  └─────────────────┘  └─────────────────┘ │
│           │                     │                     │                     │      │
│  ┌─────────────────┐  ┌─────────────────┐  ┌─────────────────┐  ┌─────────────────┐ │
│  │  IoT Sensors    │  │  Actuators      │  │ Local Display   │  │ Backup Comms    │ │
│  │                 │  │                 │  │                 │  │                 │ │
│  └─────────────────┘  └─────────────────┘  └─────────────────┘  └─────────────────┘ │
└─────────────────────────────────────────────────────────────────────────────────────┘
```

### 2.2 System Components

#### Cloud Tier Components
1. **API Gateway**: Entry point for all external requests with authentication and rate limiting
2. **Load Balancer**: Distributes traffic across multiple instances for high availability
3. **Authentication Service**: Manages user authentication and authorization
4. **Data Ingestion Service**: Processes incoming sensor and genomic data streams
5. **Alert Service**: Generates and manages system alerts and notifications
6. **Machine Learning Services**: Hosts trained models and inference engines
7. **Monitoring Service**: Tracks system performance and health metrics
8. **Analytics Service**: Provides advanced analytics and reporting capabilities

#### Data Storage Layer
1. **PostgreSQL**: Relational database for metadata and user information
2. **TimescaleDB**: Time-series database optimized for sensor data storage
3. **MongoDB**: Document database for flexible storage of genomic data
4. **Redis**: In-memory cache for frequently accessed data and session storage

#### Edge Tier Components
1. **Field Gateway**: Central hub for local data processing and communication
2. **Sensor Hub**: Manages communication with IoT sensors in the field
3. **Edge Inference**: Runs lightweight ML models for real-time predictions
4. **Local Storage**: Caches data locally for offline operation
5. **IoT Sensors**: Various sensors measuring soil parameters
6. **Actuators**: Devices for automated interventions (irrigation, fertilization)
7. **Local Display**: Simple interface for field-level monitoring
8. **Backup Communications**: Alternative communication paths for reliability

## 3. Cloud Deployment Strategy

### 3.1 Infrastructure as Code

#### Terraform Configuration
```hcl
# main.tf - Core infrastructure definition
provider "aws" {
  region = var.aws_region
}

# VPC for isolated network environment
resource "aws_vpc" "soil_health_vpc" {
  cidr_block = "10.0.0.0/16"
  enable_dns_hostnames = true
  enable_dns_support = true
  
  tags = {
    Name = "soil-health-vpc"
  }
}

# ECS cluster for containerized services
resource "aws_ecs_cluster" "soil_health_cluster" {
  name = "soil-health-cluster"
}

# Application Load Balancer
resource "aws_lb" "soil_health_alb" {
  name               = "soil-health-alb"
  internal           = false
  load_balancer_type = "application"
  security_groups    = [aws_security_group.alb_sg.id]
  subnets            = [aws_subnet.public_subnet_1.id, aws_subnet.public_subnet_2.id]
}

# RDS instance for PostgreSQL metadata database
resource "aws_db_instance" "metadata_db" {
  identifier             = "soil-health-metadata-db"
  allocated_storage      = 100
  engine                 = "postgres"
  engine_version         = "13.7"
  instance_class         = "db.t3.medium"
  db_name                = "soilhealth"
  username               = var.db_username
  password               = var.db_password
  parameter_group_name   = "default.postgres13"
  skip_final_snapshot    = true
  publicly_accessible    = false
  vpc_security_group_ids = [aws_security_group.db_sg.id]
  db_subnet_group_name   = aws_db_subnet_group.db_subnet_group.name
}
```

#### Kubernetes Deployment
```yaml
# deployment.yaml - Kubernetes deployment configuration
apiVersion: apps/v1
kind: Deployment
metadata:
  name: soil-health-api
spec:
  replicas: 3
  selector:
    matchLabels:
      app: soil-health-api
  template:
    metadata:
      labels:
        app: soil-health-api
    spec:
      containers:
      - name: api-server
        image: soilhealth/api-server:latest
        ports:
        - containerPort: 8000
        env:
        - name: DATABASE_URL
          valueFrom:
            secretKeyRef:
              name: db-secret
              key: url
        - name: REDIS_URL
          value: "redis://redis-service:6379"
        resources:
          requests:
            memory: "256Mi"
            cpu: "250m"
          limits:
            memory: "512Mi"
            cpu: "500m"
        livenessProbe:
          httpGet:
            path: /health
            port: 8000
          initialDelaySeconds: 30
          periodSeconds: 10
        readinessProbe:
          httpGet:
            path: /ready
            port: 8000
          initialDelaySeconds: 5
          periodSeconds: 5

---
apiVersion: v1
kind: Service
metadata:
  name: soil-health-api-service
spec:
  selector:
    app: soil-health-api
  ports:
    - protocol: TCP
      port: 80
      targetPort: 8000
  type: LoadBalancer
```

### 3.2 Containerization Strategy

#### Docker Images
```dockerfile
# Dockerfile for API service
FROM python:3.9-slim

WORKDIR /app

# Install system dependencies
RUN apt-get update && apt-get install -y \
    gcc \
    && rm -rf /var/lib/apt/lists/*

# Copy requirements and install Python dependencies
COPY requirements.txt .
RUN pip install --no-cache-dir -r requirements.txt

# Copy application code
COPY . .

# Create non-root user
RUN adduser --disabled-password --gecos '' appuser
RUN chown -R appuser:appuser /app
USER appuser

# Expose port
EXPOSE 8000

# Health check
HEALTHCHECK --interval=30s --timeout=30s --start-period=5s --retries=3 \
  CMD curl -f http://localhost:8000/health || exit 1

# Run application
CMD ["uvicorn", "main:app", "--host", "0.0.0.0", "--port", "8000"]
```

#### Multi-stage Builds
```dockerfile
# Multi-stage Dockerfile for ML service
# Build stage
FROM python:3.9 as builder

WORKDIR /app

# Install build dependencies
RUN apt-get update && apt-get install -y \
    gcc \
    g++ \
    && rm -rf /var/lib/apt/lists/*

COPY requirements.txt .
RUN pip install --user --no-cache-dir -r requirements.txt

# Runtime stage
FROM python:3.9-slim

WORKDIR /app

# Install runtime dependencies
RUN apt-get update && apt-get install -y \
    && rm -rf /var/lib/apt/lists/*

# Copy Python dependencies from builder stage
COPY --from=builder /root/.local /root/.local

# Copy application code
COPY . .

# Make sure scripts in .local are usable
ENV PATH=/root/.local/bin:$PATH

# Download NLTK data
RUN python -c "import nltk; nltk.download('punkt')"

# Expose port
EXPOSE 8001

# Run application
CMD ["python", "ml_service.py"]
```

### 3.3 CI/CD Pipeline

#### GitHub Actions Workflow
```yaml
# .github/workflows/deploy.yml
name: Deploy Soil Health System

on:
  push:
    branches: [ main ]
  pull_request:
    branches: [ main ]

jobs:
  test:
    runs-on: ubuntu-latest
    steps:
    - uses: actions/checkout@v2
    
    - name: Set up Python
      uses: actions/setup-python@v2
      with:
        python-version: 3.9
    
    - name: Install dependencies
      run: |
        python -m pip install --upgrade pip
        pip install -r requirements.txt
        pip install pytest
    
    - name: Run tests
      run: |
        pytest tests/
  
  build-and-deploy:
    needs: test
    runs-on: ubuntu-latest
    if: github.ref == 'refs/heads/main'
    steps:
    - uses: actions/checkout@v2
    
    - name: Set up Docker Buildx
      uses: docker/setup-buildx-action@v1
    
    - name: Login to DockerHub
      uses: docker/login-action@v1
      with:
        username: ${{ secrets.DOCKERHUB_USERNAME }}
        password: ${{ secrets.DOCKERHUB_TOKEN }}
    
    - name: Build and push API image
      uses: docker/build-push-action@v2
      with:
        context: ./api
        push: true
        tags: soilhealth/api-server:latest
    
    - name: Build and push ML service image
      uses: docker/build-push-action@v2
      with:
        context: ./ml
        push: true
        tags: soilhealth/ml-service:latest
    
    - name: Deploy to Kubernetes
      run: |
        echo "${{ secrets.KUBECONFIG }}" > kubeconfig
        kubectl --kubeconfig=kubeconfig set image deployment/soil-health-api api-server=soilhealth/api-server:latest
        kubectl --kubeconfig=kubeconfig set image deployment/soil-health-ml ml-service=soilhealth/ml-service:latest
```

## 4. Edge Deployment Strategy

### 4.1 Edge Device Configuration

#### Raspberry Pi Setup
```bash
#!/bin/bash
# setup_edge_device.sh - Edge device configuration script

# Update system
sudo apt update && sudo apt upgrade -y

# Install Docker
curl -fsSL https://get.docker.com -o get-docker.sh
sudo sh get-docker.sh
sudo usermod -aG docker pi

# Install Docker Compose
sudo apt install -y docker-compose

# Create directory structure
mkdir -p /opt/soil-health/{config,data,logs}

# Copy configuration files
cp docker-compose.edge.yml /opt/soil-health/
cp config/edge-config.json /opt/soil-health/config/

# Start services
cd /opt/soil-health
docker-compose up -d

# Enable startup on boot
sudo systemctl enable docker
```

#### Docker Compose for Edge
```yaml
# docker-compose.edge.yml
version: '3.8'

services:
  edge-inference:
    image: soilhealth/edge-inference:latest
    container_name: edge-inference
    ports:
      - "8080:8080"
    volumes:
      - ./data:/app/data
      - ./logs:/app/logs
    environment:
      - EDGE_ID=${EDGE_ID}
      - MQTT_BROKER=${MQTT_BROKER}
      - MODEL_PATH=/app/models/soil_health.tflite
    restart: unless-stopped
    privileged: true
    
  sensor-hub:
    image: soilhealth/sensor-hub:latest
    container_name: sensor-hub
    depends_on:
      - edge-inference
    devices:
      - "/dev/ttyUSB0:/dev/ttyUSB0"
    volumes:
      - ./data:/app/data
    environment:
      - MQTT_BROKER=${MQTT_BROKER}
      - SENSOR_CONFIG=/app/config/sensors.json
    restart: unless-stopped
    
  local-storage:
    image: redis:alpine
    container_name: local-storage
    ports:
      - "6379:6379"
    volumes:
      - ./redis-data:/data
    command: redis-server --appendonly yes
    restart: unless-stopped
```

### 4.2 Offline Operation

#### Data Synchronization
```python
# offline_sync.py - Offline data synchronization service
import time
import json
import sqlite3
from datetime import datetime
import requests

class OfflineSyncService:
    def __init__(self, db_path, api_endpoint, sync_interval=300):
        self.db_path = db_path
        self.api_endpoint = api_endpoint
        self.sync_interval = sync_interval
        self.local_db = sqlite3.connect(db_path)
        self.init_database()
        
    def init_database(self):
        """Initialize local database for offline storage"""
        cursor = self.local_db.cursor()
        cursor.execute('''
            CREATE TABLE IF NOT EXISTS sensor_data (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                timestamp TEXT,
                sensor_id TEXT,
                data JSON,
                synced BOOLEAN DEFAULT FALSE
            )
        ''')
        cursor.execute('''
            CREATE TABLE IF NOT EXISTS predictions (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                timestamp TEXT,
                field_id TEXT,
                prediction JSON,
                synced BOOLEAN DEFAULT FALSE
            )
        ''')
        self.local_db.commit()
        
    def store_sensor_data(self, sensor_id, data):
        """Store sensor data locally when offline"""
        cursor = self.local_db.cursor()
        cursor.execute('''
            INSERT INTO sensor_data (timestamp, sensor_id, data, synced)
            VALUES (?, ?, ?, ?)
        ''', (datetime.now().isoformat(), sensor_id, json.dumps(data), False))
        self.local_db.commit()
        
    def store_prediction(self, field_id, prediction):
        """Store predictions locally when offline"""
        cursor = self.local_db.cursor()
        cursor.execute('''
            INSERT INTO predictions (timestamp, field_id, prediction, synced)
            VALUES (?, ?, ?, ?)
        ''', (datetime.now().isoformat(), field_id, json.dumps(prediction), False))
        self.local_db.commit()
        
    def sync_data(self):
        """Synchronize local data with cloud when connectivity is restored"""
        try:
            # Sync sensor data
            cursor = self.local_db.cursor()
            cursor.execute('''
                SELECT id, timestamp, sensor_id, data FROM sensor_data 
                WHERE synced = FALSE
            ''')
            
            unsynced_data = cursor.fetchall()
            for row in unsynced_data:
                data_id, timestamp, sensor_id, data_json = row
                data = json.loads(data_json)
                
                # Send to cloud API
                response = requests.post(
                    f"{self.api_endpoint}/sensor-data",
                    json={
                        "timestamp": timestamp,
                        "sensor_id": sensor_id,
                        "data": data
                    }
                )
                
                if response.status_code == 200:
                    # Mark as synced
                    cursor.execute('''
                        UPDATE sensor_data SET synced = TRUE WHERE id = ?
                    ''', (data_id,))
                    
            # Sync predictions
            cursor.execute('''
                SELECT id, timestamp, field_id, prediction FROM predictions 
                WHERE synced = FALSE
            ''')
            
            unsynced_predictions = cursor.fetchall()
            for row in unsynced_predictions:
                pred_id, timestamp, field_id, pred_json = row
                prediction = json.loads(pred_json)
                
                # Send to cloud API
                response = requests.post(
                    f"{self.api_endpoint}/predictions",
                    json={
                        "timestamp": timestamp,
                        "field_id": field_id,
                        "prediction": prediction
                    }
                )
                
                if response.status_code == 200:
                    # Mark as synced
                    cursor.execute('''
                        UPDATE predictions SET synced = TRUE WHERE id = ?
                    ''', (pred_id,))
                    
            self.local_db.commit()
            
        except Exception as e:
            print(f"Sync failed: {e}")
            
    def start_sync_service(self):
        """Start continuous synchronization service"""
        while True:
            self.sync_data()
            time.sleep(self.sync_interval)
```

## 5. Security Implementation

### 5.1 Network Security

#### Firewall Configuration
```bash
#!/bin/bash
# firewall_setup.sh - Security firewall configuration

# Reset iptables rules
iptables -F
iptables -X

# Default policies
iptables -P INPUT DROP
iptables -P FORWARD DROP
iptables -P OUTPUT ACCEPT

# Allow loopback
iptables -A INPUT -i lo -j ACCEPT

# Allow established connections
iptables -A INPUT -m state --state ESTABLISHED,RELATED -j ACCEPT

# Allow SSH (change port as needed)
iptables -A INPUT -p tcp --dport 22 -j ACCEPT

# Allow HTTP and HTTPS
iptables -A INPUT -p tcp --dport 80 -j ACCEPT
iptables -A INPUT -p tcp --dport 443 -j ACCEPT

# Allow MQTT for IoT communication
iptables -A INPUT -p tcp --dport 1883 -j ACCEPT
iptables -A INPUT -p tcp --dport 8883 -j ACCEPT

# Allow DNS
iptables -A INPUT -p udp --dport 53 -j ACCEPT
iptables -A INPUT -p tcp --dport 53 -j ACCEPT

# Allow NTP
iptables -A INPUT -p udp --dport 123 -j ACCEPT

# Allow ICMP (ping)
iptables -A INPUT -p icmp -j ACCEPT

# Save rules
iptables-save > /etc/iptables/rules.v4
```

#### TLS Configuration
```nginx
# nginx.conf - TLS configuration for API gateway
server {
    listen 443 ssl http2;
    server_name soil-health.example.com;
    
    # SSL certificate configuration
    ssl_certificate /etc/ssl/certs/soil-health.crt;
    ssl_certificate_key /etc/ssl/private/soil-health.key;
    
    # SSL security settings
    ssl_protocols TLSv1.2 TLSv1.3;
    ssl_ciphers ECDHE-RSA-AES256-GCM-SHA512:DHE-RSA-AES256-GCM-SHA512:ECDHE-RSA-AES256-GCM-SHA384:DHE-RSA-AES256-GCM-SHA384;
    ssl_prefer_server_ciphers off;
    
    # HSTS
    add_header Strict-Transport-Security "max-age=63072000" always;
    
    # OCSP stapling
    ssl_stapling on;
    ssl_stapling_verify on;
    
    # Security headers
    add_header X-Frame-Options DENY;
    add_header X-Content-Type-Options nosniff;
    add_header X-XSS-Protection "1; mode=block";
    
    location / {
        proxy_pass http://localhost:8000;
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
    }
}
```

### 5.2 Authentication and Authorization

#### JWT Implementation
```python
# auth_service.py - Authentication service implementation
import jwt
import hashlib
import secrets
from datetime import datetime, timedelta
from passlib.context import CryptContext

class AuthService:
    def __init__(self, secret_key, algorithm="HS256"):
        self.secret_key = secret_key
        self.algorithm = algorithm
        self.pwd_context = CryptContext(schemes=["bcrypt"], deprecated="auto")
        
    def verify_password(self, plain_password, hashed_password):
        """Verify password against hash"""
        return self.pwd_context.verify(plain_password, hashed_password)
        
    def get_password_hash(self, password):
        """Generate password hash"""
        return self.pwd_context.hash(password)
        
    def create_access_token(self, data: dict, expires_delta: timedelta = None):
        """Create JWT access token"""
        to_encode = data.copy()
        if expires_delta:
            expire = datetime.utcnow() + expires_delta
        else:
            expire = datetime.utcnow() + timedelta(minutes=15)
        to_encode.update({"exp": expire})
        encoded_jwt = jwt.encode(to_encode, self.secret_key, algorithm=self.algorithm)
        return encoded_jwt
        
    def verify_access_token(self, token: str):
        """Verify JWT access token"""
        try:
            payload = jwt.decode(token, self.secret_key, algorithms=[self.algorithm])
            return payload
        except jwt.PyJWTError:
            return None
            
    def generate_api_key(self):
        """Generate secure API key"""
        return secrets.token_urlsafe(32)
```

## 6. Monitoring and Observability

### 6.1 System Monitoring

#### Prometheus Configuration
```yaml
# prometheus.yml - Prometheus configuration
global:
  scrape_interval: 15s
  evaluation_interval: 15s

rule_files:
  - "alert.rules.yml"

alerting:
  alertmanagers:
  - static_configs:
    - targets:
      - alertmanager:9093

scrape_configs:
  - job_name: 'soil-health-api'
    static_configs:
    - targets: ['api-service:8000']
    metrics_path: '/metrics'
    
  - job_name: 'soil-health-ml'
    static_configs:
    - targets: ['ml-service:8001']
    metrics_path: '/metrics'
    
  - job_name: 'postgresql'
    static_configs:
    - targets: ['postgres-exporter:9187']
    
  - job_name: 'redis'
    static_configs:
    - targets: ['redis-exporter:9121']
    
  - job_name: 'node'
    static_configs:
    - targets: ['node-exporter:9100']
```

#### Custom Metrics Collection
```python
# metrics.py - Custom application metrics
from prometheus_client import Counter, Histogram, Gauge, Summary
import time

# Request metrics
REQUEST_COUNT = Counter('http_requests_total', 'Total HTTP requests', ['method', 'endpoint', 'status'])
REQUEST_DURATION = Histogram('http_request_duration_seconds', 'HTTP request duration', ['method', 'endpoint'])
REQUEST_IN_PROGRESS = Gauge('http_requests_in_progress', 'HTTP requests currently in progress')

# Model metrics
PREDICTION_COUNT = Counter('model_predictions_total', 'Total model predictions', ['model_type'])
PREDICTION_DURATION = Histogram('model_prediction_duration_seconds', 'Model prediction duration', ['model_type'])
MODEL_ACCURACY = Gauge('model_accuracy', 'Current model accuracy', ['model_type'])

# Data metrics
SENSOR_DATA_RECEIVED = Counter('sensor_data_received_total', 'Total sensor data points received', ['sensor_type'])
GENOMIC_DATA_PROCESSED = Counter('genomic_data_processed_total', 'Total genomic datasets processed')

# Business metrics
FARMERS_SERVED = Gauge('farmers_served', 'Number of active farmers')
FIELDS_MONITORED = Gauge('fields_monitored', 'Number of fields currently monitored')
ALERTS_GENERATED = Counter('alerts_generated_total', 'Total alerts generated', ['alert_type'])

class MetricsMiddleware:
    def __init__(self, app):
        self.app = app
        
    async def __call__(self, scope, receive, send):
        if scope["type"] != "http":
            await self.app(scope, receive, send)
            return
            
        start_time = time.time()
        REQUEST_IN_PROGRESS.inc()
        
        # Capture response status
        original_send = send
        status_code = None
        
        async def send_with_metrics(message):
            nonlocal status_code
            if message["type"] == "http.response.start":
                status_code = message["status"]
            await original_send(message)
            
        try:
            await self.app(scope, receive, send_with_metrics)
        finally:
            REQUEST_IN_PROGRESS.dec()
            duration = time.time() - start_time
            REQUEST_COUNT.labels(
                method=scope["method"],
                endpoint=scope["path"],
                status=status_code or 500
            ).inc()
            REQUEST_DURATION.labels(
                method=scope["method"],
                endpoint=scope["path"]
            ).observe(duration)
```

### 6.2 Logging Strategy

#### Structured Logging
```python
# logger.py - Structured logging implementation
import json
import logging
from datetime import datetime
import traceback

class StructuredLogger:
    def __init__(self, name, level=logging.INFO):
        self.logger = logging.getLogger(name)
        self.logger.setLevel(level)
        
        # Create console handler
        handler = logging.StreamHandler()
        handler.setFormatter(StructuredFormatter())
        self.logger.addHandler(handler)
        
    def info(self, message, **kwargs):
        self.logger.info(message, extra=kwargs)
        
    def warning(self, message, **kwargs):
        self.logger.warning(message, extra=kwargs)
        
    def error(self, message, **kwargs):
        self.logger.error(message, extra=kwargs)
        
    def exception(self, message, **kwargs):
        self.logger.exception(message, extra=kwargs)

class StructuredFormatter(logging.Formatter):
    def format(self, record):
        log_entry = {
            "timestamp": datetime.utcnow().isoformat(),
            "level": record.levelname,
            "logger": record.name,
            "message": record.getMessage(),
        }
        
        # Add extra fields
        if hasattr(record, '__dict__'):
            for key, value in record.__dict__.items():
                if key not in ['name', 'msg', 'args', 'levelname', 'levelno', 
                              'pathname', 'filename', 'module', 'lineno', 
                              'funcName', 'created', 'msecs', 'relativeCreated', 
                              'thread', 'threadName', 'processName', 'process']:
                    log_entry[key] = value
                    
        # Add exception info if present
        if record.exc_info:
            log_entry["exception"] = {
                "type": record.exc_info[0].__name__,
                "message": str(record.exc_info[1]),
                "traceback": traceback.format_exception(*record.exc_info)
            }
            
        return json.dumps(log_entry)
```

## 7. Disaster Recovery and Backup

### 7.1 Data Backup Strategy

#### Automated Backup Script
```bash
#!/bin/bash
# backup.sh - Automated backup script

# Configuration
BACKUP_DIR="/backup"
DATE=$(date +%Y%m%d_%H%M%S)
RETENTION_DAYS=30

# Create backup directory
mkdir -p $BACKUP_DIR

# Backup PostgreSQL database
pg_dump -h postgres -U soilhealth -d soilhealth > $BACKUP_DIR/soilhealth_db_$DATE.sql

# Backup MongoDB data
mongodump --host mongodb --db soilgenomics --out $BACKUP_DIR/mongodb_$DATE

# Backup configuration files
tar -czf $BACKUP_DIR/config_$DATE.tar.gz /opt/soil-health/config

# Upload to cloud storage (AWS S3 example)
aws s3 cp $BACKUP_DIR/ s3://soil-health-backups/ --recursive

# Remove old backups
find $BACKUP_DIR -name "*.sql" -mtime +$RETENTION_DAYS -delete
find $BACKUP_DIR -name "*.tar.gz" -mtime +$RETENTION_DAYS -delete
find $BACKUP_DIR -name "mongodb_*" -type d -mtime +$RETENTION_DAYS -exec rm -rf {} +

# Log backup completion
echo "Backup completed at $(date)" >> /var/log/backup.log
```

### 7.2 Failover and Redundancy

#### Load Balancer Configuration
```haproxy
# haproxy.cfg - HAProxy configuration for load balancing
global
    daemon
    maxconn 4096
    
defaults
    mode http
    timeout connect 5000ms
    timeout client 50000ms
    timeout server 50000ms
    
frontend http-in
    bind *:80
    default_backend api-servers
    
backend api-servers
    balance roundrobin
    option httpchk GET /health
    server api1 api-server-1:8000 check
    server api2 api-server-2:8000 check
    server api3 api-server-3:8000 check
    
backend ml-servers
    balance leastconn
    option httpchk GET /health
    server ml1 ml-server-1:8001 check
    server ml2 ml-server-2:8001 check
```

## 8. Performance Optimization

### 8.1 Caching Strategy

#### Redis Caching Implementation
```python
# cache.py - Redis caching implementation
import redis
import json
import pickle
from functools import wraps
from typing import Any, Callable

class CacheService:
    def __init__(self, host="localhost", port=6379, db=0):
        self.redis_client = redis.Redis(host=host, port=port, db=db, decode_responses=True)
        
    def get(self, key: str) -> Any:
        """Get value from cache"""
        try:
            value = self.redis_client.get(key)
            if value:
                return json.loads(value)
        except Exception as e:
            print(f"Cache get error: {e}")
        return None
        
    def set(self, key: str, value: Any, ttl: int = 3600) -> bool:
        """Set value in cache with TTL"""
        try:
            serialized_value = json.dumps(value)
            return self.redis_client.setex(key, ttl, serialized_value)
        except Exception as e:
            print(f"Cache set error: {e}")
            return False
            
    def delete(self, key: str) -> bool:
        """Delete key from cache"""
        try:
            return bool(self.redis_client.delete(key))
        except Exception as e:
            print(f"Cache delete error: {e}")
            return False
            
    def cache_result(self, ttl: int = 3600):
        """Decorator for caching function results"""
        def decorator(func: Callable) -> Callable:
            @wraps(func)
            def wrapper(*args, **kwargs):
                # Create cache key from function name and arguments
                cache_key = f"{func.__name__}:{hash(str(args) + str(kwargs))}"
                
                # Try to get from cache
                cached_result = self.get(cache_key)
                if cached_result is not None:
                    return cached_result
                    
                # Execute function and cache result
                result = func(*args, **kwargs)
                self.set(cache_key, result, ttl)
                return result
                
            return wrapper
        return decorator
```

### 8.2 Database Optimization

#### Database Indexing Strategy
```sql
-- PostgreSQL indexing for performance
-- Index on timestamp for time-series queries
CREATE INDEX idx_sensor_data_timestamp ON sensor_data (timestamp DESC);

-- Composite index for field and timestamp queries
CREATE INDEX idx_sensor_data_field_timestamp ON sensor_data (field_id, timestamp DESC);

-- Index on sensor type for filtering
CREATE INDEX idx_sensor_data_sensor_type ON sensor_data (sensor_type);

-- Index on genomic data for taxonomic queries
CREATE INDEX idx_microbiome_taxa ON microbiome_data USING GIN(taxa_vector);

-- TimescaleDB-specific optimizations
SELECT create_hypertable('sensor_data', 'timestamp');

-- Continuous aggregate for performance
CREATE MATERIALIZED VIEW field_health_summary
WITH (timescaledb.continuous) AS
SELECT 
    field_id,
    time_bucket('1 hour', timestamp) as bucket,
    AVG(health_score) as avg_health,
    AVG(diversity_index) as avg_diversity
FROM sensor_data
GROUP BY field_id, bucket;
```

This deployment strategy provides a comprehensive approach to deploying the Soil Microbiome Health Prediction system, ensuring scalability, reliability, security, and maintainability across both cloud and edge environments.