import React from 'react';
import { Breadcrumb } from '../../components/common/Breadcrumb';
import { RefreshCcw, ShieldAlert, CreditCard, HelpCircle } from 'lucide-react';

export const Returns = () => {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 w-full flex-1">
      <Breadcrumb 
        items={[
          { label: 'Home', href: '/' },
          { label: 'Returns & Refunds', href: '#' }
        ]} 
        className="mb-8"
      />

      <div className="text-center mb-16">
        <h1 className="text-4xl font-extrabold text-gray-900 tracking-tight">Returns & Refunds</h1>
        <p className="mt-4 text-lg text-gray-500 max-w-2xl mx-auto">
          We want you to love your purchase. If you're not completely satisfied, here is how we can help make it right.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
        <div className="bg-red-50 p-8 rounded-2xl text-center border border-red-100">
          <RefreshCcw className="w-10 h-10 text-red-600 mx-auto mb-4" />
          <h3 className="font-bold text-gray-900 mb-2">30-Day Window</h3>
          <p className="text-sm text-gray-600">You have 30 days after receiving your item to request a return or exchange.</p>
        </div>
        <div className="bg-red-50 p-8 rounded-2xl text-center border border-red-100">
          <ShieldAlert className="w-10 h-10 text-red-600 mx-auto mb-4" />
          <h3 className="font-bold text-gray-900 mb-2">Original Condition</h3>
          <p className="text-sm text-gray-600">Items must be unworn, unused, with tags, and in original packaging.</p>
        </div>
        <div className="bg-red-50 p-8 rounded-2xl text-center border border-red-100">
          <CreditCard className="w-10 h-10 text-red-600 mx-auto mb-4" />
          <h3 className="font-bold text-gray-900 mb-2">Fast Refunds</h3>
          <p className="text-sm text-gray-600">Refunds are processed within 3-5 business days to your original payment method.</p>
        </div>
      </div>

      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-8 sm:p-12 mb-12">
        <h2 className="text-2xl font-bold text-gray-900 mb-6">How to initiate a return</h2>
        <ol className="space-y-6 relative border-l border-gray-200 ml-4 py-2">
          <li className="pl-8 relative">
            <span className="absolute -left-4 top-0 bg-red-600 text-white w-8 h-8 rounded-full flex items-center justify-center font-bold text-sm shadow-md">1</span>
            <h3 className="font-semibold text-lg text-gray-900">Log into your account</h3>
            <p className="text-gray-600 mt-1">Navigate to 'My Orders' and select the item you wish to return. Note: Guest checkouts must use the Guest Order Lookup tool.</p>
          </li>
          <li className="pl-8 relative">
            <span className="absolute -left-4 top-0 bg-red-600 text-white w-8 h-8 rounded-full flex items-center justify-center font-bold text-sm shadow-md">2</span>
            <h3 className="font-semibold text-lg text-gray-900">Print the shipping label</h3>
            <p className="text-gray-600 mt-1">We will generate a prepaid return shipping label for you. Print this label and affix it firmly to the package.</p>
          </li>
          <li className="pl-8 relative">
            <span className="absolute -left-4 top-0 bg-red-600 text-white w-8 h-8 rounded-full flex items-center justify-center font-bold text-sm shadow-md">3</span>
            <h3 className="font-semibold text-lg text-gray-900">Drop off the package</h3>
            <p className="text-gray-600 mt-1">Take the package to your nearest supported postal drop-off location. We'll handle the rest!</p>
          </li>
        </ol>
      </div>

      <div className="flex bg-gray-900 rounded-2xl p-8 items-center justify-between text-white flex-col sm:flex-row gap-6">
        <div>
          <h3 className="text-xl font-bold mb-2 flex items-center gap-2"><HelpCircle className="w-6 h-6 text-red-500" /> Have a defective product?</h3>
          <p className="text-gray-400 max-w-xl text-sm">Do not initiate a standard return. Contact our warranty department immediately for an expedited replacement and specialized handling of defective electronics.</p>
        </div>
        <a href="/contact" className="bg-red-600 hover:bg-red-700 font-medium px-6 py-3 rounded-lg transition shrink-0 whitespace-nowrap">
          Contact Warranty
        </a>
      </div>
    </div>
  );
};
