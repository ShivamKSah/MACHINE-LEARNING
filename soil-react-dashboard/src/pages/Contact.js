import React, { useState } from 'react';
import styled from 'styled-components';

const ContactPageContainer = styled.div`
  font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
  background-color: #f5f7fa;
  color: #333;
  min-height: 100vh;
  padding: 2rem;
`;

const ContactContent = styled.div`
  max-width: 1200px;
  margin: 0 auto;
  background: white;
  border-radius: 10px;
  box-shadow: 0 4px 15px rgba(0, 0, 0, 0.08);
  padding: 2rem;
`;

const SectionTitle = styled.h2`
  color: #2c3e50;
  margin-top: 0;
  padding-bottom: 0.5rem;
  border-bottom: 2px solid #eee;
`;

const ContactGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 3rem;
  margin: 2rem 0;
`;

const ContactInfo = styled.div`
  h3 {
    color: #2c3e50;
    margin-top: 0;
  }
  
  p {
    margin: 0.5rem 0;
    display: flex;
    align-items: center;
    gap: 0.5rem;
  }
`;

const ContactIcon = styled.span`
  font-size: 1.2rem;
  color: #3498db;
  width: 24px;
`;

const ContactForm = styled.form`
  display: flex;
  flex-direction: column;
  gap: 1rem;
`;

const FormInput = styled.input`
  padding: 0.8rem;
  border: 1px solid #ddd;
  border-radius: 4px;
  font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
  font-size: 1rem;
  
  &:focus {
    outline: none;
    border-color: #3498db;
    box-shadow: 0 0 0 2px rgba(52, 152, 219, 0.2);
  }
`;

const FormTextarea = styled.textarea`
  padding: 0.8rem;
  border: 1px solid #ddd;
  border-radius: 4px;
  font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
  font-size: 1rem;
  min-height: 150px;
  resize: vertical;
  
  &:focus {
    outline: none;
    border-color: #3498db;
    box-shadow: 0 0 0 2px rgba(52, 152, 219, 0.2);
  }
`;

const FormButton = styled.button`
  background: #3498db;
  color: white;
  border: none;
  padding: 1rem;
  border-radius: 4px;
  cursor: pointer;
  font-weight: 500;
  font-size: 1rem;
  transition: background 0.3s;
  
  &:hover {
    background: #2980b9;
  }
  
  &:disabled {
    background: #bdc3c7;
    cursor: not-allowed;
  }
`;

const FormSuccess = styled.div`
  background: #e8f6f3;
  border-left: 4px solid #27ae60;
  padding: 1rem;
  border-radius: 0 4px 4px 0;
  margin: 1rem 0;
`;

const FormError = styled.div`
  background: #fadbd8;
  border-left: 4px solid #e74c3c;
  padding: 1rem;
  border-radius: 0 4px 4px 0;
  margin: 1rem 0;
`;

const FaqSection = styled.div`
  margin: 3rem 0;
`;

const FaqItem = styled.div`
  margin-bottom: 1rem;
  border: 1px solid #eee;
  border-radius: 8px;
  overflow: hidden;
`;

const FaqQuestion = styled.div`
  background: #f8f9fa;
  padding: 1rem;
  font-weight: 600;
  cursor: pointer;
  display: flex;
  justify-content: space-between;
  align-items: center;
`;

const FaqAnswer = styled.div`
  padding: 1rem;
  background: white;
  border-top: 1px solid #eee;
`;

const ContactPage = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });
  
  const [formStatus, setFormStatus] = useState(''); // 'success', 'error', or ''
  const [faqOpen, setFaqOpen] = useState({});
  
  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };
  
  const handleSubmit = (e) => {
    e.preventDefault();
    // In a real application, this would send the form data to a server
    console.log('Form submitted:', formData);
    setFormStatus('success');
    setFormData({ name: '', email: '', subject: '', message: '' });
    
    // Reset success message after 5 seconds
    setTimeout(() => {
      setFormStatus('');
    }, 5000);
  };
  
  const toggleFaq = (index) => {
    setFaqOpen(prev => ({
      ...prev,
      [index]: !prev[index]
    }));
  };
  
  const faqs = [
    {
      question: "How accurate are your soil health predictions?",
      answer: "Our predictions have been validated against field measurements with an accuracy rate of 85-90%. We continuously improve our models with new data and scientific findings."
    },
    {
      question: "What sensors do you recommend for data collection?",
      answer: "We support a wide range of commercial soil sensors including moisture, temperature, pH, and NPK sensors. We provide specific recommendations based on your soil type and crops."
    },
    {
      question: "How often should I collect soil samples for genomic analysis?",
      answer: "For most applications, we recommend quarterly sampling to capture seasonal variations. For intensive monitoring, monthly sampling may be beneficial."
    },
    {
      question: "Can I integrate your system with my existing farm management software?",
      answer: "Yes, our system provides APIs that can integrate with most farm management platforms. We also offer direct integrations with popular agricultural software."
    },
    {
      question: "What is the cost of implementing your system?",
      answer: "Costs vary based on farm size and requirements. We offer tiered pricing from $500/acre/year for basic monitoring to $1500/acre/year for comprehensive analysis."
    }
  ];
  
  return (
    <ContactPageContainer>
      <ContactContent>
        <h1>Contact Us</h1>
        
        <ContactGrid>
          <div>
            <SectionTitle>Get In Touch</SectionTitle>
            <ContactInfo>
              <h3>Contact Information</h3>
              <p>
                <ContactIcon>📧</ContactIcon>
                vp2431@srmist.edu.in
              </p>
              <p>
                <ContactIcon>📞</ContactIcon>
                +91 7063472839
              </p>
              <p>
                <ContactIcon>🏢</ContactIcon>
                SRMIST, Tiruchirappalli, Tamil Nadu, Irungalur-62110, India
              </p>
              <p>
                <ContactIcon>🌐</ContactIcon>
                www.soilhealth.com
              </p>
            </ContactInfo>
            
            <ContactInfo>
              <h3>Business Hours</h3>
              <p>
                <ContactIcon>🕒</ContactIcon>
                Monday - Friday: 9:00 AM - 6:00 PM
              </p>
              <p>
                <ContactIcon>🕒</ContactIcon>
                Saturday: 10:00 AM - 4:00 PM
              </p>
              <p>
                <ContactIcon>🕒</ContactIcon>
                Sunday: Closed
              </p>
            </ContactInfo>
          </div>
          
          <div>
            <SectionTitle>Send a Message</SectionTitle>
            {formStatus === 'success' && (
              <FormSuccess>
                Thank you for your message! We'll get back to you within 24 hours.
              </FormSuccess>
            )}
            {formStatus === 'error' && (
              <FormError>
                There was an error sending your message. Please try again.
              </FormError>
            )}
            <ContactForm onSubmit={handleSubmit}>
              <FormInput
                type="text"
                name="name"
                placeholder="Your Name"
                value={formData.name}
                onChange={handleInputChange}
                required
              />
              <FormInput
                type="email"
                name="email"
                placeholder="Your Email"
                value={formData.email}
                onChange={handleInputChange}
                required
              />
              <FormInput
                type="text"
                name="subject"
                placeholder="Subject"
                value={formData.subject}
                onChange={handleInputChange}
                required
              />
              <FormTextarea
                name="message"
                placeholder="Your Message"
                value={formData.message}
                onChange={handleInputChange}
                required
              />
              <FormButton type="submit">Send Message</FormButton>
            </ContactForm>
          </div>
        </ContactGrid>
        
        <FaqSection>
          <SectionTitle>Frequently Asked Questions</SectionTitle>
          {faqs.map((faq, index) => (
            <FaqItem key={index}>
              <FaqQuestion onClick={() => toggleFaq(index)}>
                <span>{faq.question}</span>
                <span>{faqOpen[index] ? '−' : '+'}</span>
              </FaqQuestion>
              {faqOpen[index] && (
                <FaqAnswer>{faq.answer}</FaqAnswer>
              )}
            </FaqItem>
          ))}
        </FaqSection>
      </ContactContent>
    </ContactPageContainer>
  );
};

export default ContactPage;