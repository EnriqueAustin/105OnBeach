import React from "react";
import { Link } from "react-router-dom";
import { Waves, MapPin, Phone, Mail } from "lucide-react";

export default function Footer() {
    return (
        <footer className="bg-foreground text-background">
            <div className="max-w-7xl mx-auto px-6 lg:px-8 py-16">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
                    <div>
                        <div className="flex items-center gap-2.5 mb-4">
                            <Waves className="w-6 h-6" />
                            <span className="font-heading text-xl font-semibold">105 On Beach</span>
                        </div>
                        <p className="font-body text-sm text-background/60 leading-relaxed max-w-xs">
                            A beachfront guest house in St. Helena Bay offering stunning sea views,
                            a swimming pool, and warm South African hospitality.
                        </p>
                    </div>

                    <div>
                        <h4 className="font-heading text-lg font-semibold mb-4">Quick Links</h4>
                        <div className="space-y-3 font-body text-sm text-background/60">
                            <Link to="/Rooms" className="block hover:text-background transition-colors">Our Rooms</Link>
                            <Link to="/Gallery" className="block hover:text-background transition-colors">Gallery</Link>
                            <Link to="/Location" className="block hover:text-background transition-colors">Location & Attractions</Link>
                            <Link to="/Contact" className="block hover:text-background transition-colors">Contact Us</Link>
                        </div>
                    </div>

                    <div>
                        <h4 className="font-heading text-lg font-semibold mb-4">Contact</h4>
                        <div className="space-y-3 font-body text-sm text-background/60">
                            <div className="flex items-start gap-2">
                                <MapPin className="w-4 h-4 mt-0.5 shrink-0" />
                                <span>105 Beach Road, 7390<br />St. Helena Bay, South Africa</span>
                            </div>
                            <div className="flex items-center gap-2">
                                <Phone className="w-4 h-4 shrink-0" />
                                <span>Contact via Booking.com</span>
                            </div>
                            <div className="flex items-center gap-2">
                                <Mail className="w-4 h-4 shrink-0" />
                                <span>Contact via Booking.com</span>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="border-t border-background/10 mt-12 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
                    <p className="font-body text-xs text-background/40">
                        © {new Date().getFullYear()} 105 On Beach. All rights reserved.
                    </p>
                    <p className="font-body text-xs text-background/40">
                        St. Helena Bay, Western Cape, South Africa
                    </p>
                </div>
            </div>
        </footer>
    );
}