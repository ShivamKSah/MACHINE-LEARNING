import React, { useState, useEffect } from 'react';
import styled from 'styled-components';
import { 
  LineChart, Line, BarChart, Bar, AreaChart, Area, PieChart, Pie, Cell,
  XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer
} from 'recharts';
import EnhancedRecommendations from '../components/Recommendations';

// Styled components
const DashboardContainer = styled.div`
  font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
  background-color: #f5f7fa;
  color: #333;
  min-height: 100vh;
`;

const Header = styled.header`
  background: linear-gradient(135deg, #2c3e50, #3498db);
  color: white;
  padding: 1rem 2rem;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
`;

const HeaderContent = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  max-width: 1200px;
  margin: 0 auto;
`;

const Logo = styled.div`
  display: flex;
  align-items: center;
  gap: 10px;
  
  h1 {
    font-size: 1.5rem;
    font-weight: 600;
  }
  
  .leaf-icon {
    font-size: 2rem;
    color: #27ae60;
  }
`;

const Navigation = styled.nav`
  display: flex;
  gap: 1.5rem;
  
  a {
    color: white;
    text-decoration: none;
    font-weight: 500;
    transition: opacity 0.3s;
    
    &:hover {
      opacity: 0.8;
    }
  }
`;

const MainContent = styled.main`
  max-width: 1200px;
  margin: 0 auto;
  padding: 2rem;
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

const MetricsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 1.5rem;
  margin-bottom: 2rem;
`;

const MetricCard = styled.div`
  background: linear-gradient(135deg, #3498db, #2c3e50);
  color: white;
  border-radius: 8px;
  padding: 1.5rem;
  text-align: center;
  box-shadow: 0 4px 8px rgba(0, 0, 0, 0.1);
  
  h3 {
    margin: 0 0 0.5rem 0;
    font-size: 1rem;
    font-weight: 500;
  }
  
  .value {
    font-size: 2rem;
    font-weight: 700;
    margin: 0.5rem 0;
  }
  
  .trend {
    font-size: 0.9rem;
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 0.3rem;
  }
  
  &.health {
    background: linear-gradient(135deg, #27ae60, #2ecc71);
  }
  
  &.diversity {
    background: linear-gradient(135deg, #9b59b6, #8e44ad);
  }
  
  &.moisture {
    background: linear-gradient(135deg, #3498db, #2980b9);
  }
  
  &.ph {
    background: linear-gradient(135deg, #f39c12, #e67e22);
  }
  
  &.temperature {
    background: linear-gradient(135deg, #e74c3c, #c0392b);
  }
`;

const ChartContainer = styled.div`
  height: 300px;
  margin: 1rem 0;
`;

const Tabs = styled.div`
  display: flex;
  border-bottom: 1px solid #eee;
  margin-bottom: 1rem;
`;

const Tab = styled.button`
  background: ${props => props.active ? '#3498db' : 'transparent'};
  color: ${props => props.active ? 'white' : '#7f8c8d'};
  border: none;
  padding: 0.8rem 1.5rem;
  cursor: pointer;
  font-weight: 500;
  border-radius: 4px 4px 0 0;
  
  &:hover {
    background: ${props => props.active ? '#3498db' : '#f5f7fa'};
  }
`;

const TabContent = styled.div`
  display: ${props => props.active ? 'block' : 'none'};
`;

const Footer = styled.footer`
  text-align: center;
  padding: 2rem;
  color: #7f8c8d;
  font-size: 0.9rem;
  border-top: 1px solid #eee;
`;

// Color palette for charts
const COLORS = ['#0088FE', '#00C49F', '#FFBB28', '#FF8042', '#8884d8'];

// Sample data generation function
const generateSampleData = () => {
  const data = [];
  const now = new Date();
  
  for (let i = 30; i >= 0; i--) {
    const date = new Date(now);
    date.setDate(date.getDate() - i);
    
    data.push({
      date: date.toISOString().split('T')[0],
      soilHealth: Math.random() * 0.4 + 0.5, // 0.5 to 0.9
      microbialDiversity: Math.random() * 3 + 5, // 5 to 8
      moisture: Math.random() * 30 + 15, // 15 to 45
      temperature: Math.random() * 10 + 15, // 15 to 25
      pH: Math.random() * 1.5 + 6.0, // 6.0 to 7.5
      nitrogen: Math.random() * 50 + 20, // 20 to 70
      phosphorus: Math.random() * 20 + 10, // 10 to 30
      potassium: Math.random() * 100 + 50, // 50 to 150
      organicMatter: Math.random() * 3 + 2, // 2 to 5
      cationExchange: Math.random() * 20 + 10, // 10 to 30
      bulkDensity: Math.random() * 0.5 + 1.0 // 1.0 to 1.5
    });
  }
  
  return data;
};

// Generate sample field data
const generateFieldData = () => {
  return [
    { name: 'North 40', health: 0.82, diversity: 7.1, moisture: 32, temperature: 22 },
    { name: 'South 30', health: 0.75, diversity: 6.8, moisture: 28, temperature: 24 },
    { name: 'East 20', health: 0.68, diversity: 6.2, moisture: 35, temperature: 20 },
    { name: 'West 15', health: 0.79, diversity: 7.3, moisture: 29, temperature: 23 }
  ];
};

// Generate sample recommendations with enhanced data
const generateEnhancedRecommendations = (dataPoint) => {
  return [{
    health: dataPoint.soilHealth,
    diversity: dataPoint.microbialDiversity,
    moisture: dataPoint.moisture,
    pH: dataPoint.pH,
    nitrogen: dataPoint.nitrogen,
    phosphorus: dataPoint.phosphorus,
    potassium: dataPoint.potassium,
    temperature: dataPoint.temperature
  }];
};

const DashboardPage = () => {
  const [data, setData] = useState([]);
  const [fieldData, setFieldData] = useState([]);
  const [recommendations, setRecommendations] = useState([]);
  const [selectedField, setSelectedField] = useState('all');
  const [dateRange, setDateRange] = useState({ start: '', end: '' });
  const [activeTab, setActiveTab] = useState('overview');
  
  // Initialize with sample data
  useEffect(() => {
    const sampleData = generateSampleData();
    const fields = generateFieldData();
    const latest = sampleData[sampleData.length - 1];
    const recs = generateEnhancedRecommendations(latest);
    
    setData(sampleData);
    setFieldData(fields);
    setRecommendations(recs);
    
    // Set default date range
    const endDate = new Date();
    const startDate = new Date();
    startDate.setDate(startDate.getDate() - 30);
    
    setDateRange({
      start: startDate.toISOString().split('T')[0],
      end: endDate.toISOString().split('T')[0]
    });
  }, []);
  
  // Refresh data
  const refreshData = () => {
    const sampleData = generateSampleData();
    const fields = generateFieldData();
    const latest = sampleData[sampleData.length - 1];
    const recs = generateEnhancedRecommendations(latest);
    
    setData(sampleData);
    setFieldData(fields);
    setRecommendations(recs);
  };
  
  // Get latest data point
  const latestData = data.length > 0 ? data[data.length - 1] : null;
  
  // Prepare data for pie chart (nutrient distribution)
  const nutrientData = latestData ? [
    { name: 'Nitrogen', value: latestData.nitrogen },
    { name: 'Phosphorus', value: latestData.phosphorus },
    { name: 'Potassium', value: latestData.potassium }
  ] : [];
  
  return (
    <DashboardContainer>
      <Header>
        <HeaderContent>
          <Logo>
            <span className="leaf-icon">🌱</span>
            <h1>Soil Microbiome Health Dashboard</h1>
          </Logo>
          <Navigation>
            <a href="/">Home</a>
            <a href="/dashboard">Dashboard</a>
            <a href="/analytics">Analytics</a>
            <a href="/recommendations">Recommendations</a>
            <a href="/about">About</a>
            <a href="/contact">Contact</a>
          </Navigation>
        </HeaderContent>
      </Header>
      
      <MainContent>
        <Section>
          <SectionHeader>
            <span>Dashboard Controls</span>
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
              
              <button onClick={refreshData}>Refresh Data</button>
            </div>
          </SectionHeader>
        </Section>
        
        {latestData && (
          <MetricsGrid>
            <MetricCard className="health">
              <h3>Soil Health Score</h3>
              <div className="value">{latestData.soilHealth.toFixed(2)}</div>
              <div className="trend">↑ 2% from last week</div>
            </MetricCard>
            
            <MetricCard className="diversity">
              <h3>Microbial Diversity</h3>
              <div className="value">{latestData.microbialDiversity.toFixed(1)}</div>
              <div className="trend">→ Stable</div>
            </MetricCard>
            
            <MetricCard className="moisture">
              <h3>Soil Moisture</h3>
              <div className="value">{latestData.moisture.toFixed(1)}%</div>
              <div className="trend">↓ 1% from last week</div>
            </MetricCard>
            
            <MetricCard className="ph">
              <h3>Soil pH</h3>
              <div className="value">{latestData.pH.toFixed(1)}</div>
              <div className="trend">→ Stable</div>
            </MetricCard>
            
            <MetricCard className="temperature">
              <h3>Temperature</h3>
              <div className="value">{latestData.temperature.toFixed(1)}°C</div>
              <div className="trend">↑ 0.5° from last week</div>
            </MetricCard>
          </MetricsGrid>
        )}
        
        <Tabs>
          <Tab 
            active={activeTab === 'overview'} 
            onClick={() => setActiveTab('overview')}
          >
            Overview
          </Tab>
          <Tab 
            active={activeTab === 'analytics'} 
            onClick={() => setActiveTab('analytics')}
          >
            Analytics
          </Tab>
          <Tab 
            active={activeTab === 'fields'} 
            onClick={() => setActiveTab('fields')}
          >
            Field Comparison
          </Tab>
          <Tab 
            active={activeTab === 'recommendations'} 
            onClick={() => setActiveTab('recommendations')}
          >
            Recommendations
          </Tab>
        </Tabs>
        
        <TabContent active={activeTab === 'overview'}>
          <Section>
            <SectionHeader>Historical Trends</SectionHeader>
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
                    dot={{ r: 4 }}
                    activeDot={{ r: 6 }}
                  />
                  <Line 
                    type="monotone" 
                    dataKey="microbialDiversity" 
                    name="Microbial Diversity" 
                    stroke="#9b59b6" 
                    strokeWidth={2}
                    dot={{ r: 4 }}
                    activeDot={{ r: 6 }}
                  />
                </LineChart>
              </ResponsiveContainer>
            </ChartContainer>
          </Section>
          
          <Section>
            <SectionHeader>Nutrient Distribution</SectionHeader>
            <ChartContainer>
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={nutrientData}
                    cx="50%"
                    cy="50%"
                    labelLine={true}
                    label={({ name, percent }) => `${name}: ${(percent * 100).toFixed(0)}%`}
                    outerRadius={80}
                    fill="#8884d8"
                    dataKey="value"
                  >
                    {nutrientData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip formatter={(value) => [`${value.toFixed(1)} ppm`, 'Concentration']} />
                  <Legend />
                </PieChart>
              </ResponsiveContainer>
            </ChartContainer>
          </Section>
        </TabContent>
        
        <TabContent active={activeTab === 'analytics'}>
          <Section>
            <SectionHeader>Nutrient Levels Over Time</SectionHeader>
            <ChartContainer>
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={data}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="date" />
                  <YAxis />
                  <Tooltip />
                  <Legend />
                  <Area 
                    type="monotone" 
                    dataKey="nitrogen" 
                    name="Nitrogen (ppm)" 
                    stackId="1" 
                    stroke="#3498db" 
                    fill="#3498db" 
                    fillOpacity={0.6}
                  />
                  <Area 
                    type="monotone" 
                    dataKey="phosphorus" 
                    name="Phosphorus (ppm)" 
                    stackId="1" 
                    stroke="#e67e22" 
                    fill="#e67e22" 
                    fillOpacity={0.6}
                  />
                  <Area 
                    type="monotone" 
                    dataKey="potassium" 
                    name="Potassium (ppm)" 
                    stackId="1" 
                    stroke="#27ae60" 
                    fill="#27ae60" 
                    fillOpacity={0.6}
                  />
                </AreaChart>
              </ResponsiveContainer>
            </ChartContainer>
          </Section>
          
          <Section>
            <SectionHeader>Physical Properties</SectionHeader>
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
                    dataKey="moisture" 
                    name="Moisture (%)" 
                    stroke="#3498db" 
                    strokeWidth={2}
                    dot={{ r: 4 }}
                  />
                  <Line 
                    type="monotone" 
                    dataKey="temperature" 
                    name="Temperature (°C)" 
                    stroke="#e74c3c" 
                    strokeWidth={2}
                    dot={{ r: 4 }}
                  />
                  <Line 
                    type="monotone" 
                    dataKey="pH" 
                    name="pH" 
                    stroke="#f39c12" 
                    strokeWidth={2}
                    dot={{ r: 4 }}
                  />
                </LineChart>
              </ResponsiveContainer>
            </ChartContainer>
          </Section>
        </TabContent>
        
        <TabContent active={activeTab === 'fields'}>
          <Section>
            <SectionHeader>Field Comparison</SectionHeader>
            <ChartContainer>
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={fieldData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="name" />
                  <YAxis />
                  <Tooltip />
                  <Legend />
                  <Bar dataKey="health" name="Health Score" fill="#27ae60" />
                  <Bar dataKey="diversity" name="Diversity Index" fill="#3498db" />
                  <Bar dataKey="moisture" name="Moisture (%)" fill="#9b59b6" />
                  <Bar dataKey="temperature" name="Temperature (°C)" fill="#e74c3c" />
                </BarChart>
              </ResponsiveContainer>
            </ChartContainer>
          </Section>
        </TabContent>
        
        <TabContent active={activeTab === 'recommendations'}>
          <Section>
            <SectionHeader>Personalized Recommendations</SectionHeader>
            <EnhancedRecommendations recommendations={recommendations} />
          </Section>
        </TabContent>
      </MainContent>
      
      <Footer>
        <p>Soil Microbiome Health Prediction System © 2023</p>
        <p>Using sample data from Kaggle soil microbiome datasets</p>
      </Footer>
    </DashboardContainer>
  );
};

export default DashboardPage;