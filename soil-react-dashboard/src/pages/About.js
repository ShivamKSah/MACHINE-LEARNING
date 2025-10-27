import React from 'react';
import styled from 'styled-components';

const AboutPageContainer = styled.div`
  font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
  background-color: #f5f7fa;
  color: #333;
  min-height: 100vh;
  padding: 2rem;
`;

const AboutContent = styled.div`
  max-width: 1200px;
  margin: 0 auto;
  background: white;
  border-radius: 10px;
  box-shadow: 0 4px 15px rgba(0, 0, 0, 0.08);
  padding: 2rem;
`;

const SectionTitle = styled.h2`
  color: #2c3e50;
  margin-top: 2rem;
  padding-bottom: 0.5rem;
  border-bottom: 2px solid #eee;
`;

const SectionContent = styled.div`
  line-height: 1.6;
  margin-bottom: 2rem;
`;

const TeamGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 2rem;
  margin: 2rem 0;
`;

const TeamMember = styled.div`
  text-align: center;
  padding: 1.5rem;
  background: #f8f9fa;
  border-radius: 10px;
  box-shadow: 0 5px 15px rgba(0, 0, 0, 0.05);
`;

const MemberImage = styled.div`
  width: 100px;
  height: 100px;
  background: #3498db;
  border-radius: 50%;
  margin: 0 auto 1rem;
  display: flex;
  align-items: center;
  justify-content: center;
  color: white;
  font-size: 2rem;
`;

const MemberName = styled.h3`
  margin: 1rem 0 0.5rem;
  color: #2c3e50;
`;

const MemberRole = styled.p`
  color: #7f8c8d;
  font-style: italic;
`;

const TechnologyGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 1rem;
  margin: 2rem 0;
`;

const TechnologyCard = styled.div`
  background: #e8f4fc;
  padding: 1rem;
  border-radius: 8px;
  text-align: center;
  font-weight: 500;
`;

const AboutPage = () => {
  return (
    <AboutPageContainer>
      <AboutContent>
        <h1>About Soil Microbiome Health Prediction</h1>
        
        <SectionContent>
          <p>
            The Soil Microbiome Health Prediction system is an innovative agricultural technology solution 
            that leverages artificial intelligence, IoT sensors, and genomic analysis to provide real-time 
            insights into soil health. Our mission is to empower farmers and agricultural professionals 
            with data-driven recommendations to optimize soil management practices and promote sustainable 
            farming.
          </p>
        </SectionContent>
        
        <SectionTitle>Our Technology</SectionTitle>
        <SectionContent>
          <p>
            Our system combines cutting-edge technologies to deliver comprehensive soil health monitoring:
          </p>
          <TechnologyGrid>
            <TechnologyCard>Deep Learning Models</TechnologyCard>
            <TechnologyCard>IoT Sensor Networks</TechnologyCard>
            <TechnologyCard>Genomic Sequencing</TechnologyCard>
            <TechnologyCard>Real-time Analytics</TechnologyCard>
            <TechnologyCard>Predictive Modeling</TechnologyCard>
            <TechnologyCard>Explainable AI</TechnologyCard>
          </TechnologyGrid>
          <p>
            By integrating these technologies, we provide a holistic view of soil health that goes beyond 
            traditional soil testing methods, offering predictive insights and actionable recommendations.
          </p>
        </SectionContent>
        
        <SectionTitle>Our Team</SectionTitle>
        <TeamGrid>
          <TeamMember>
            <MemberImage>👨‍🔬</MemberImage>
            <MemberName>Vansh Pradhan</MemberName>
            <MemberRole>Chief Scientist</MemberRole>
            <p>Soil microbiology and genomics research.</p>
          </TeamMember>
          
          <TeamMember>
            <MemberImage>👨‍💻</MemberImage>
            <MemberName>Harshvardhan Singh</MemberName>
            <MemberRole></MemberRole>
            <p>Machine learning focused on agricultural applications.</p>
          </TeamMember>
          
          <TeamMember>
            <MemberImage>👩‍🌾</MemberImage>
            <MemberName>Shashi Kumar</MemberName>
            <MemberRole>Agricultural Specialist</MemberRole>
            <p>sensor networks and real-time data collection.</p>
          </TeamMember>
          
          <TeamMember>
            <MemberImage>👨‍🔧</MemberImage>
            <MemberName>Shashi Kumar</MemberName>
            <MemberRole>IoT Systems Engineer</MemberRole>
            <p>Expert in sensor networks and real-time data collection.</p>
          </TeamMember>
        </TeamGrid>
        
        <SectionTitle>Our Impact</SectionTitle>
        <SectionContent>
          <p>
            Since our launch, we've helped farmers across the globe improve their soil health management:
          </p>
          <ul>
            <li>Increased crop yields by an average of 15-25%</li>
            <li>Reduced fertilizer usage by up to 30%</li>
            <li>Improved soil organic matter content by 2-4%</li>
            <li>Enhanced water retention and reduced irrigation needs</li>
            <li>Supported sustainable farming practices on over 10,000 acres</li>
          </ul>
          <p>
            Our technology aligns with the United Nations Sustainable Development Goals, particularly 
            Zero Hunger (SDG 2), Climate Action (SDG 13), and Life on Land (SDG 15).
          </p>
        </SectionContent>
        
        <SectionTitle>Research & Development</SectionTitle>
        <SectionContent>
          <p>
            Our system is backed by extensive research and continuous development:
          </p>
          <ul>
            <li>Partnership with leading agricultural universities</li>
            <li>Continuous model improvement with new data</li>
            <li>Integration of latest scientific findings</li>
            <li>Regular validation against field measurements</li>
            <li>Collaboration with farmer networks for real-world testing</li>
          </ul>
          <p>
            We're committed to advancing the field of precision agriculture through innovation and 
            collaboration with the global agricultural community.
          </p>
        </SectionContent>
      </AboutContent>
    </AboutPageContainer>
  );
};

export default AboutPage;