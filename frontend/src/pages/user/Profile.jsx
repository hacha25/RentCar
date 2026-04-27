import React, { useState, useContext } from 'react';
import { AuthContext } from '../../context/authContext';
import { Section } from '../../components/ui/Section';
import { Card, CardContent } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { User as UserIcon, CalendarClock, MessageSquare, Settings, Star } from 'lucide-react';
import MyReservations from './MyReservations';
import toast from 'react-hot-toast';

export default function Profile() {
    const { user } = useContext(AuthContext);
    const [activeTab, setActiveTab] = useState('details');
    const [isEditing, setIsEditing] = useState(false);
    const [formData, setFormData] = useState({
        name: user?.name || '',
        email: user?.email || '',
        phone: '',
        address: ''
    });

    const handleSave = (e) => {
        e.preventDefault();
        // This is a UI-only mock as per instructions to not change backend if there are no endpoints
        toast.success("Profile updated successfully");
        setIsEditing(false);
    };

    const mockReviews = [
        { id: 1, vehicle: "Mercedes-Benz C-Class", rating: 5, date: "2023-11-15", comment: "Incredible driving experience and perfect condition." },
        { id: 2, vehicle: "Audi Q7", rating: 4, date: "2023-10-02", comment: "Very comfortable for the family trip, but pickup was slightly delayed." },
    ];

    return (
        <Section className="bg-gray-50/50 min-h-[calc(100vh-80px)]" containerClass="max-w-6xl">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-8">

                {/* Sidebar Navigation */}
                <div className="md:col-span-1">
                    <Card className="border-none shadow-sm sticky top-24">
                        <CardContent className="p-4 flex md:flex-col gap-2 overflow-x-auto">
                            <button
                                onClick={() => setActiveTab('details')}
                                className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-colors whitespace-nowrap text-sm font-medium ${activeTab === 'details' ? 'bg-primary-50 text-primary-700' : 'text-gray-600 hover:bg-gray-100'}`}
                            >
                                <UserIcon size={18} /> Profile Details
                            </button>
                            <button
                                onClick={() => setActiveTab('reservations')}
                                className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-colors whitespace-nowrap text-sm font-medium ${activeTab === 'reservations' ? 'bg-primary-50 text-primary-700' : 'text-gray-600 hover:bg-gray-100'}`}
                            >
                                <CalendarClock size={18} /> My Reservations
                            </button>
                            <button
                                onClick={() => setActiveTab('reviews')}
                                className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-colors whitespace-nowrap text-sm font-medium ${activeTab === 'reviews' ? 'bg-primary-50 text-primary-700' : 'text-gray-600 hover:bg-gray-100'}`}
                            >
                                <MessageSquare size={18} /> My Reviews
                            </button>
                        </CardContent>
                    </Card>
                </div>

                {/* Content Area */}
                <div className="md:col-span-3">
                    {/* Details Tab */}
                    {activeTab === 'details' && (
                        <div className="space-y-6 animate-in fade-in zoom-in-95 duration-200">
                            <Card className="border-none shadow-sm overflow-hidden">
                                <div className="h-32 bg-gradient-to-r from-primary-500 to-primary-700"></div>
                                <CardContent className="p-8 pb-10 relative">
                                    <div className="absolute -top-16 left-8 bg-white p-2 rounded-full border border-border shadow-sm">
                                        <div className="w-24 h-24 bg-primary-100 rounded-full flex items-center justify-center text-primary-600">
                                            <UserIcon size={48} />
                                        </div>
                                    </div>

                                    <div className="flex justify-end mb-6">
                                        <Button variant={isEditing ? "secondary" : "primary"} onClick={() => setIsEditing(!isEditing)} size="sm">
                                            <Settings size={16} className="mr-2" /> {isEditing ? "Cancel Edit" : "Edit Profile"}
                                        </Button>
                                    </div>

                                    <form onSubmit={handleSave} className="mt-8 space-y-6">
                                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                                            <div className="space-y-2">
                                                <label className="text-sm font-semibold text-gray-700">Full Name</label>
                                                <input
                                                    type="text"
                                                    value={formData.name}
                                                    disabled={!isEditing}
                                                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                                    className="w-full bg-surface border border-border px-4 py-3 rounded-xl disabled:bg-gray-50 focus:ring-2 focus:ring-primary-500/20 focus:border-primary-500 outline-none transition-all"
                                                />
                                            </div>
                                            <div className="space-y-2">
                                                <label className="text-sm font-semibold text-gray-700">Email Address</label>
                                                <input
                                                    type="email"
                                                    value={formData.email}
                                                    disabled={true} // Email typically unchangeable directly
                                                    className="w-full bg-gray-50 border border-border px-4 py-3 rounded-xl outline-none text-gray-500 cursor-not-allowed"
                                                />
                                            </div>
                                            <div className="space-y-2">
                                                <label className="text-sm font-semibold text-gray-700">Phone Number</label>
                                                <input
                                                    type="text"
                                                    value={formData.phone}
                                                    disabled={!isEditing}
                                                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                                                    placeholder="Add phone number"
                                                    className="w-full bg-surface border border-border px-4 py-3 rounded-xl disabled:bg-gray-50 focus:ring-2 focus:ring-primary-500/20 focus:border-primary-500 outline-none transition-all"
                                                />
                                            </div>
                                            <div className="space-y-2">
                                                <label className="text-sm font-semibold text-gray-700">Address</label>
                                                <input
                                                    type="text"
                                                    value={formData.address}
                                                    disabled={!isEditing}
                                                    onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                                                    placeholder="Add address"
                                                    className="w-full bg-surface border border-border px-4 py-3 rounded-xl disabled:bg-gray-50 focus:ring-2 focus:ring-primary-500/20 focus:border-primary-500 outline-none transition-all"
                                                />
                                            </div>
                                        </div>

                                        {isEditing && (
                                            <div className="flex justify-end pt-4">
                                                <Button type="submit">Save Changes</Button>
                                            </div>
                                        )}
                                    </form>
                                </CardContent>
                            </Card>
                        </div>
                    )}

                    {/* Reservations Tab */}
                    {activeTab === 'reservations' && (
                        <div className="animate-in fade-in zoom-in-95 duration-200 bg-white rounded-3xl p-2 sm:p-6 shadow-sm border border-border/50">
                            {/* MyReservations brings its own layout, we just drop it here */}
                            <div className="mt-[-2rem]">
                                <MyReservations />
                            </div>
                        </div>
                    )}

                    {/* Reviews Tab */}
                    {activeTab === 'reviews' && (
                        <div className="space-y-6 animate-in fade-in zoom-in-95 duration-200">
                            <div className="mb-6">
                                <h2 className="text-2xl font-bold tracking-tight text-gray-900">My Reviews</h2>
                                <p className="text-text-muted mt-1">History of feedback you've left on vehicles.</p>
                            </div>

                            {mockReviews.map((review) => (
                                <Card key={review.id} className="border-none shadow-sm hover:shadow-md transition-shadow">
                                    <CardContent className="p-6">
                                        <div className="flex justify-between items-start mb-4">
                                            <div>
                                                <h3 className="font-bold text-gray-900">{review.vehicle}</h3>
                                                <p className="text-xs text-text-muted">{new Date(review.date).toLocaleDateString()}</p>
                                            </div>
                                            <div className="flex gap-1 text-yellow-400">
                                                {[...Array(5)].map((_, i) => (
                                                    <Star key={i} size={16} fill={i < review.rating ? "currentColor" : "none"} className={i < review.rating ? "" : "text-gray-300"} />
                                                ))}
                                            </div>
                                        </div>
                                        <p className="text-gray-700 italic bg-gray-50 p-4 rounded-xl text-sm border border-border/50 relative">
                                            <span className="absolute -top-3 left-4 text-4xl text-gray-300">"</span>
                                            {review.comment}
                                        </p>
                                    </CardContent>
                                </Card>
                            ))}
                        </div>
                    )}

                </div>
            </div>
        </Section>
    );
}
