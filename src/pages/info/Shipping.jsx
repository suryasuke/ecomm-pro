import React from 'react';
import { Breadcrumb } from '../../components/common/Breadcrumb';
import { Truck, Globe, Clock, PackageCheck, ShieldCheck } from 'lucide-react';
import '../../styles/InfoPage.css';

export const Shipping = () => {
  return (
    <div className="info-page-container">
      <Breadcrumb 
        items={[
          { label: 'Home', href: '/' },
          { label: 'Shipping Information', href: '#' }
        ]} 
        className="mb-8"
      />

      <div className="faq-header animate-reveal">
        <h1 className="faq-title">Shipping & Delivery</h1>
        <p className="faq-subtitle">
          Everything you need to know about how your premium products get from our warehouse to your doorstep.
        </p>
      </div>

      <div className="shipping-grid-modern">
        <div className="modern-card shipping-card-premium animate-reveal delay-100">
          <div className="shipping-icon-container">
            <Clock className="w-8 h-8 text-red-600" />
          </div>
          <h3 className="text-xl font-bold text-gray-900 mb-3">Processing Time</h3>
          <p className="text-gray-500 text-sm leading-relaxed">
            All orders are processed within <strong>1-2 business days</strong>. Orders are not shipped or delivered on weekends or holidays.
          </p>
        </div>
        
        <div className="modern-card shipping-card-premium animate-reveal delay-200">
          <div className="shipping-icon-container">
            <Truck className="w-8 h-8 text-red-600" />
          </div>
          <h3 className="text-xl font-bold text-gray-900 mb-3">Domestic Delivery</h3>
          <p className="text-gray-500 text-sm leading-relaxed">
            Standard shipping (3-5 days) is <strong>free for orders over $50</strong>. Express 2-day shipping is available at checkout for $15.00.
          </p>
        </div>

        <div className="modern-card shipping-card-premium animate-reveal delay-300">
          <div className="shipping-icon-container">
            <Globe className="w-8 h-8 text-red-600" />
          </div>
          <h3 className="text-xl font-bold text-gray-900 mb-3">Global Shipping</h3>
          <p className="text-gray-500 text-sm leading-relaxed">
            We offer worldwide shipping. Rates are calculated dynamically at checkout based on package weight and destination.
          </p>
        </div>

        <div className="modern-card shipping-card-premium animate-reveal delay-400">
          <div className="shipping-icon-container">
            <PackageCheck className="w-8 h-8 text-red-600" />
          </div>
          <h3 className="text-xl font-bold text-gray-900 mb-3">Order Tracking</h3>
          <p className="text-gray-500 text-sm leading-relaxed">
            Once shipped, you will receive an email containing tracking links. Tracking status will update within 24 hours.
          </p>
        </div>
      </div>

      <div className="modern-card animate-reveal delay-400 mt-12 bg-gray-50 border-none">
        <div className="flex items-center gap-3 mb-6">
          <ShieldCheck className="w-6 h-6 text-red-600" />
          <h2 className="text-2xl font-bold text-gray-900">Customs & Damages</h2>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          <div>
            <h3 className="font-bold text-gray-900 mb-2">Internal Duties</h3>
            <p className="text-gray-500 text-sm leading-relaxed">
              STORE is not responsible for any customs and taxes applied to your order. All fees imposed during or after shipping are the responsibility of the customer (tariffs, taxes, etc.).
            </p>
          </div>
          <div>
            <h3 className="font-bold text-gray-900 mb-2">Transit Damages</h3>
            <p className="text-gray-500 text-sm leading-relaxed">
              If you received your order damaged, please contact the shipment carrier to file a claim. Please save all packaging materials and damaged goods before filing a claim.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
