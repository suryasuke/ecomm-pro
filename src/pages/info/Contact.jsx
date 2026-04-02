import React, { useState } from 'react';
import { Mail, Phone, MapPin, Send, MessageSquare } from 'lucide-react';
import { Breadcrumb } from '../../components/common/Breadcrumb';
import { useToast } from '../../components/common/ToastNotification';
import '../../styles/InfoPage.css';

export const Contact = () => {
  const [formData, setFormData] = useState({ name: '', email: '', subject: '', message: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { addToast } = useToast();

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    // Simulate API call
    setTimeout(() => {
      setIsSubmitting(false);
      addToast('Your message has been sent successfully!', 'success');
      setFormData({ name: '', email: '', subject: '', message: '' });
    }, 1500);
  };

  return (
    <div className="info-page-container">
      <Breadcrumb 
        items={[
          { label: 'Home', href: '/' },
          { label: 'Contact Us', href: '#' }
        ]} 
        className="mb-8"
      />

      <div className="faq-header animate-reveal">
        <h1 className="faq-title">Get in Touch</h1>
        <p className="faq-subtitle">
          Have a question or just want to say hi? Our team is here to help you with anything you need.
        </p>
      </div>

      <div className="contact-layout-modern">
        
        {/* Contact info cards */}
        <div className="contact-info-grid">
          <div className="modern-card animate-reveal delay-100">
            <div className="contact-marker mb-4">
              <MapPin className="w-6 h-6" />
            </div>
            <h3 className="font-bold text-xl mb-2">Visit Us</h3>
            <p className="text-gray-500 text-sm leading-relaxed">
              123 E-Commerce St.<br/>
              Suite 100, San Francisco<br/>
              CA 94107, USA
            </p>
          </div>

          <div className="modern-card animate-reveal delay-200">
            <div className="contact-marker mb-4">
              <Phone className="w-6 h-6" />
            </div>
            <h3 className="font-bold text-xl mb-2">Call Us</h3>
            <p className="text-gray-500 text-sm">Mon-Fri: 9am - 6pm PST</p>
            <p className="font-semibold text-gray-900 mt-1">+1 (555) 123-4567</p>
          </div>

          <div className="modern-card animate-reveal delay-300">
            <div className="contact-marker mb-4">
              <Mail className="w-6 h-6" />
            </div>
            <h3 className="font-bold text-xl mb-2">Email Us</h3>
            <p className="text-gray-500 text-sm">We'll reply within 24h</p>
            <p className="font-semibold text-gray-900 mt-1">support@store.com</p>
          </div>
        </div>

        {/* Message Form */}
        <div className="modern-card animate-reveal delay-400">
          <div className="flex items-center gap-3 mb-8">
            <div className="w-10 h-10 rounded-full bg-red-50 flex items-center justify-center text-red-600">
              <MessageSquare className="w-5 h-5" />
            </div>
            <h2 className="text-2xl font-bold text-gray-900">Send a Message</h2>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div>
                <label className="form-label">Your Name</label>
                <input 
                  type="text" 
                  name="name" 
                  value={formData.name} 
                  onChange={handleInputChange} 
                  required 
                  className="modern-form-input" 
                  placeholder="John Doe"
                />
              </div>
              <div>
                <label className="form-label">Email Address</label>
                <input 
                  type="email" 
                  name="email" 
                  value={formData.email} 
                  onChange={handleInputChange} 
                  required 
                  className="modern-form-input" 
                  placeholder="john@example.com"
                />
              </div>
            </div>

            <div>
              <label className="form-label">Subject</label>
              <input 
                type="text" 
                name="subject" 
                value={formData.subject} 
                onChange={handleInputChange} 
                required 
                className="modern-form-input" 
                placeholder="How can we help?"
              />
            </div>

            <div>
              <label className="form-label">Message</label>
              <textarea 
                name="message" 
                value={formData.message} 
                onChange={handleInputChange} 
                required 
                rows="5"
                className="modern-form-input resize-none" 
                placeholder="Type your message here..."
              ></textarea>
            </div>

            <button 
              type="submit" 
              disabled={isSubmitting}
              className="btn-premium w-full sm:w-auto"
            >
              {isSubmitting ? 'Sending...' : 'Send Message'} <Send className="w-4 h-4 ml-1" />
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};
