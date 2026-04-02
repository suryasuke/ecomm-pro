import React, { useState } from 'react';
import { ChevronDown, HelpCircle } from 'lucide-react';
import { Breadcrumb } from '../../components/common/Breadcrumb';
import '../../styles/InfoPage.css';

const faqs = [
  {
    category: "Orders & Shipping",
    questions: [
      {
        q: "How long does shipping take?",
        a: "Standard shipping takes 3-5 business days. Express shipping takes 1-2 business days depending on your location. International orders may take 7-14 business days."
      },
      {
        q: "How do I track my order?",
        a: "Once your order ships, you will receive a tracking number via email. You can also view your order status by logging into your account and clicking on 'My Orders'."
      },
      {
        q: "What are the shipping costs?",
        a: "We offer free standard shipping on all orders over $150. For orders below $150, a flat rate of $9.99 applies. Express shipping rates are calculated at checkout."
      }
    ]
  },
  {
    category: "Payments & Security",
    questions: [
      {
        q: "What payment methods do you accept?",
        a: "We accept all major credit cards (Visa, Mastercard, American Express), PayPal, Apple Pay, and Google Pay. We also offer buy-now-pay-later options through Affirm."
      },
      {
        q: "Is my payment information secure?",
        a: "Absolutely. We use industry-standard SSL encryption and never store your full credit card details. All transactions are processed through secure, PCI-compliant gateways."
      }
    ]
  },
  {
    category: "Returns & Exchanges",
    questions: [
      {
        q: "What is your return policy?",
        a: "We offer a 30-day return window for all unused items in their original packaging. Please refer to our Returns page for full details and restrictions."
      },
      {
        q: "How long does the refund process take?",
        a: "Once we receive and inspect your return, we usually process your refund within 3-5 business days. The funds will appear in your account depending on your bank's policy."
      }
    ]
  },
  {
    category: "Account & Technical",
    questions: [
      {
        q: "I forgot my password. How do I reset it?",
        a: "Click on the 'Forgot Password' link on the login page. Enter your email address, and we'll send you a link to create a new password."
      },
      {
        q: "Can I cancel my order after it's placed?",
        a: "Orders can be cancelled within 1 hour of placement. After that, the processing begins, and we may not be able to stop the shipment. In such cases, you can initiate a return once the item arrives."
      }
    ]
  }
];

export const FAQ = () => {
  const [openId, setOpenId] = useState(null);

  const toggleOpen = (id) => {
    setOpenId(openId === id ? null : id);
  };

  return (
    <div className="info-page-container">
      <Breadcrumb 
        items={[
          { label: 'Home', href: '/' },
          { label: 'FAQ', href: '#' }
        ]} 
        className="mb-8"
      />

      <div className="faq-header">
        <h1 className="faq-title">Frequently Asked Questions</h1>
        <p className="faq-subtitle">
          Find answers to common questions about orders, shipping, payments, and our services.
        </p>
      </div>

      <div className="faq-content">
        {faqs.map((group, groupIndex) => (
          <div key={groupIndex} className="faq-group animate-fade-in-up" style={{ animationDelay: `${groupIndex * 100}ms` }}>
            <h2 className="faq-group-title">
              {group.category}
            </h2>
            <div className="faq-list">
              {group.questions.map((faq, index) => {
                const id = `${groupIndex}-${index}`;
                const isOpen = openId === id;
                return (
                  <div key={index} className="faq-item">
                    <button
                      onClick={() => toggleOpen(id)}
                      className="faq-question-btn"
                    >
                      <span className={`faq-question-text ${isOpen ? 'active' : ''}`}>
                        {faq.q}
                      </span>
                      <ChevronDown className={`faq-icon ${isOpen ? 'active' : ''}`} size={20} />
                    </button>
                    <div 
                      className="faq-answer-container"
                      style={{ maxHeight: isOpen ? '500px' : '0' }}
                    >
                      <div className="faq-answer-content">
                        {faq.a}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        ))}
      </div>
      
      <div className="faq-footer-card">
        <div className="premium-contact-icon-box">
          <HelpCircle className="w-8 h-8" />
        </div>
        <h3 className="premium-contact-title">Still have questions?</h3>
        <p className="premium-contact-text">
          Can't find the answer you're looking for? Our dedicated support team is here to help you 24/7.
        </p>
        <a href="/contact" className="btn-premium">
          Contact Support
        </a>
      </div>
    </div>
  );
};
