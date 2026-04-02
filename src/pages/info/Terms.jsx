import React from 'react';
import { Breadcrumb } from '../../components/common/Breadcrumb';
import { Scale, HelpCircle } from 'lucide-react';
import '../../styles/InfoPage.css';

export const Terms = () => {
  return (
    <div className="info-page-container">
      <Breadcrumb 
        items={[
          { label: 'Home', href: '/' },
          { label: 'Terms of Service', href: '#' }
        ]} 
        className="mb-8"
      />

      <div className="info-content-card animate-fade-in-up">
        <div className="info-effective-date">Effective Date: January 1, 2026</div>
        <h1 className="info-title">Terms of Service</h1>
        
        <div className="info-text">
          <p>
            Please read these Terms of Service ("Terms", "Terms of Service") carefully before using the STORE platform 
            operated by STORE Inc. ("us", "we", or "our").
          </p>

          <h2 className="info-section-title">1. Acceptance of Terms</h2>
          <p>
            By accessing or using our service, you agree to be bound by these Terms. If you disagree with any part of the terms, 
            you may not access the service.
          </p>

          <h2 className="info-section-title">2. Purchases and Billing</h2>
          <p>
            If you wish to purchase any product made available through our Store, you may be asked to supply certain 
            information relevant to your Purchase including, without limitation, your credit card number, the expiration date, 
            your billing address, and your shipping information.
          </p>
          <p>
            You represent and warrant that you have the legal right to use any payment method(s) in connection with any Purchase and that the information you supply is true, correct and complete.
          </p>

          <h2 className="info-section-title">3. Accounts</h2>
          <p>
            When you create an account with us, you must provide information that is accurate, complete, and current at all times. 
            Failure to do so constitutes a breach of the Terms, which may result in immediate termination of your account on our Service.
          </p>

          <h2 className="info-section-title">4. Intellectual Property</h2>
          <p>
            The Service and its original content, features and functionality are and will remain the exclusive property of STORE Inc. 
            and its licensors. Our trademarks and trade dress may not be used in connection with any product or service without the prior written consent.
          </p>

          <h2 className="info-section-title">5. Governing Law</h2>
          <p>
            These Terms shall be governed and construed in accordance with the laws of the United States, without regard to its conflict of law provisions.
          </p>

          <div className="info-contact-box">
             <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '0.5rem' }}>
               <Scale className="w-5 h-5 text-red-600" />
               <h3 className="info-contact-title" style={{ margin: 0 }}>Legal Inquiries</h3>
             </div>
             <p className="info-text" style={{ fontSize: '0.875rem', margin: 0 }}>
               For any questions regarding these terms, please contact us at 
               <a href="mailto:legal@store.com" className="info-contact-link ml-1">legal@store.com</a>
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
          Our support team is available 24/7 to help you with any technical questions or account issues.
        </p>
        <a href="/contact" className="btn-premium">
          Contact Support
        </a>
      </div>
    </div>
  );
};
