import React from 'react';
import { Section } from '../../components/ui/Section';
import { Card, CardContent } from '../../components/ui/Card';
import { ShieldCheck, Car, Clock, Star } from 'lucide-react';

export default function About() {
    return (
        <div className="pt-8 pb-16">
            {/* Hero Section */}
            <Section className="bg-primary-50 rounded-3xl mx-4 sm:mx-8 mb-12">
                <div className="text-center max-w-3xl mx-auto py-12">
                    <h1 className="text-4xl md:text-5xl font-extrabold text-gray-900 tracking-tight mb-6">
                        Redefining Car Rentals
                    </h1>
                    <p className="text-lg text-gray-600 mb-8 max-w-2xl mx-auto">
                        CarRent Pro is a premium SaaS platform designed to make vehicle reservations effortless, secure, and fully transparent. Whether you need a luxury ride for a weekend or a reliable car for a business trip, we've got you covered.
                    </p>
                </div>
            </Section>

            {/* How it works */}
            <Section title="How it Works" subtitle="Three simple steps to hit the road.">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-8">
                    <Card className="border-none shadow-sm hover:shadow-md transition-shadow">
                        <CardContent className="p-8 text-center flex flex-col items-center">
                            <div className="w-16 h-16 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center mb-6">
                                <Car size={32} />
                            </div>
                            <h3 className="text-xl font-bold text-gray-900 mb-3">1. Choose a Vehicle</h3>
                            <p className="text-text-muted">
                                Browse our extensive fleet of premium and economy vehicles tailored to your specific needs.
                            </p>
                        </CardContent>
                    </Card>

                    <Card className="border-none shadow-sm hover:shadow-md transition-shadow">
                        <CardContent className="p-8 text-center flex flex-col items-center">
                            <div className="w-16 h-16 bg-purple-100 text-purple-600 rounded-full flex items-center justify-center mb-6">
                                <Clock size={32} />
                            </div>
                            <h3 className="text-xl font-bold text-gray-900 mb-3">2. Pick Your Dates</h3>
                            <p className="text-text-muted">
                                Select your pick-up and drop-off dates. Our real-time calendar ensures instant availability.
                            </p>
                        </CardContent>
                    </Card>

                    <Card className="border-none shadow-sm hover:shadow-md transition-shadow">
                        <CardContent className="p-8 text-center flex flex-col items-center">
                            <div className="w-16 h-16 bg-green-100 text-green-600 rounded-full flex items-center justify-center mb-6">
                                <ShieldCheck size={32} />
                            </div>
                            <h3 className="text-xl font-bold text-gray-900 mb-3">3. Book & Drive</h3>
                            <p className="text-text-muted">
                                Complete your reservation securely. Pick up the keys and you're ready to hit the road.
                            </p>
                        </CardContent>
                    </Card>
                </div>
            </Section>

            {/* Why Choose Us */}
            <Section title="Why Choose CarRent Pro?" className="bg-gray-50 mt-12 rounded-3xl mx-4 sm:mx-8">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
                    <div>
                        <h3 className="text-2xl font-bold text-gray-900 mb-4">Premium Service, Unmatched Reliability</h3>
                        <p className="text-gray-600 mb-6 leading-relaxed">
                            We started CarRent Pro with one goal: eliminate the friction from car rentals. No hidden fees, no confusing contracts, and no unexpected surprises at the counter. Just clean, well-maintained vehicles ready when you are.
                        </p>
                        <ul className="space-y-4">
                            <li className="flex items-center gap-3 text-gray-800 font-medium">
                                <Star className="text-yellow-500" size={20} /> Top-rated fleet with regular maintenance
                            </li>
                            <li className="flex items-center gap-3 text-gray-800 font-medium">
                                <ShieldCheck className="text-primary-600" size={20} /> Comprehensive insurance included
                            </li>
                            <li className="flex items-center gap-3 text-gray-800 font-medium">
                                <Clock className="text-purple-600" size={20} /> 24/7 roadside assistance
                            </li>
                        </ul>
                    </div>
                    <div className="relative h-80 rounded-2xl overflow-hidden shadow-lg border border-border/50">
                        <img
                            src="https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?auto=format&fit=crop&q=80&w=1200"
                            alt="Premium Car Fleet"
                            className="absolute inset-0 w-full h-full object-cover"
                        />
                    </div>
                </div>
            </Section>
        </div>
    );
}
