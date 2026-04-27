import React, { useState } from 'react';
import { Section } from '../../components/ui/Section';
import { Card, CardContent } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { Mail, Phone, MapPin, Send } from 'lucide-react';

export default function Contact() {
    const [formData, setFormData] = useState({ name: '', email: '', message: '' });
    const [submitted, setSubmitted] = useState(false);

    const handleSubmit = (e) => {
        e.preventDefault();
        // Mock submission
        setSubmitted(true);
        setTimeout(() => setSubmitted(false), 3000);
        setFormData({ name: '', email: '', message: '' });
    };

    return (
        <div className="pt-8 pb-16">
            <Section title="Get in Touch" subtitle="We're here to help. Send us a message and we'll respond as soon as possible.">
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mt-8">

                    {/* Contact Info */}
                    <div className="lg:col-span-1 space-y-6">
                        <Card className="border-none shadow-sm h-full max-h-[400px]">
                            <CardContent className="p-8 h-full flex flex-col justify-center">
                                <h3 className="text-xl font-bold text-gray-900 mb-8">Contact Information</h3>

                                <div className="space-y-6">
                                    <div className="flex items-start gap-4">
                                        <div className="bg-primary-50 p-3 rounded-full text-primary-600">
                                            <Mail size={24} />
                                        </div>
                                        <div>
                                            <p className="text-sm font-semibold tracking-wide text-gray-500 uppercase">Email Us</p>
                                            <a href="mailto:support@carrentpro.com" className="text-gray-900 font-medium hover:text-primary-600 transition-colors">support@carrentpro.com</a>
                                        </div>
                                    </div>

                                    <div className="flex items-start gap-4">
                                        <div className="bg-green-50 p-3 rounded-full text-green-600">
                                            <Phone size={24} />
                                        </div>
                                        <div>
                                            <p className="text-sm font-semibold tracking-wide text-gray-500 uppercase">Call Us</p>
                                            <p className="text-gray-900 font-medium">+1 (555) 123-4567</p>
                                        </div>
                                    </div>

                                    <div className="flex items-start gap-4">
                                        <div className="bg-orange-50 p-3 rounded-full text-orange-600">
                                            <MapPin size={24} />
                                        </div>
                                        <div>
                                            <p className="text-sm font-semibold tracking-wide text-gray-500 uppercase">Visit Us</p>
                                            <p className="text-gray-900 font-medium">123 Mobility Avenue<br />Tech District, NY 10001</p>
                                        </div>
                                    </div>
                                </div>
                            </CardContent>
                        </Card>
                    </div>

                    {/* Contact Form */}
                    <div className="lg:col-span-2">
                        <Card className="border-none shadow-sm">
                            <CardContent className="p-8 md:p-10">
                                <h3 className="text-xl font-bold text-gray-900 mb-6">Send a Message</h3>

                                {submitted ? (
                                    <div className="bg-green-50 text-green-700 p-6 rounded-2xl flex flex-col items-center justify-center text-center h-64 border border-green-100">
                                        <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mb-4">
                                            <Send size={32} />
                                        </div>
                                        <h4 className="text-lg font-bold">Message Sent!</h4>
                                        <p className="text-sm mt-1">Thank you for reaching out. We will get back to you shortly.</p>
                                    </div>
                                ) : (
                                    <form onSubmit={handleSubmit} className="space-y-6">
                                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                            <div className="space-y-2">
                                                <label htmlFor="name" className="text-sm font-semibold text-gray-700">Full Name</label>
                                                <input
                                                    type="text"
                                                    id="name"
                                                    required
                                                    value={formData.name}
                                                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                                    className="w-full bg-surface border border-border px-4 py-3 rounded-xl focus:ring-2 focus:ring-primary-500/20 focus:border-primary-500 outline-none transition-all"
                                                    placeholder="John Doe"
                                                />
                                            </div>
                                            <div className="space-y-2">
                                                <label htmlFor="email" className="text-sm font-semibold text-gray-700">Email Address</label>
                                                <input
                                                    type="email"
                                                    id="email"
                                                    required
                                                    value={formData.email}
                                                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                                                    className="w-full bg-surface border border-border px-4 py-3 rounded-xl focus:ring-2 focus:ring-primary-500/20 focus:border-primary-500 outline-none transition-all"
                                                    placeholder="john@example.com"
                                                />
                                            </div>
                                        </div>
                                        <div className="space-y-2">
                                            <label htmlFor="message" className="text-sm font-semibold text-gray-700">Message</label>
                                            <textarea
                                                id="message"
                                                required
                                                rows="5"
                                                value={formData.message}
                                                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                                                className="w-full bg-surface border border-border px-4 py-3 rounded-xl focus:ring-2 focus:ring-primary-500/20 focus:border-primary-500 outline-none transition-all resize-y"
                                                placeholder="How can we help you?"
                                            />
                                        </div>
                                        <Button type="submit" className="w-full sm:w-auto">
                                            <Send size={18} className="mr-2" /> Send Message
                                        </Button>
                                    </form>
                                )}
                            </CardContent>
                        </Card>
                    </div>

                </div>
            </Section>
        </div>
    );
}
