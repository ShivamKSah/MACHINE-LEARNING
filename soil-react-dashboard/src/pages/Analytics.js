import React, { useState, useEffect } from 'react';
import styled from 'styled-components';
import { 
  LineChart, Line, BarChart, Bar, AreaChart, Area, ScatterChart, Scatter,
  XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, ZAxis, Bubble
} from 'recharts';

const AnalyticsPageContainer = styled.div`
  font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
  background-color: #f5f7fa;
  color: #333;
  min-height: 100vh;
  padding: 2rem;
`;

const AnalyticsContent = styled.div`
  max-width: 1200px;
  margin: 0 auto;
`;

const Section = styled.section`
  background: white;
  border-radius: 10px;
  box-shadow: 0 4px 15px rgba(0, 0, 0, 0.08);
  padding: 1.5rem;
  margin-bottom: 2rem;
`;

const SectionHeader = styled.h2`
  color: #2c3e50;
  margin-top: 0;
  padding-bottom: 0.5rem;
  border-bottom: 2px solid #eee;
  display: flex;
  justify-content: space-between;
  align-items: center;
`;

const Controls = styled.div`
  display: flex;
  gap: 1rem;
  margin-bottom: 1.5rem;
  flex-wrap: wrap;
  
  select, input {
    padding: 0.5rem;
    border: 1px solid #ddd;
    border-radius: 4px;
    background: white;
  }
  
  button {
    background: #3498db;
    color: white;
    border: none;
    padding: 0.5rem 1rem;
    border-radius: 4px;
    cursor: pointer;
    font-weight: 500;
    transition: background 0.3s;
    
    &:hover {
      background: #2980b9;
    }
  }
`;

const ChartContainer = styled.div`
  height: 400px;
  margin: 1rem 0;
`;

const MetricsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 1rem;
  margin: 1rem 0;
`;

const MetricCard = styled.div`
  background: #f8f9fa;
  border-radius: 8px;
  padding: 1rem;
  text-align: center;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.05);
  
  h3 {
    margin: 0 0 0.5rem 0;
    font-size: 1rem;
    color: #7f8c8d;
    font-weight: 500;
  }
  
  .value {
    font-size: 1.5rem;
    font-weight: 700;
    color: #2c3e50;
  }
  
  .trend {
    font-size: 0.9rem;
    color: #7f8c8d;
  }
`;

const CorrelationGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(150px, 1fr));
  gap: 1rem;
  margin: 1rem 0;
`;

const CorrelationCard = styled.div`
  background: ${props => {
    if (props.value > 0.7) return '#e8f6f3';
    if (props.value > 0.3) return '#fef9e7';
    if (props.value < -0.7) return '#fadbd8';
    if (props.value < -0.3) return '#fdebd0';
    return '#f8f9fa';
  }};
  border-left: 4px solid ${props => {
    if (props.value > 0.7) return '#27ae60';
    if (props.value > 0.3) return '#f39c12';
    if (props.value < -0.7) return '#e74c3c';
    if (props.value < -0.3) return '#d35400';
    return '#7f8c8d';
  }};
  padding: 1rem;
  border-radius: 0 4px 4px 0;
  
  h4 {
    margin: 0 0 0.5rem 0;
    font-size: 0.9rem;
    color: #2c3e50;
  }
  
  .correlation-value {
    font-size: 1.2rem;
    font-weight: 700;
    color: #2c3e50;
  }
`;

// Sample data generation for analytics
const generateAnalyticsData = () => {
  const data = [];
  const now = new Date();
  
  for (let i = 90; i >= 0; i--) {
    const date = new Date(now);
    date.setDate(date.getDate() - i);
    
    // Create some correlations in the data
    const baseMoisture = 30 + Math.sin(i / 10) * 10;
    const baseTemp = 20 + Math.cos(i / 15) * 5;
    
    data.push({
      date: date.toISOString().split('T')[0],
      soilHealth: Math.random() * 0.4 + 0.5,
      microbialDiversity: Math.random() * 3 + 5,
      moisture: baseMoisture + Math.random() * 5,
      temperature: baseTemp + Math.random() * 3,
      pH: Math.random() * 1.5 + 6.0,
      nitrogen: Math.random() * 50 + 20,
      phosphorus: Math.random() * 20 + 10,
      potassium: Math.random() * 100 + 50,
      organicMatter: Math.random() * 3 + 2,
      cationExchange: Math.random() * 20 + 10,
      bulkDensity: Math.random() * 0.5 + 1.0,
      cropYield: Math.random() * 200 + 300 // Simulated yield data
    });
  }
  
  return data;
};

// Calculate correlations between variables
const calculateCorrelations = (data) => {
  const variables = ['soilHealth', 'microbialDiversity', 'moisture', 'temperature', 'pH', 'nitrogen', 'phosphorus', 'potassium'];
  const correlations = [];
  
  for (let i = 0; i < variables.length; i++) {
    for (let j = i + 1; j < variables.length; j++) {
      const var1 = variables[i];
      const var2 = variables[j];
      
      // Simple correlation calculation (in a real app, you'd use a statistics library)
      let sum1 = 0, sum2 = 0, sum1Sq = 0, sum2Sq = 0, sumProduct = 0;
      let n = data.length;
      
      for (let k = 0; k < n; k++) {
        const val1 = data[k][var1];
        const val2 = data[k][var2];
        sum1 += val1;
        sum2 += val2;
        sum1Sq += val1 * val1;
        sum2Sq += val2 * val2;
        sumProduct += val1 * val2;
      }
      
      const numerator = sumProduct - (sum1 * sum2 / n);
      const denominator = Math.sqrt((sum1Sq - sum1 * sum1 / n) * (sum2Sq - sum2 * sum2 / n));
      
      const correlation = denominator === 0 ? 0 : numerator / denominator;
      
      correlations.push({
        variable1: var1,
        variable2: var2,
        correlation: parseFloat(correlation.toFixed(2))
      });
    }
  }
  
  return correlations;
};

// Generate seasonal patterns data
const generateSeasonalData = () => {
  const seasons = ['Spring', 'Summer', 'Fall', 'Winter'];
  const data = [];
  
  seasons.forEach(season => {
    data.push({
      season,
      soilHealth: Math.random() * 0.3 + 0.6,
      microbialDiversity: Math.random() * 2 + 5,
      moisture: Math.random() * 20 + 20,
      temperature: Math.random() * 15 + 15,
      pH: Math.random() * 1 + 6.2
    });
  });
  
  return data;
};

const AnalyticsPage = () => {
  const [data, setData] = useState([]);
  const [correlations, setCorrelations] = useState([]);
  const [seasonalData, setSeasonalData] = useState([]);
  const [selectedField, setSelectedField] = useState('all');
  const [dateRange, setDateRange] = useState({ start: '', end: '' });
  
  useEffect(() => {
    const analyticsData = generateAnalyticsData();
    const corr = calculateCorrelations(analyticsData);
    const seasonal = generateSeasonalData();
    
    setData(analyticsData);
    setCorrelations(corr);
    setSeasonalData(seasonal);
    
    // Set default date range
    const endDate = new Date();
    const startDate = new Date();
    startDate.setDate(startDate.getDate() - 90);
    
    setDateRange({
      start: startDate.toISOString().split('T')[0],
      end: endDate.toISOString().split('T')[0]
    });
  }, []);
  
  // Get latest data point
  const latestData = data.length > 0 ? data[data.length - 1] : null;
  
  // Get top correlations
  const topCorrelations = correlations
    .sort((a, b) => Math.abs(b.correlation) - Math.abs(a.correlation))
    .slice(0, 8);
  
  return (
    <AnalyticsPageContainer>
      <AnalyticsContent>
        <h1>Soil Health Analytics</h1>
        
        <Section>
          <SectionHeader>
            <span>Data Overview</span>
            <div>
              <select 
                value={selectedField} 
                onChange={(e) => setSelectedField(e.target.value)}
              >
                <option value="all">All Fields</option>
                <option value="F001">North 40</option>
                <option value="F002">South 30</option>
                <option value="F003">East 20</option>
                <option value="F004">West 15</option>
              </select>
              
              <input 
                type="date" 
                value={dateRange.start}
                onChange={(e) => setDateRange({...dateRange, start: e.target.value})}
              />
              
              <input 
                type="date" 
                value={dateRange.end}
                onChange={(e) => setDateRange({...dateRange, end: e.target.value})}
              />
              
              <button>Refresh Data</button>
            </div>
          </SectionHeader>
          
          {latestData && (
            <MetricsGrid>
              <MetricCard>
                <h3>Data Points</h3>
                <div className="value">{data.length}</div>
                <div className="trend">90 days of data</div>
              </MetricCard>
              
              <MetricCard>
                <h3>Avg Soil Health</h3>
                <div className="value">{(data.reduce((sum, d) => sum + d.soilHealth, 0) / data.length).toFixed(2)}</div>
                <div className="trend">Overall average</div>
              </MetricCard>
              
              <MetricCard>
                <h3>Avg Diversity</h3>
                <div className="value">{(data.reduce((sum, d) => sum + d.microbialDiversity, 0) / data.length).toFixed(1)}</div>
                <div className="trend">Microbial diversity</div>
              </MetricCard>
              
              <MetricCard>
                <h3>Data Completeness</h3>
                <div className="value">98%</div>
                <div className="trend">Sensor reliability</div>
              </MetricCard>
            </MetricsGrid>
          )}
        </Section>
        
        <Section>
          <SectionHeader>Variable Correlations</SectionHeader>
          <p>Strong correlations indicate relationships between soil properties that can inform management decisions.</p>
          
          <CorrelationGrid>
            {topCorrelations.map((corr, index) => (
              <CorrelationCard key={index} value={corr.correlation}>
                <h4>{corr.variable1} vs {corr.variable2}</h4>
                <div className="correlation-value">
                  {corr.correlation > 0 ? '+' : ''}{corr.correlation}
                </div>
                <div className="trend">
                  {Math.abs(corr.correlation) > 0.7 ? 'Strong' : 
                   Math.abs(corr.correlation) > 0.3 ? 'Moderate' : 'Weak'}
                </div>
              </CorrelationCard>
            ))}
          </CorrelationGrid>
        </Section>
        
        <Section>
          <SectionHeader>Soil Health Trends (90 Days)</SectionHeader>
          <ChartContainer>
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={data}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="date" />
                <YAxis />
                <Tooltip />
                <Legend />
                <Line 
                  type="monotone" 
                  dataKey="soilHealth" 
                  name="Soil Health Score" 
                  stroke="#27ae60" 
                  strokeWidth={2}
                  dot={{ r: 2 }}
                />
                <Line 
                  type="monotone" 
                  dataKey="microbialDiversity" 
                  name="Microbial Diversity" 
                  stroke="#9b59b6" 
                  strokeWidth={2}
                  dot={{ r: 2 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </ChartContainer>
        </Section>
        
        <Section>
          <SectionHeader>Nutrient Interactions</SectionHeader>
          <ChartContainer>
            <ResponsiveContainer width="100%" height="100%">
              <ScatterChart data={data}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="nitrogen" name="Nitrogen (ppm)" />
                <YAxis dataKey="phosphorus" name="Phosphorus (ppm)" />
                <ZAxis dataKey="potassium" range={[100, 500]} name="Potassium" />
                <Tooltip cursor={{ strokeDasharray: '3 3' }} />
                <Legend />
                <Scatter 
                  name="Nutrient Relationships" 
                  dataKey="potassium" 
                  fill="#3498db" 
                />
              </ScatterChart>
            </ResponsiveContainer>
          </ChartContainer>
        </Section>
        
        <Section>
          <SectionHeader>Seasonal Patterns</SectionHeader>
          <ChartContainer>
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={seasonalData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="season" />
                <YAxis />
                <Tooltip />
                <Legend />
                <Bar dataKey="soilHealth" name="Soil Health" fill="#27ae60" />
                <Bar dataKey="microbialDiversity" name="Microbial Diversity" fill="#9b59b6" />
                <Bar dataKey="moisture" name="Moisture (%)" fill="#3498db" />
              </BarChart>
            </ResponsiveContainer>
          </ChartContainer>
        </Section>
        
        <Section>
          <SectionHeader>Soil Health vs Crop Yield</SectionHeader>
          <ChartContainer>
            <ResponsiveContainer width="100%" height="100%">
              <ScatterChart data={data}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="soilHealth" name="Soil Health Score" />
                <YAxis dataKey="cropYield" name="Crop Yield (bu/acre)" />
                <ZAxis range={[100, 1000]} />
                <Tooltip cursor={{ strokeDasharray: '3 3' }} />
                <Legend />
                <Scatter 
                  name="Health vs Yield" 
                  fill="#e74c3c" 
                />
              </ScatterChart>
            </ResponsiveContainer>
          </ChartContainer>
        </Section>
      </AnalyticsContent>
    </AnalyticsPageContainer>
  );
};

export default AnalyticsPage;