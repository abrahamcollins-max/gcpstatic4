import React, { useState } from 'react';
import { Mail, CheckCircle2, AlertCircle, Loader2, Check } from 'lucide-react';

const Contact: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    company: '',
    email: '',
    message: ''
  });
  
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const validate = () => {
    const newErrors: Record<string, string> = {};
    if (!formData.name.trim()) newErrors.name = "Name is required";
    if (!formData.company.trim()) newErrors.company = "Company is required";
    if (!formData.email.trim()) {
      newErrors.email = "Email is required";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = "Please enter a valid email address";
    }
    if (!formData.message.trim()) newErrors.message = "Message is required";
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors(prev => {
        const newErrors = { ...prev };
        delete newErrors[name];
        return newErrors;
      });
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setIsSubmitting(true);
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    setIsSubmitting(false);
    setIsSuccess(true);
    setFormData({ name: '', company: '', email: '', message: '' });
    setErrors({});
  };

  return (
    <section className="py-24 bg-brand-light relative" id="contact">
      <div className="max-w-[1200px] mx-auto px-6 relative z-10">
        
        <div className="grid md:grid-cols-2 gap-0 bg-white rounded-3xl shadow-2xl overflow-hidden min-h-[600px]">
           
           {/* Left Content - Static */}
           <div className="bg-brand-dark p-8 md:p-12 lg:p-16 text-white flex flex-col justify-between relative overflow-hidden">
              <div className="relative z-10">
                <div className="flex items-center gap-2 mb-6 text-brand-accent">
                   <Mail size={24} />
                   <span className="font-bold uppercase tracking-widest text-xs">Get in Touch</span>
                </div>
                <h2 className="text-3xl md:text-4xl lg:text-5xl font-serif font-bold mb-6">Let's Work Together</h2>
                <p className="text-blue-100 mb-10 leading-relaxed text-lg font-light">
                  Whether preparing for an inspection, responding to findings, or strengthening quality oversight, we are ready to support your team.
                </p>
                
                <ul className="space-y-4 text-blue-50">
                    <li className="flex items-center gap-3">
                        <CheckCircle2 className="text-brand-accent" size={20} />
                        <span>Confidential Consultation</span>
                    </li>
                    <li className="flex items-center gap-3">
                        <CheckCircle2 className="text-brand-accent" size={20} />
                        <span>Rapid Response (24 Hours)</span>
                    </li>
                    <li className="flex items-center gap-3">
                        <CheckCircle2 className="text-brand-accent" size={20} />
                        <span>Expert Preliminary Assessment</span>
                    </li>
                </ul>
              </div>
              
              {/* Decor */}
              <div className="absolute top-0 right-0 w-80 h-80 bg-brand-accent/20 rounded-full blur-[100px] transform translate-x-1/2 -translate-y-1/2 pointer-events-none"></div>
              <div className="absolute bottom-0 left-0 w-80 h-80 bg-blue-600/20 rounded-full blur-[100px] transform -translate-x-1/2 translate-y-1/2 pointer-events-none"></div>
           </div>

           {/* Right Form - Interactive */}
           <div className="p-8 md:p-12 lg:p-16 bg-white relative">
              {isSuccess ? (
                  <div className="absolute inset-0 flex flex-col items-center justify-center text-center p-8 animate-fade-in-up bg-white z-20">
                    <div className="w-20 h-20 bg-green-50 rounded-full flex items-center justify-center mb-6 text-green-500 shadow-sm border border-green-100">
                        <Check size={40} strokeWidth={3} />
                    </div>
                    <h3 className="text-2xl font-bold text-brand-dark mb-4">Message Sent!</h3>
                    <p className="text-slate-600 mb-8 max-w-xs">
                        Thank you for reaching out. We will review your inquiry and get back to you within 24 hours.
                    </p>
                    <button 
                        onClick={() => setIsSuccess(false)}
                        className="px-6 py-2 bg-brand-light hover:bg-slate-200 text-brand-dark font-semibold rounded-lg transition-colors"
                    >
                        Send another message
                    </button>
                  </div>
              ) : (
                  <div className="h-full flex flex-col justify-center animate-fade-in-up">
                    <h3 className="text-2xl font-bold text-brand-dark mb-8">Send us a Message</h3>
                    <form className="space-y-5" onSubmit={handleSubmit} noValidate>
                        <div className="grid md:grid-cols-2 gap-5">
                            <div className="space-y-1.5">
                                <label className="text-sm font-semibold text-slate-700 ml-1">Name</label>
                                <div className="relative">
                                    <input 
                                        type="text" 
                                        name="name"
                                        value={formData.name}
                                        onChange={handleChange}
                                        className={`w-full bg-slate-50 border rounded-lg px-4 py-3 focus:outline-none transition-all placeholder:text-slate-400 ${errors.name ? 'border-red-300 focus:ring-2 focus:ring-red-100 bg-red-50/30' : 'border-slate-200 focus:ring-2 focus:ring-brand-accent focus:border-transparent'}`} 
                                        placeholder="John Doe" 
                                    />
                                    {errors.name && <AlertCircle size={16} className="absolute right-3 top-1/2 -translate-y-1/2 text-red-500" />}
                                </div>
                                {errors.name && <p className="text-xs text-red-500 ml-1">{errors.name}</p>}
                            </div>
                            <div className="space-y-1.5">
                                <label className="text-sm font-semibold text-slate-700 ml-1">Company</label>
                                <div className="relative">
                                    <input 
                                        type="text" 
                                        name="company"
                                        value={formData.company}
                                        onChange={handleChange}
                                        className={`w-full bg-slate-50 border rounded-lg px-4 py-3 focus:outline-none transition-all placeholder:text-slate-400 ${errors.company ? 'border-red-300 focus:ring-2 focus:ring-red-100 bg-red-50/30' : 'border-slate-200 focus:ring-2 focus:ring-brand-accent focus:border-transparent'}`} 
                                        placeholder="Company Ltd" 
                                    />
                                    {errors.company && <AlertCircle size={16} className="absolute right-3 top-1/2 -translate-y-1/2 text-red-500" />}
                                </div>
                                {errors.company && <p className="text-xs text-red-500 ml-1">{errors.company}</p>}
                            </div>
                        </div>
                        <div className="space-y-1.5">
                            <label className="text-sm font-semibold text-slate-700 ml-1">Email Address</label>
                            <div className="relative">
                                <input 
                                    type="email" 
                                    name="email"
                                    value={formData.email}
                                    onChange={handleChange}
                                    className={`w-full bg-slate-50 border rounded-lg px-4 py-3 focus:outline-none transition-all placeholder:text-slate-400 ${errors.email ? 'border-red-300 focus:ring-2 focus:ring-red-100 bg-red-50/30' : 'border-slate-200 focus:ring-2 focus:ring-brand-accent focus:border-transparent'}`} 
                                    placeholder="john@example.com" 
                                />
                                {errors.email && <AlertCircle size={16} className="absolute right-3 top-1/2 -translate-y-1/2 text-red-500" />}
                            </div>
                            {errors.email && <p className="text-xs text-red-500 ml-1">{errors.email}</p>}
                        </div>
                        <div className="space-y-1.5">
                            <label className="text-sm font-semibold text-slate-700 ml-1">Message</label>
                            <div className="relative">
                                <textarea 
                                    name="message"
                                    rows={4} 
                                    value={formData.message}
                                    onChange={handleChange}
                                    className={`w-full bg-slate-50 border rounded-lg px-4 py-3 focus:outline-none transition-all placeholder:text-slate-400 resize-none ${errors.message ? 'border-red-300 focus:ring-2 focus:ring-red-100 bg-red-50/30' : 'border-slate-200 focus:ring-2 focus:ring-brand-accent focus:border-transparent'}`} 
                                    placeholder="How can we help you?"
                                ></textarea>
                                {errors.message && <AlertCircle size={16} className="absolute right-3 top-4 text-red-500" />}
                            </div>
                            {errors.message && <p className="text-xs text-red-500 ml-1">{errors.message}</p>}
                        </div>
                        <button 
                            type="submit"
                            disabled={isSubmitting}
                            className="w-full bg-brand-accent hover:bg-brand-main text-white font-bold py-4 rounded-lg transition-all shadow-lg hover:shadow-xl hover:-translate-y-1 disabled:opacity-70 disabled:cursor-not-allowed disabled:transform-none flex items-center justify-center gap-2 mt-2"
                        >
                            {isSubmitting ? (
                                <>
                                    <Loader2 size={20} className="animate-spin" />
                                    <span>Sending...</span>
                                </>
                            ) : (
                                <span>Request Consultation</span>
                            )}
                        </button>
                    </form>
                  </div>
              )}
           </div>
        </div>

      </div>
    </section>
  );
};

export default Contact;