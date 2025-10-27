// Dashboard JavaScript file for the Soil Health website

let healthChart, nutrientsChart;

document.addEventListener('DOMContentLoaded', function() {
    // Initialize dashboard
    initializeDashboard();
    
    // Set up event listeners
    document.getElementById('refresh-btn').addEventListener('click', refreshDashboard);
    document.getElementById('field-selector').addEventListener('change', refreshDashboard);
    
    // Set default date range
    const today = new Date();
    const thirtyDaysAgo = new Date();
    thirtyDaysAgo.setDate(today.getDate() - 30);
    
    document.getElementById('date-range-end').value = today.toISOString().split('T')[0];
    document.getElementById('date-range-start').value = thirtyDaysAgo.toISOString().split('T')[0];
});

function initializeDashboard() {
    // Load initial data
    loadData();
    
    // Set up periodic refresh
    setInterval(loadData, 30000); // Refresh every 30 seconds
}

function refreshDashboard() {
    // Show loading indicator
    showLoadingIndicator();
    
    // Load data
    loadData();
}

function showLoadingIndicator() {
    // Add loading class to dashboard elements
    document.querySelectorAll('.metric-card, .chart-container, .field-card, .recommendation-card').forEach(el => {
        el.style.opacity = '0.7';
    });
}

function hideLoadingIndicator() {
    // Remove loading class from dashboard elements
    document.querySelectorAll('.metric-card, .chart-container, .field-card, .recommendation-card').forEach(el => {
        el.style.opacity = '1';
    });
}

function loadData() {
    // Load current data
    loadCurrentData();
    
    // Load historical data
    loadHistoricalData();
    
    // Load field data
    loadFieldData();
    
    // Load recommendations
    loadRecommendations();
}

function loadCurrentData() {
    fetch('/api/data/current')
        .then(response => response.json())
        .then(data => {
            // Update metrics
            document.getElementById('health-score').textContent = data.soil_health_score.toFixed(2);
            document.getElementById('diversity-score').textContent = data.microbial_diversity.toFixed(1);
            document.getElementById('moisture-value').textContent = data.moisture.toFixed(1) + '%';
            
            // Update trends (simplified for demo)
            const healthTrend = document.getElementById('health-trend');
            const diversityTrend = document.getElementById('diversity-trend');
            const moistureTrend = document.getElementById('moisture-trend');
            
            healthTrend.textContent = '↑ 2% from last week';
            healthTrend.className = 'metric-trend positive';
            
            diversityTrend.textContent = '→ Stable';
            diversityTrend.className = 'metric-trend';
            
            moistureTrend.textContent = '↓ 1% from last week';
            moistureTrend.className = 'metric-trend negative';
        })
        .catch(error => {
            console.error('Error loading current data:', error);
        });
}

function loadHistoricalData() {
    fetch('/api/data/history')
        .then(response => response.json())
        .then(data => {
            // Prepare data for charts with proper sorting
            const sortedData = data.sort((a, b) => new Date(a.date) - new Date(b.date));
            const dates = sortedData.map(item => new Date(item.date).toLocaleDateString());
            const healthScores = sortedData.map(item => item.soil_health_score);
            const nitrogenLevels = sortedData.map(item => item.nitrogen);
            const phosphorusLevels = sortedData.map(item => item.phosphorus);
            const potassiumLevels = sortedData.map(item => item.potassium);
            
            // Update health chart
            updateHealthChart(dates, healthScores);
            
            // Update nutrients chart
            updateNutrientsChart(dates, nitrogenLevels, phosphorusLevels, potassiumLevels);
        })
        .catch(error => {
            console.error('Error loading historical data:', error);
        });
}

function loadFieldData() {
    fetch('/api/data/fields')
        .then(response => response.json())
        .then(data => {
            const container = document.getElementById('fields-container');
            container.innerHTML = '';
            
            data.fields.forEach(field => {
                const fieldCard = document.createElement('div');
                fieldCard.className = 'field-card';
                fieldCard.innerHTML = `
                    <h3>${field.name}</h3>
                    <div class="field-metrics">
                        <div class="field-metric">
                            <div class="label">Health</div>
                            <div class="value">${field.health_score.toFixed(2)}</div>
                        </div>
                        <div class="field-metric">
                            <div class="label">Diversity</div>
                            <div class="value">${field.diversity.toFixed(1)}</div>
                        </div>
                    </div>
                `;
                container.appendChild(fieldCard);
            });
        })
        .catch(error => {
            console.error('Error loading field data:', error);
        });
}

function loadRecommendations() {
    // Get current values for recommendations
    const healthScore = parseFloat(document.getElementById('health-score').textContent) || 0.75;
    const diversity = parseFloat(document.getElementById('diversity-score').textContent) || 6.5;
    const moisture = parseFloat(document.getElementById('moisture-value').textContent) || 30;
    
    fetch(`/api/recommendations?health_score=${healthScore}&diversity=${diversity}&moisture=${moisture}`)
        .then(response => response.json())
        .then(data => {
            const container = document.getElementById('recommendations-container');
            container.innerHTML = '';
            
            data.forEach(rec => {
                const recCard = document.createElement('div');
                recCard.className = `recommendation-card ${rec.priority}`;
                recCard.innerHTML = `
                    <div class="priority">${rec.priority}</div>
                    <div class="message">${rec.message}</div>
                `;
                container.appendChild(recCard);
            });
            
            hideLoadingIndicator();
        })
        .catch(error => {
            console.error('Error loading recommendations:', error);
            hideLoadingIndicator();
        });
}

function updateHealthChart(dates, healthScores) {
    const ctx = document.getElementById('health-chart').getContext('2d');
    
    // Destroy existing chart if it exists
    if (healthChart) {
        healthChart.destroy();
    }
    
    // Create new chart
    healthChart = new Chart(ctx, {
        type: 'line',
        data: {
            labels: dates.slice(-30), // Last 30 days
            datasets: [{
                label: 'Soil Health Score',
                data: healthScores.slice(-30),
                borderColor: '#27ae60',
                backgroundColor: 'rgba(39, 174, 96, 0.1)',
                borderWidth: 2,
                fill: true,
                tension: 0.4,
                pointRadius: 3
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            scales: {
                y: {
                    min: 0.65,
                    max: 0.85,
                    ticks: {
                        callback: function(value) {
                            return value.toFixed(2);
                        }
                    }
                },
                x: {
                    ticks: {
                        maxTicksLimit: 10,
                        maxRotation: 45,
                        minRotation: 45
                    }
                }
            },
            plugins: {
                legend: {
                    display: false
                },
                tooltip: {
                    mode: 'index',
                    intersect: false
                }
            }
        }
    });
}

function updateNutrientsChart(dates, nitrogen, phosphorus, potassium) {
    const ctx = document.getElementById('nutrients-chart').getContext('2d');
    
    // Destroy existing chart if it exists
    if (nutrientsChart) {
        nutrientsChart.destroy();
    }
    
    // Create new chart
    nutrientsChart = new Chart(ctx, {
        type: 'line',
        data: {
            labels: dates.slice(-30), // Last 30 days
            datasets: [
                {
                    label: 'Nitrogen (ppm)',
                    data: nitrogen.slice(-30),
                    borderColor: '#3498db',
                    backgroundColor: 'rgba(52, 152, 219, 0.1)',
                    borderWidth: 2,
                    fill: true,
                    tension: 0.4,
                    pointRadius: 3
                },
                {
                    label: 'Phosphorus (ppm)',
                    data: phosphorus.slice(-30),
                    borderColor: '#9b59b6',
                    backgroundColor: 'rgba(155, 89, 182, 0.1)',
                    borderWidth: 2,
                    fill: true,
                    tension: 0.4,
                    pointRadius: 3
                },
                {
                    label: 'Potassium (ppm)',
                    data: potassium.slice(-30),
                    borderColor: '#e67e22',
                    backgroundColor: 'rgba(230, 126, 34, 0.1)',
                    borderWidth: 2,
                    fill: true,
                    tension: 0.4,
                    pointRadius: 3
                }
            ]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            scales: {
                y: {
                    beginAtZero: false
                },
                x: {
                    ticks: {
                        maxTicksLimit: 10,
                        maxRotation: 45,
                        minRotation: 45
                    }
                }
            },
            plugins: {
                tooltip: {
                    mode: 'index',
                    intersect: false
                }
            }
        }
    });
}