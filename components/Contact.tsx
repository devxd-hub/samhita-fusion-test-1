
import React, { useState } from 'react';
import { Mail, Phone, MapPin, Send, MessageSquare } from 'lucide-react';
import { useToast } from '../App';

const Contact: React.FC = () => {
  const { showToast } = useToast();
  const [formData, setFormData] = useState({ name: '', email: '', subject: '', message: '' });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    showToast("Message sent! Our support team will reply within 24 hours.", "success");
    setFormData({ name: '', email: '', subject: '', message: '' });
  };

  return (
    <div className="p-8 max-w-6xl mx-auto">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-[var(--text-main)]">Contact Support</h1>
        <p className="text-[var(--text-muted)] mt-2">We are here to help with technical issues, research inquiries, or partnership opportunities.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Contact Info */}
        <div className="space-y-6">
            <div className="bg-[var(--bg-card)] p-6 rounded-xl border border-[var(--border-color)] shadow-sm hover:border-[var(--col-primary)] transition-colors group">
                <div className="w-10 h-10 rounded-lg bg-[var(--col-primary-dim)] text-[var(--col-deep)] flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                    <Mail size={20} />
                </div>
                <h3 className="font-bold text-[var(--text-main)]">Email Us</h3>
                <p className="text-sm text-[var(--text-muted)] mb-2">For general inquiries and support.</p>
                <a href="mailto:support@clinicox.health" className="text-[var(--col-deep)] font-medium hover:underline">support@clinicox.health</a>
            </div>

            <div className="bg-[var(--bg-card)] p-6 rounded-xl border border-[var(--border-color)] shadow-sm hover:border-[var(--col-primary)] transition-colors group">
                <div className="w-10 h-10 rounded-lg bg-[var(--col-secondary)]/20 text-[var(--col-secondary)] flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                    <Phone size={20} />
                </div>
                <h3 className="font-bold text-[var(--text-main)]">Call Us</h3>
                <p className="text-sm text-[var(--text-muted)] mb-2">Mon-Fri from 8am to 5pm.</p>
                <a href="tel:+15551234567" className="text-[var(--col-deep)] font-medium hover:underline">+1 (555) 123-4567</a>
            </div>

            <div className="bg-[var(--bg-card)] p-6 rounded-xl border border-[var(--border-color)] shadow-sm hover:border-[var(--col-primary)] transition-colors group">
                <div className="w-10 h-10 rounded-lg bg-[var(--col-warm)]/20 text-[var(--col-warm)] flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                    <MapPin size={20} />
                </div>
                <h3 className="font-bold text-[var(--text-main)]">Global HQ</h3>
                <p className="text-sm text-[var(--text-muted)]">
                    124 Innovation Drive,<br />
                    Health Tech Park, CA 94025
                </p>
            </div>
        </div>

        {/* Contact Form */}
        <div className="lg:col-span-2 bg-[var(--bg-card)] p-8 rounded-xl border border-[var(--border-color)] shadow-sm">
            <h2 className="text-xl font-bold text-[var(--text-main)] mb-6 flex items-center gap-2">
                <MessageSquare size={20} className="text-[var(--col-deep)]" /> Send a Message
            </h2>
            <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                        <label className="text-sm font-medium text-[var(--text-main)]">Full Name</label>
                        <input 
                            type="text" 
                            required
                            value={formData.name}
                            onChange={(e) => setFormData({...formData, name: e.target.value})}
                            className="w-full p-3 rounded-lg bg-[var(--bg-input)] border border-[var(--border-color)] text-[var(--text-main)] focus:ring-2 focus:ring-[var(--col-primary)] outline-none transition-all"
                            placeholder="Dr. Jane Doe"
                        />
                    </div>
                    <div className="space-y-2">
                        <label className="text-sm font-medium text-[var(--text-main)]">Email Address</label>
                        <input 
                            type="email" 
                            required
                            value={formData.email}
                            onChange={(e) => setFormData({...formData, email: e.target.value})}
                            className="w-full p-3 rounded-lg bg-[var(--bg-input)] border border-[var(--border-color)] text-[var(--text-main)] focus:ring-2 focus:ring-[var(--col-primary)] outline-none transition-all"
                            placeholder="jane@example.com"
                        />
                    </div>
                </div>
                
                <div className="space-y-2">
                    <label className="text-sm font-medium text-[var(--text-main)]">Subject</label>
                    <select 
                        value={formData.subject}
                        onChange={(e) => setFormData({...formData, subject: e.target.value})}
                        className="w-full p-3 rounded-lg bg-[var(--bg-input)] border border-[var(--border-color)] text-[var(--text-main)] focus:ring-2 focus:ring-[var(--col-primary)] outline-none transition-all"
                    >
                        <option value="">Select a topic...</option>
                        <option value="support">Technical Support</option>
                        <option value="research">Research Collaboration</option>
                        <option value="billing">Billing & Account</option>
                        <option value="other">Other</option>
                    </select>
                </div>

                <div className="space-y-2">
                    <label className="text-sm font-medium text-[var(--text-main)]">Message</label>
                    <textarea 
                        required
                        rows={6}
                        value={formData.message}
                        onChange={(e) => setFormData({...formData, message: e.target.value})}
                        className="w-full p-3 rounded-lg bg-[var(--bg-input)] border border-[var(--border-color)] text-[var(--text-main)] focus:ring-2 focus:ring-[var(--col-primary)] outline-none transition-all resize-none"
                        placeholder="How can we help you today?"
                    />
                </div>

                <button 
                    type="submit"
                    className="bg-[var(--col-deep)] text-white px-8 py-3 rounded-xl font-bold hover:opacity-90 transition-opacity flex items-center gap-2 shadow-lg shadow-[var(--col-deep)]/20"
                >
                    <Send size={18} /> Send Message
                </button>
            </form>
        </div>
      </div>
    </div>
  );
};

export default Contact;
