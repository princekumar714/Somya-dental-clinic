import React from 'react';
import { SERVICES } from '../constants';
import ServiceCard from '../components/ServiceCard';

const Services: React.FC = () => {
  return (
    <div className="bg-gray-50 min-h-screen">
      <div className="bg-white py-16 border-b border-gray-100">
        <div className="container mx-auto px-4 text-center">
            <h1 className="text-4xl font-bold text-gray-900 mb-4">Complete Dental Care</h1>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
                We offer a wide range of treatments covering diagnostics, procedures, and advanced surgeries. 
                Everything you need under one roof.
            </p>
        </div>
      </div>

      <div className="container mx-auto px-4 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {SERVICES.map((service) => (
                <ServiceCard key={service.id} service={service} />
            ))}
        </div>
      </div>

      {/* Bottom info section */}
      <div className="bg-white py-16 mt-8">
         <div className="container mx-auto px-4">
            <div className="bg-gray-900 text-white rounded-2xl p-8 md:p-12 text-center">
                <h2 className="text-3xl font-bold mb-6">Not sure what you need?</h2>
                <p className="text-gray-300 mb-8 max-w-2xl mx-auto">
                    Dental issues can be confusing. Schedule a consultation with Dr. Shweta Sharma for a comprehensive check-up and personalized treatment plan.
                </p>
                <a href="/contact" className="inline-block bg-primary hover:bg-red-700 text-white px-8 py-3 rounded-lg font-bold transition-colors">
                    Get a Consultation
                </a>
            </div>
         </div>
      </div>
    </div>
  );
};

export default Services;