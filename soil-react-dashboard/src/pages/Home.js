import React from 'react';
import styled from 'styled-components';
import { Link } from 'react-router-dom';

const HomePageContainer = styled.div`
  font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
  background-color: #f5f7fa;
  color: #333;
  min-height: 100vh;
`;

const HeroSection = styled.section`
  background: linear-gradient(135deg, #2c3e50, #3498db);
  color: white;
  padding: 4rem 2rem;
  text-align: center;
`;

const HeroContent = styled.div`
  max-width: 800px;
  margin: 0 auto;
`;

const HeroTitle = styled.h1`
  font-size: 3rem;
  margin-bottom: 1rem;
  font-weight: 700;
`;

const HeroSubtitle = styled.p`
  font-size: 1.2rem;
  margin-bottom: 2rem;
  opacity: 0.9;
`;

const CtaButton = styled(Link)`
  background: #27ae60;
  color: white;
  padding: 1rem 2rem;
  border-radius: 50px;
  text-decoration: none;
  font-weight: 600;
  font-size: 1.1rem;
  transition: all 0.3s;
  display: inline-block;
  margin: 0 1rem;
  
  &:hover {
    background: #219653;
    transform: translateY(-3px);
    box-shadow: 0 10px 20px rgba(0, 0, 0, 0.2);
  }
`;

const FeaturesSection = styled.section`
  padding: 4rem 2rem;
  background: white;
`;

const SectionTitle = styled.h2`
  text-align: center;
  font-size: 2.5rem;
  margin-bottom: 3rem;
  color: #2c3e50;
`;

const FeaturesGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 2rem;
  max-width: 1200px;
  margin: 0 auto;
`;

const FeatureCard = styled.div`
  background: #f8f9fa;
  padding: 2rem;
  border-radius: 10px;
  text-align: center;
  transition: transform 0.3s, box-shadow 0.3s;
  box-shadow: 0 5px 15px rgba(0, 0, 0, 0.05);
  
  &:hover {
    transform: translateY(-10px);
    box-shadow: 0 15px 30px rgba(0, 0, 0, 0.1);
  }
`;

const FeatureIcon = styled.div`
  font-size: 3rem;
  margin-bottom: 1rem;
  color: #27ae60;
`;

const FeatureTitle = styled.h3`
  font-size: 1.5rem;
  margin-bottom: 1rem;
  color: #2c3e50;
`;

const FeatureDescription = styled.p`
  font-size: 1rem;
  line-height: 1.6;
`;

const HowItWorksSection = styled.section`
  padding: 4rem 2rem;
  background: #f8f9fa;
`;

const StepsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 2rem;
  max-width: 1200px;
  margin: 0 auto;
`;

const Step = styled.div`
  text-align: center;
  position: relative;
`;

const StepNumber = styled.div`
  width: 50px;
  height: 50px;
  background-color: #27ae60;
  color: white;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 1.5rem;
  font-weight: bold;
  margin: 0 auto 1rem;
`;

const StepTitle = styled.h3`
  font-size: 1.3rem;
  margin-bottom: 1rem;
  color: #2c3e50;
`;

const AboutSection = styled.section`
  padding: 4rem 2rem;
  background: white;
`;

const AboutContent = styled.div`
  display: flex;
  align-items: center;
  gap: 3rem;
  max-width: 1200px;
  margin: 0 auto;
  
  @media (max-width: 768px) {
    flex-direction: column;
    text-align: center;
  }
`;

const AboutText = styled.div`
  flex: 1;
`;

const AboutTitle = styled.h2`
  font-size: 2.5rem;
  margin-bottom: 2rem;
  color: #2c3e50;
`;

const AboutDescription = styled.p`
  margin-bottom: 1.5rem;
  font-size: 1.1rem;
  line-height: 1.6;
`;

const HomePage = () => {
  return (
    <HomePageContainer>
      <HeroSection>
        <HeroContent>
          <HeroTitle>Predicting Soil Health with AI</HeroTitle>
          <HeroSubtitle>
            Advanced deep learning system for real-time soil microbiome health prediction using IoT sensors and genomic data
          </HeroSubtitle>
          <div>
            <CtaButton to="/dashboard">View Dashboard</CtaButton>
            <CtaButton to="/about">Learn More</CtaButton>
          </div>
        </HeroContent>
      </HeroSection>
      
      <FeaturesSection>
        <SectionTitle>Key Features</SectionTitle>
        <FeaturesGrid>
          <FeatureCard>
            <FeatureIcon>🧠</FeatureIcon>
            <FeatureTitle>AI-Powered Prediction</FeatureTitle>
            <FeatureDescription>
              Hybrid CNN-BiLSTM deep learning model for accurate soil health predictions
            </FeatureDescription>
          </FeatureCard>
          
          <FeatureCard>
            <FeatureIcon>🔬</FeatureIcon>
            <FeatureTitle>Microbiome Analysis</FeatureTitle>
            <FeatureDescription>
              Real-time analysis of soil microbial communities and biodiversity
            </FeatureDescription>
          </FeatureCard>
          
          <FeatureCard>
            <FeatureIcon>🌱</FeatureIcon>
            <FeatureTitle>Sustainable Farming</FeatureTitle>
            <FeatureDescription>
              Optimize resource usage and promote regenerative agriculture practices
            </FeatureDescription>
          </FeatureCard>
          
          <FeatureCard>
            <FeatureIcon>⚡</FeatureIcon>
            <FeatureTitle>Real-time Monitoring</FeatureTitle>
            <FeatureDescription>
              Continuous monitoring with IoT sensors and instant alerts
            </FeatureDescription>
          </FeatureCard>
        </FeaturesGrid>
      </FeaturesSection>
      
      <HowItWorksSection>
        <SectionTitle>How It Works</SectionTitle>
        <StepsGrid>
          <Step>
            <StepNumber>1</StepNumber>
            <StepTitle>Data Collection</StepTitle>
            <FeatureDescription>
              IoT sensors collect real-time soil data (moisture, pH, nutrients)
            </FeatureDescription>
          </Step>
          
          <Step>
            <StepNumber>2</StepNumber>
            <StepTitle>Genomic Analysis</StepTitle>
            <FeatureDescription>
              16S rRNA sequencing provides microbial community profiling
            </FeatureDescription>
          </Step>
          
          <Step>
            <StepNumber>3</StepNumber>
            <StepTitle>AI Prediction</StepTitle>
            <FeatureDescription>
              Deep learning model predicts soil health and productivity
            </FeatureDescription>
          </Step>
          
          <Step>
            <StepNumber>4</StepNumber>
            <StepTitle>Actionable Insights</StepTitle>
            <FeatureDescription>
              Receive recommendations for optimal soil management
            </FeatureDescription>
          </Step>
        </StepsGrid>
      </HowItWorksSection>
      
      <AboutSection>
        <AboutContent>
          <AboutText>
            <AboutTitle>Revolutionizing Agriculture</AboutTitle>
            <AboutDescription>
              Our Soil Microbiome Health Prediction system combines cutting-edge artificial intelligence 
              with agricultural science to provide farmers with unprecedented insights into soil health. 
              By integrating real-time sensor data with genomic analysis, we enable precision agriculture 
              that maximizes productivity while minimizing environmental impact.
            </AboutDescription>
            <AboutDescription>
              This innovative approach supports the United Nations Sustainable Development Goals by 
              promoting sustainable farming practices that protect our planet's precious soil resources 
              while ensuring food security for future generations.
            </AboutDescription>
            <CtaButton to="/contact">Get In Touch</CtaButton>
          </AboutText>
        </AboutContent>
      </AboutSection>
    </HomePageContainer>
  );
};

export default HomePage;