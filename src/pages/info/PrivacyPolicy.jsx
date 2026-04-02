import React from 'react';
import { Breadcrumb } from '../../components/common/Breadcrumb';
import { Shield, HelpCircle } from 'lucide-react';
import '../../styles/InfoPage.css';

export const PrivacyPolicy = () => {
  return (
    <div className="info-page-container">
      <Breadcrumb 
        items={[
          { label: 'Home', href: '/' },
          { label: 'Privacy Policy', href: '#' }
        ]} 
        className="mb-8"
      />

      <div className="info-content-card animate-fade-in-up">
        <div className="info-effective-date">Last updated: {new Date().toLocaleDateString()}</div>
        <h1 className="info-title">Privacy Policy</h1>
        
        <div className="info-text">
          <h2 className="info-section-title">1. Introduction</h2>
          <p>
            Welcome to STORE. We respect your privacy and are committed to protecting your personal data. 
            This Privacy Policy will inform you as to how we look after your personal data when you visit our website 
            and tell you about your privacy rights and how the law protects you.
          </p>

          <h2 className="info-section-title">2. The Data We Collect</h2>
          <p>
            We may collect, use, store and transfer different kinds of personal data about you which we have grouped together as follows:
          </p>
          <ul className="info-list">
            <li className="info-list-item"><strong>Identity Data:</strong> includes first name, last name, username.</li>
            <li className="info-list-item"><strong>Contact Data:</strong> includes billing address, email address and telephone numbers.</li>
            <li className="info-list-item"><strong>Financial Data:</strong> includes payment card details (managed securely).</li>
          </ul>

          <h2 className="info-section-title">3. How We Use Your Data</h2>
          <p>
            We will only use your personal data when the law allows us to. Most commonly, we use it for:
          </p>
          <ul className="info-list">
            <li className="info-list-item">Fulfilling your orders and processing payments.</li>
            <li className="info-list-item">Complying with legal or regulatory obligations.</li>
            <li className="info-list-item">Improving our website and user experience.</li>
          </ul>

          <h2 className="info-section-title">4. Data Security</h2>
          <p>
            We have put in place appropriate security measures to prevent your personal data from being accidentally lost, used or accessed in an unauthorised way. 
            We limit access to your data to those who have a genuine business need to know.
          </p>
          
          <div className="info-contact-box">
             <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '0.5rem' }}>
               <Shield className="w-5 h-5 text-red-600" />
               <h3 className="info-contact-title" style={{ margin: 0 }}>Data Protection</h3>
             </div>
             <p className="info-text" style={{ fontSize: '0.875rem', margin: 0 }}>
               If you have any questions about this Privacy Policy, please contact us at 
               <a href="mailto:privacy@store.com" className="info-contact-link ml-1">privacy@store.com</a>
             </p>
          </div>
        </div>
      </div>

      <div className="premium-contact-card animate-fade-in-up" style={{ animationDelay: '200ms' }}>
        <div className="premium-contact-icon-box">
          <HelpCircle className="w-8 h-8" />
        </div>
        <h3 className="premium-contact-title">Still have questions?</h3>
        <p className="premium-contact-text">
          Our support team is available 24/7 to help you with any privacy concerns or technical questions.
        </p>
        <a href="/contact" className="btn-premium">
          Speak to Support
        </a>
      </div>
    </div>
  );
};
