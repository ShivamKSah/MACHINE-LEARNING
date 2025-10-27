// Recommendations JavaScript file for the Soil Health website

let phylaChart;

document.addEventListener('DOMContentLoaded', function() {
    // Initialize recommendations page
    initializeRecommendations();
    
    // Set up event listeners
    document.getElementById('refresh-recommendations').addEventListener('click', refreshRecommendations);
    document.getElementById('field-selector-recommendations').addEventListener('change', refreshRecommendations);
    
    // Set default date
    const today = new Date();
    document.getElementById('recommendations-date').value = today.toISOString().split('T')[0];
});

function initializeRecommendations() {
    // Load initial data
    loadData();
}

function refreshRecommendations() {
    // Show loading indicator
    showLoadingIndicator();
    
    // Load data
    loadData();
}

function showLoadingIndicator() {
    // Add loading class to recommendation elements
    document.querySelectorAll('.recommendation-card, .metric-card, .chart-container').forEach(el => {
        el.style.opacity = '0.7';
    });
}

function hideLoadingIndicator() {
    // Remove loading class from recommendation elements
    document.querySelectorAll('.recommendation-card, .metric-card, .chart-container').forEach(el => {
        el.style.opacity = '1';
    });
}

function loadData() {
    // Load enhanced recommendations with NCBI data
    loadEnhancedRecommendations();
    
    // Load field data for summary
    loadFieldData();
}

function loadFieldData() {
    fetch('/api/data/fields')
        .then(response => response.json())
        .then(data => {
            const container = document.getElementById('health-summary-container');
            container.innerHTML = '';
            
            data.fields.forEach(field => {
                const fieldCard = document.createElement('div');
                fieldCard.className = 'health-summary-card';
                fieldCard.innerHTML = `
                    <h3>${field.name}</h3>
                    <div class="summary-metrics">
                        <div class="metric">
                            <span class="label">Health Score</span>
                            <span class="value">${field.health_score.toFixed(2)}</span>
                        </div>
                        <div class="metric">
                            <span class="label">Diversity</span>
                            <span class="value">${field.diversity.toFixed(1)}</span>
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

function loadEnhancedRecommendations() {
    // Get current values for recommendations
    const healthScore = 0.75; // Default value, would be fetched from API in real implementation
    const diversity = 6.5; // Default value
    const moisture = 30; // Default value
    const ph = 6.8; // Default value
    const nitrogen = 45; // Default value
    const phosphorus = 28; // Default value
    const potassium = 180; // Default value
    const temperature = 22; // Default value
    
    fetch(`/api/recommendations/enhanced?health_score=${healthScore}&diversity=${diversity}&moisture=${moisture}&ph=${ph}&nitrogen=${nitrogen}&phosphorus=${phosphorus}&potassium=${potassium}&temperature=${temperature}`)
        .then(response => response.json())
        .then(data => {
            // Update recommendations
            updateRecommendations(data.recommendations);
            
            // Update microbiome insights
            updateMicrobiomeInsights(data.microbiome_data);
            
            // Update action plan
            updateActionPlan(data.recommendations);
            
            hideLoadingIndicator();
        })
        .catch(error => {
            console.error('Error loading enhanced recommendations:', error);
            hideLoadingIndicator();
        });
}

function updateRecommendations(recommendations) {
    const container = document.getElementById('enhanced-recommendations-container');
    container.innerHTML = '';
    
    recommendations.forEach(rec => {
        const recCard = document.createElement('div');
        recCard.className = `recommendation-card ${rec.priority}`;
        
        let actionsHtml = '';
        if (rec.actions && rec.actions.length > 0) {
            actionsHtml = `
                <div class="actions">
                    <h4>Suggested Actions:</h4>
                    <ul>
                        ${rec.actions.map(action => `<li>${action}</li>`).join('')}
                    </ul>
                </div>
            `;
        }
        
        recCard.innerHTML = `
            <div class="recommendation-header">
                <h3>${rec.title}</h3>
                <span class="priority-badge ${rec.priority}">${rec.priority.toUpperCase()}</span>
            </div>
            <div class="recommendation-content">
                <p>${rec.message}</p>
                ${actionsHtml}
            </div>
        `;
        container.appendChild(recCard);
    });
}

function updateMicrobiomeInsights(microbiomeData) {
    // Update phyla distribution chart
    updatePhylaChart(microbiomeData.phyla_distribution);
    
    // Update microbiome metrics
    updateMicrobiomeMetrics(microbiomeData);
    
    // Update microbial groups
    updateMicrobialGroups(microbiomeData);
}

function updatePhylaChart(phylaData) {
    const ctx = document.getElementById('phyla-chart').getContext('2d');
    
    // Destroy existing chart if it exists
    if (phylaChart) {
        phylaChart.destroy();
    }
    
    // Prepare data for chart
    const labels = phylaData.map(p => p.name);
    const data = phylaData.map(p => p.percentage);
    
    // Create new chart
    phylaChart = new Chart(ctx, {
        type: 'pie',
        data: {
            labels: labels,
            datasets: [{
                data: data,
                backgroundColor: [
                    '#FF6384', '#36A2EB', '#FFCE56', '#4BC0C0',
                    '#9966FF', '#FF9F40', '#8AC926', '#1982C4'
                ],
                borderWidth: 1
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    position: 'bottom'
                },
                tooltip: {
                    callbacks: {
                        label: function(context) {
                            return `${context.label}: ${context.parsed}%`;
                        }
                    }
                }
            }
        }
    });
}

function updateMicrobiomeMetrics(microbiomeData) {
    const container = document.getElementById('microbiome-metrics-container');
    container.innerHTML = `
        <div class="metric-card">
            <h4>Diversity Index</h4>
            <div class="metric-value">${microbiomeData.diversity_index.toFixed(2)}</div>
            <div class="metric-description">Shannon Index</div>
        </div>
        <div class="metric-card">
            <h4>Species Richness</h4>
            <div class="metric-value">${microbiomeData.richness}</div>
            <div class="metric-description">Number of OTUs</div>
        </div>
        <div class="metric-card">
            <h4>Evenness</h4>
            <div class="metric-value">${microbiomeData.evenness.toFixed(2)}</div>
            <div class="metric-description">Pielou's Evenness</div>
        </div>
    `;
}

function updateMicrobialGroups(microbiomeData) {
    // Update beneficial genera
    const beneficialList = document.getElementById('beneficial-genera-list');
    beneficialList.innerHTML = '';
    microbiomeData.beneficial_genera.forEach(genus => {
        const li = document.createElement('li');
        li.textContent = `${genus.name} - ${genus.function}`;
        beneficialList.appendChild(li);
    });
    
    // Update pathogenic genera
    const pathogenicList = document.getElementById('pathogenic-genera-list');
    pathogenicList.innerHTML = '';
    microbiomeData.pathogenic_genera.forEach(genus => {
        const li = document.createElement('li');
        li.textContent = `${genus.name} - ${genus.risk}`;
        pathogenicList.appendChild(li);
    });
}

function updateActionPlan(recommendations) {
    // Update priority actions
    const priorityContainer = document.getElementById('priority-actions-container');
    priorityContainer.innerHTML = '';
    
    // Filter high priority recommendations
    const highPriority = recommendations.filter(rec => rec.priority === 'high');
    
    if (highPriority.length > 0) {
        const priorityCard = document.createElement('div');
        priorityCard.className = 'priority-card high';
        priorityCard.innerHTML = `
            <h3>High Priority Actions</h3>
            <ul>
                ${highPriority.map(rec => `<li>${rec.title}: ${rec.message}</li>`).join('')}
            </ul>
        `;
        priorityContainer.appendChild(priorityCard);
    }
    
    // Update timeline
    updateTimeline(recommendations);
}

function updateTimeline(recommendations) {
    const timelineContainer = document.getElementById('timeline-steps-container');
    timelineContainer.innerHTML = '';
    
    // Create a simple timeline based on priority
    const priorityOrder = ['high', 'medium', 'low'];
    
    priorityOrder.forEach(priority => {
        const priorityRecs = recommendations.filter(rec => rec.priority === priority);
        if (priorityRecs.length > 0) {
            const timelineStep = document.createElement('div');
            timelineStep.className = `timeline-step ${priority}`;
            timelineStep.innerHTML = `
                <div class="step-header">
                    <span class="step-priority ${priority}">${priority.toUpperCase()}</span>
                    <span class="step-title">Immediate Actions</span>
                </div>
                <div class="step-content">
                    <ul>
                        ${priorityRecs.slice(0, 3).map(rec => `<li>${rec.title}</li>`).join('')}
                    </ul>
                </div>
            `;
            timelineContainer.appendChild(timelineStep);
        }
    });
}