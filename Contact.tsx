import React, { useState } from 'react';
import { COMPANY_INFO, FAQS } from '../constants';
import { MapPin, Phone, MessageCircle, Clock, Send, ChevronDown, ChevronUp } from 'lucide-react';

const Contact: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    message: '',
    date: ''
  });
  const [openFaq, setOpenFaq] = useState<number | null>(null);
  const [status, setStatus] = useState<'idle' | 'success'>('idle');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Simulate form submission
    setStatus('success');
    setTimeout(() => {
        setStatus('idle');
        setFormData({ name: '', phone: '', message: '', date: '' });
    }, 3000);
  };

  const toggleFaq = (idx: number) => {
      setOpenFaq(openFaq === idx ? null : idx);
  };

  return (
    <div className="bg-gray-50">
      <div className="bg-primary py-16 text-white">
        <div className="container mx-auto px-4 text-center">
            <h1 className="text-4xl font-bold mb-4">Contact Us</h1>
            <p className="text-red-100 text-lg">We'd love to hear from you. Book your visit today.</p>
        </div>
      </div>

      <div className="container mx-auto px-4 py-16 -mt-10">
        <div className="bg-white rounded-2xl shadow-xl overflow-hidden grid lg:grid-cols-3">
            
            {/* Contact Info Sidebar */}
            <div className="bg-gray-900 text-white p-10 lg:col-span-1 space-y-8">
                <div>
                    <h3 className="text-xl font-bold mb-6 text-primary">Get In Touch</h3>
                    <div className="space-y-6">
                        <div className="flex items-start gap-4">
                            <MapPin className="text-primary mt-1" />
                            <p className="text-gray-300 leading-relaxed">{COMPANY_INFO.address}</p>
                        </div>
                        <div className="flex items-center gap-4">
                            <Phone className="text-primary" />
                            <a href={`tel:${COMPANY_INFO.phone.replace(/\s/g, '')}`} className="text-gray-300 hover:text-white transition-colors">{COMPANY_INFO.phone}</a>
                        </div>
                        <div className="flex items-center gap-4">
                            <MessageCircle className="text-primary" />
                            <a href={`https://wa.me/${COMPANY_INFO.whatsapp.replace(/\s/g, '')}`} className="text-gray-300 hover:text-white transition-colors">WhatsApp: {COMPANY_INFO.whatsapp}</a>
                        </div>
                    </div>
                </div>

                <div>
                    <h3 className="text-xl font-bold mb-6 text-primary">Working Hours</h3>
                    <div className="space-y-3 text-gray-300">
                        <div className="flex justify-between border-b border-gray-800 pb-2">
                            <span>Mon - Sat</span>
                            <span>9:30 AM - 1:30 PM</span>
                        </div>
                        <div className="flex justify-between border-b border-gray-800 pb-2">
                            <span>Mon - Sat</span>
                            <span>4:30 PM - 7:30 PM</span>
                        </div>
                        <div className="flex justify-between text-red-400">
                            <span>Sunday</span>
                            <span>Closed</span>
                        </div>
                    </div>
                </div>
            </div>

            {/* Form Section */}
            <div className="p-10 lg:col-span-2">
                <h2 className="text-2xl font-bold text-gray-800 mb-6">Book an Appointment</h2>
                {status === 'success' ? (
                    <div className="bg-green-50 text-green-700 p-6 rounded-lg text-center">
                        <p className="font-bold text-lg">Thank you!</p>
                        <p>Your request has been sent. We will contact you shortly.</p>
                    </div>
                ) : (
                    <form onSubmit={handleSubmit} className="space-y-6">
                        <div className="grid md:grid-cols-2 gap-6">
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">Full Name</label>
                                <input 
                                    required
                                    type="text" 
                                    className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition-all"
                                    placeholder="John Doe"
                                    value={formData.name}
                                    onChange={e => setFormData({...formData, name: e.target.value})}
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">Phone Number</label>
                                <input 
                                    required
                                    type="tel" 
                                    className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition-all"
                                    placeholder="+91 00000 00000"
                                    value={formData.phone}
                                    onChange={e => setFormData({...formData, phone: e.target.value})}
                                />
                            </div>
                        </div>
                        
                        <div>
                             <label className="block text-sm font-medium text-gray-700 mb-1">Preferred Date & Time</label>
                             <input 
                                type="datetime-local" 
                                className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition-all"
                                value={formData.date}
                                onChange={e => setFormData({...formData, date: e.target.value})}
                             />
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">Treatment Needed / Message</label>
                            <textarea 
                                required
                                rows={4}
                                className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition-all"
                                placeholder="Describe your issue..."
                                value={formData.message}
                                onChange={e => setFormData({...formData, message: e.target.value})}
                            ></textarea>
                        </div>

                        <button 
                            type="submit" 
                            className="w-full bg-primary hover:bg-red-700 text-white font-bold py-4 rounded-lg transition-all flex justify-center items-center gap-2"
                        >
                            <Send size={18} />
                            Confirm Appointment
                        </button>
                    </form>
                )}
            </div>
        </div>
      </div>

      {/* Map Section */}
      <div className="h-96 w-full bg-gray-200">
         <iframe 
            src={COMPANY_INFO.mapUrl}
            width="100%" 
            height="100%" 
            style={{ border: 0 }} 
            allowFullScreen 
            loading="lazy" 
            referrerPolicy="no-referrer-when-downgrade"
            title="Clinic Location"
         ></iframe>
      </div>

      {/* FAQ Section */}
      <div className="py-20 container mx-auto px-4">
        <h2 className="text-3xl font-bold text-center mb-12 text-gray-900">Frequently Asked Questions</h2>
        <div className="max-w-3xl mx-auto space-y-4">
            {FAQS.map((faq, idx) => (
                <div key={idx} className="border border-gray-200 rounded-lg overflow-hidden bg-white">
                    <button 
                        onClick={() => toggleFaq(idx)}
                        className="w-full flex justify-between items-center p-5 text-left bg-white hover:bg-gray-50 transition-colors"
                    >
                        <span className="font-semibold text-gray-800">{faq.question}</span>
                        {openFaq === idx ? <ChevronUp className="text-primary" /> : <ChevronDown className="text-gray-400" />}
                    </button>
                    <div className={`px-5 text-gray-600 overflow-hidden transition-all duration-300 ${openFaq === idx ? 'max-h-40 pb-5 pt-0' : 'max-h-0'}`}>
                        {faq.answer}
                    </div>
                </div>
            ))}
        </div>
      </div>
    </div>
  );
};

export default Contact;