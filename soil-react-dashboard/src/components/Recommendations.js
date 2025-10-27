import React from 'react';
import styled from 'styled-components';

const RecommendationsContainer = styled.div`
  margin: 2rem 0;
`;

const RecommendationCard = styled.div`
  background: ${props => {
    switch(props.type) {
      case 'critical': return '#fadbd8';
      case 'warning': return '#fef5e7';
      case 'info': return '#e8f4fc';
      case 'success': return '#e8f6f3';
      default: return '#f8f9fa';
    }
  }};
  border-left: 4px solid ${props => {
    switch(props.type) {
      case 'critical': return '#e74c3c';
      case 'warning': return '#f39c12';
      case 'info': return '#3498db';
      case 'success': return '#27ae60';
      default: return '#7f8c8d';
    }
  }};
  padding: 1rem;
  border-radius: 0 4px 4px 0;
  margin: 1rem 0;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.05);
`;

const RecommendationHeader = styled.div`
  display: flex;
  align-items: center;
  gap: 0.5rem;
  margin-bottom: 0.5rem;
`;

const RecommendationIcon = styled.span`
  font-size: 1.2rem;
`;

const RecommendationTitle = styled.h3`
  margin: 0;
  font-size: 1.1rem;
  color: ${props => {
    switch(props.type) {
      case 'critical': return '#c0392b';
      case 'warning': return '#d35400';
      case 'info': return '#2980b9';
      case 'success': return '#27ae60';
      default: return '#7f8c8d';
    }
  }};
`;

const RecommendationContent = styled.p`
  margin: 0.5rem 0;
  line-height: 1.5;
`;

const RecommendationPriority = styled.span`
  background: ${props => {
    switch(props.priority) {
      case 'high': return '#e74c3c';
      case 'medium': return '#f39c12';
      case 'low': return '#27ae60';
      default: return '#7f8c8d';
    }
  }};
  color: white;
  padding: 0.2rem 0.5rem;
  border-radius: 12px;
  font-size: 0.8rem;
  font-weight: 500;
`;

const RecommendationAction = styled.button`
  background: #3498db;
  color: white;
  border: none;
  padding: 0.5rem 1rem;
  border-radius: 4px;
  cursor: pointer;
  font-weight: 500;
  margin-top: 0.5rem;
  transition: background 0.3s;
  
  &:hover {
    background: #2980b9;
  }
`;

const EnhancedRecommendations = ({ recommendations }) => {
  // Enhanced recommendation generation with more detailed advice
  const generateEnhancedRecommendations = (health, diversity, moisture, pH, nitrogen, phosphorus, potassium, temperature) => {
    const enhancedRecs = [];
    
    // Soil Health Recommendations
    if (health < 0.5) {
      enhancedRecs.push({
        type: 'critical',
        priority: 'high',
        title: 'Critical Soil Health Issue',
        message: 'Soil health is severely compromised. Immediate action required to prevent further degradation.',
        actions: [
          'Conduct comprehensive soil testing',
          'Apply organic compost (2-3 tons/acre)',
          'Consider cover cropping with legumes',
          'Reduce tillage practices'
        ]
      });
    } else if (health < 0.7) {
      enhancedRecs.push({
        type: 'warning',
        priority: 'medium',
        title: 'Soil Health Improvement Needed',
        message: 'Soil health is below optimal levels. Implement improvement strategies for better results.',
        actions: [
          'Add organic matter (compost or manure)',
          'Practice crop rotation',
          'Reduce chemical inputs',
          'Monitor soil moisture regularly'
        ]
      });
    } else {
      enhancedRecs.push({
        type: 'success',
        priority: 'low',
        title: 'Good Soil Health',
        message: 'Soil health is in good condition. Continue current management practices.',
        actions: [
          'Maintain current organic matter inputs',
          'Continue crop rotation practices',
          'Monitor soil health quarterly'
        ]
      });
    }
    
    // Microbial Diversity Recommendations
    if (diversity < 4.0) {
      enhancedRecs.push({
        type: 'critical',
        priority: 'high',
        title: 'Low Microbial Diversity',
        message: 'Microbial community is severely limited. Biodiversity is crucial for nutrient cycling and soil resilience.',
        actions: [
          'Plant diverse cover crops',
          'Apply microbial inoculants',
          'Reduce pesticide use',
          'Add compost teas'
        ]
      });
    } else if (diversity < 6.0) {
      enhancedRecs.push({
        type: 'warning',
        priority: 'medium',
        title: 'Moderate Microbial Diversity',
        message: 'Microbial diversity could be improved to enhance soil functions.',
        actions: [
          'Introduce cover crop mixtures',
          'Apply organic amendments',
          'Rotate crop families',
          'Reduce soil compaction'
        ]
      });
    }
    
    // Moisture Recommendations
    if (moisture < 15) {
      enhancedRecs.push({
        type: 'critical',
        priority: 'high',
        title: 'Severe Water Stress',
        message: 'Soil moisture is critically low. Plants are under severe water stress.',
        actions: [
          'Implement drip irrigation',
          'Add mulch to retain moisture',
          'Improve soil organic matter',
          'Consider drought-resistant crops'
        ]
      });
    } else if (moisture < 25) {
      enhancedRecs.push({
        type: 'warning',
        priority: 'medium',
        title: 'Low Soil Moisture',
        message: 'Soil moisture is below optimal levels for most crops.',
        actions: [
          'Increase irrigation frequency',
          'Apply organic mulch',
          'Improve soil water retention',
          'Monitor moisture daily'
        ]
      });
    } else if (moisture > 45) {
      enhancedRecs.push({
        type: 'warning',
        priority: 'medium',
        title: 'Excessive Soil Moisture',
        message: 'Soil is waterlogged, which can lead to root diseases and nutrient leaching.',
        actions: [
          'Improve drainage systems',
          'Reduce irrigation frequency',
          'Aerate compacted areas',
          'Consider raised beds'
        ]
      });
    }
    
    // pH Recommendations
    if (pH < 5.5) {
      enhancedRecs.push({
        type: 'critical',
        priority: 'high',
        title: 'Highly Acidic Soil',
        message: 'Soil pH is too acidic for most crops. Nutrient availability is severely limited.',
        actions: [
          'Apply agricultural lime (2-3 tons/acre)',
          'Add wood ash sparingly',
          'Plant acid-loving cover crops',
          'Retest pH in 3 months'
        ]
      });
    } else if (pH < 6.0) {
      enhancedRecs.push({
        type: 'warning',
        priority: 'medium',
        title: 'Acidic Soil',
        message: 'Soil pH is on the acidic side, limiting nutrient availability.',
        actions: [
          'Apply lime at recommended rates',
          'Use calcitic lime for pH adjustment',
          'Plant legume cover crops',
          'Monitor pH quarterly'
        ]
      });
    } else if (pH > 8.0) {
      enhancedRecs.push({
        type: 'critical',
        priority: 'high',
        title: 'Highly Alkaline Soil',
        message: 'Soil pH is too alkaline, causing nutrient deficiencies.',
        actions: [
          'Apply sulfur or aluminum sulfate',
          'Add organic matter regularly',
          'Use acidifying fertilizers',
          'Plant alkaline-tolerant crops'
        ]
      });
    } else if (pH > 7.5) {
      enhancedRecs.push({
        type: 'warning',
        priority: 'medium',
        title: 'Slightly Alkaline Soil',
        message: 'Soil pH is slightly high, which may limit nutrient uptake.',
        actions: [
          'Apply sulfur at low rates',
          'Add compost regularly',
          'Use acidifying amendments',
          'Monitor pH changes'
        ]
      });
    }
    
    // Nutrient Recommendations
    if (nitrogen < 15) {
      enhancedRecs.push({
        type: 'warning',
        priority: 'medium',
        title: 'Low Nitrogen Levels',
        message: 'Nitrogen is essential for plant growth and protein synthesis.',
        actions: [
          'Apply organic nitrogen sources (compost, manure)',
          'Plant nitrogen-fixing cover crops',
          'Use slow-release fertilizers',
          'Monitor leaf color for deficiency signs'
        ]
      });
    }
    
    if (phosphorus < 8) {
      enhancedRecs.push({
        type: 'warning',
        priority: 'medium',
        title: 'Low Phosphorus Levels',
        message: 'Phosphorus is crucial for root development and energy transfer.',
        actions: [
          'Apply rock phosphate or bone meal',
          'Use mycorrhizal fungi inoculants',
          'Maintain optimal pH for phosphorus availability',
          'Consider foliar phosphorus sprays'
        ]
      });
    }
    
    if (potassium < 40) {
      enhancedRecs.push({
        type: 'warning',
        priority: 'medium',
        title: 'Low Potassium Levels',
        message: 'Potassium is essential for water regulation and disease resistance.',
        actions: [
          'Apply potassium sulfate or kelp meal',
          'Use wood ash (if pH allows)',
          'Add compost rich in potassium',
          'Monitor for deficiency symptoms'
        ]
      });
    }
    
    // Temperature Recommendations
    if (temperature < 10) {
      enhancedRecs.push({
        type: 'info',
        priority: 'low',
        title: 'Cool Soil Conditions',
        message: 'Cool soil temperatures may slow nutrient uptake and microbial activity.',
        actions: [
          'Use black plastic mulch to warm soil',
          'Plant cold-tolerant varieties',
          'Delay planting until soil warms',
          'Consider season extension tools'
        ]
      });
    } else if (temperature > 30) {
      enhancedRecs.push({
        type: 'warning',
        priority: 'medium',
        title: 'High Soil Temperature',
        message: 'High soil temperatures can stress plants and reduce microbial activity.',
        actions: [
          'Apply organic mulch for cooling',
          'Increase irrigation frequency',
          'Plant shade-tolerant varieties',
          'Consider drought-resistant crops'
        ]
      });
    }
    
    // General Recommendations
    if (enhancedRecs.length === 0) {
      enhancedRecs.push({
        type: 'success',
        priority: 'low',
        title: 'Optimal Soil Conditions',
        message: 'Your soil conditions are in excellent range for most crops.',
        actions: [
          'Continue current management practices',
          'Monitor soil health quarterly',
          'Keep detailed records of inputs and yields',
          'Consider soil testing annually'
        ]
      });
    }
    
    return enhancedRecs;
  };
  
  // If we have actual data, generate enhanced recommendations
  if (recommendations && recommendations.length > 0 && recommendations[0].health) {
    const enhancedRecs = generateEnhancedRecommendations(
      recommendations[0].health,
      recommendations[0].diversity,
      recommendations[0].moisture,
      recommendations[0].pH,
      recommendations[0].nitrogen,
      recommendations[0].phosphorus,
      recommendations[0].potassium,
      recommendations[0].temperature
    );
    
    return (
      <RecommendationsContainer>
        {enhancedRecs.map((rec, index) => (
          <RecommendationCard key={index} type={rec.type}>
            <RecommendationHeader>
              <RecommendationIcon>
                {rec.type === 'critical' && '🔴'}
                {rec.type === 'warning' && '🟡'}
                {rec.type === 'info' && '🔵'}
                {rec.type === 'success' && '🟢'}
              </RecommendationIcon>
              <RecommendationTitle type={rec.type}>{rec.title}</RecommendationTitle>
              <RecommendationPriority priority={rec.priority}>
                {rec.priority.toUpperCase()}
              </RecommendationPriority>
            </RecommendationHeader>
            <RecommendationContent>{rec.message}</RecommendationContent>
            {rec.actions && rec.actions.length > 0 && (
              <div>
                <strong>Suggested Actions:</strong>
                <ul>
                  {rec.actions.map((action, i) => (
                    <li key={i}>{action}</li>
                  ))}
                </ul>
              </div>
            )}
            <RecommendationAction>Save Recommendation</RecommendationAction>
          </RecommendationCard>
        ))}
      </RecommendationsContainer>
    );
  }
  
  // If we have simple recommendations, display them
  return (
    <RecommendationsContainer>
      {recommendations.map((rec, index) => (
        <RecommendationCard key={index} type={rec.type}>
          <RecommendationHeader>
            <RecommendationIcon>
              {rec.type === 'critical' && '🔴'}
              {rec.type === 'warning' && '🟡'}
              {rec.type === 'info' && '🔵'}
              {rec.type === 'success' && '🟢'}
            </RecommendationIcon>
            <RecommendationTitle type={rec.type}>
              {rec.title || (rec.type === 'critical' ? 'Critical Issue' : 
                            rec.type === 'warning' ? 'Warning' : 
                            rec.type === 'info' ? 'Information' : 'Success')}
            </RecommendationTitle>
            {rec.priority && (
              <RecommendationPriority priority={rec.priority}>
                {rec.priority.toUpperCase()}
              </RecommendationPriority>
            )}
          </RecommendationHeader>
          <RecommendationContent>{rec.message}</RecommendationContent>
          {rec.actions && rec.actions.length > 0 && (
            <div>
              <strong>Suggested Actions:</strong>
              <ul>
                {rec.actions.map((action, i) => (
                  <li key={i}>{action}</li>
                ))}
              </ul>
            </div>
          )}
          <RecommendationAction>Save Recommendation</RecommendationAction>
        </RecommendationCard>
      ))}
    </RecommendationsContainer>
  );
};

export default EnhancedRecommendations;