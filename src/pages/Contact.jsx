import React from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { MapPin, Clock, Car, Waves, ExternalLink } from "lucide-react";

const WHALE_BOOKING = "https://www.booking.com/hotel/za/105-on-beach.en-gb.html";
const SAGE_BOOKING = "https://www.booking.com/hotel/za/105-on-beach-sage-room.en-gb.html";

const houseRules = [
    { label: "Check-in", value: "From 14:00" },
    { label: "Check-out", value: "Until 10:00" },
    { label: "Cancellation", value: "Free cancellation policy may apply" },
    { label: "Children", value: "Not suitable for children" },
    { label: "Pets", value: "Pets are not allowed" },
    { label: "Smoking", value: "Non-smoking property" },
    { label: "Parking", value: "Free private parking on site" },
    { label: "Internet", value: "Free WiFi (26 Mbps)" },
];

export default function Contact() {
    return (
        <div>
            <section className="relative h-[50vh] min-h-[400px] flex items-center justify-center overflow-hidden">
                <div className="absolute inset-0">
                    <img
                        src="https://cf.bstatic.com/xdata/images/hotel/max300/682926009.jpg?k=c0af88c70bf3bdaa30959d94b261d77ad516dc7f6d9c83040511c5ed69f75a21&o="
                        alt="Contact"
                        className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-black/50" />
                </div>
                <div className="relative z-10 text-center px-6">
                    <h1 className="font-heading text-5xl md:text-6xl font-bold text-white mb-4">Get in Touch</h1>
                    <p className="font-body text-white/80 max-w-lg mx-auto">
                        We'd love to welcome you. Book through Booking.com or reach out for any enquiries.
                    </p>
                </div>
            </section>

            <section className="py-24 bg-background">
                <div className="max-w-5xl mx-auto px-6 lg:px-8">
                    <div className="grid md:grid-cols-2 gap-12 mb-20">
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            className="bg-card border border-border rounded-2xl p-8"
                        >
                            <h3 className="font-heading text-2xl font-bold text-foreground mb-6">Book Your Stay</h3>
                            <p className="font-body text-muted-foreground mb-8 leading-relaxed">
                                All bookings are handled securely through Booking.com. Choose your preferred room and secure
                                your beachfront getaway with their trusted platform.
                            </p>

                            <div className="space-y-4">
                                <a href={WHALE_BOOKING} target="_blank" rel="noopener noreferrer" className="block">
                                    <div className="bg-secondary rounded-xl p-5 hover:shadow-md transition-shadow group cursor-pointer">
                                        <div className="flex items-center justify-between">
                                            <div>
                                                <h4 className="font-heading text-lg font-semibold text-foreground">The Whale Room</h4>
                                                <p className="font-body text-sm text-muted-foreground">Deluxe Double · Sea View</p>
                                            </div>
                                            <ExternalLink className="w-5 h-5 text-primary group-hover:translate-x-1 transition-transform" />
                                        </div>
                                    </div>
                                </a>

                                <a href={SAGE_BOOKING} target="_blank" rel="noopener noreferrer" className="block">
                                    <div className="bg-secondary rounded-xl p-5 hover:shadow-md transition-shadow group cursor-pointer">
                                        <div className="flex items-center justify-between">
                                            <div>
                                                <h4 className="font-heading text-lg font-semibold text-foreground">The Sage Room</h4>
                                                <p className="font-body text-sm text-muted-foreground">Double Room · Ocean View</p>
                                            </div>
                                            <ExternalLink className="w-5 h-5 text-primary group-hover:translate-x-1 transition-transform" />
                                        </div>
                                    </div>
                                </a>
                            </div>
                        </motion.div>

                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.15 }}
                            className="bg-card border border-border rounded-2xl p-8"
                        >
                            <h3 className="font-heading text-2xl font-bold text-foreground mb-6">Property Details</h3>
                            <div className="space-y-5">
                                <div className="flex items-start gap-3">
                                    <MapPin className="w-5 h-5 text-primary mt-0.5" />
                                    <div>
                                        <p className="font-body text-sm font-semibold text-foreground">Address</p>
                                        <p className="font-body text-sm text-muted-foreground">
                                            105 Beach Road, 7390<br />St. Helena Bay, Western Cape<br />South Africa
                                        </p>
                                    </div>
                                </div>

                                <div className="flex items-start gap-3">
                                    <Waves className="w-5 h-5 text-primary mt-0.5" />
                                    <div>
                                        <p className="font-body text-sm font-semibold text-foreground">Host</p>
                                        <p className="font-body text-sm text-muted-foreground">
                                            Diane — rated exceptional by guests for her warm and welcoming hospitality.
                                        </p>
                                    </div>
                                </div>

                                <div className="flex items-start gap-3">
                                    <Car className="w-5 h-5 text-primary mt-0.5" />
                                    <div>
                                        <p className="font-body text-sm font-semibold text-foreground">Getting Here</p>
                                        <p className="font-body text-sm text-muted-foreground">
                                            Approximately 1.5 hours from Cape Town via the R27 West Coast road.
                                            Free private parking available on site.
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </motion.div>
                    </div>

                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                    >
                        <h3 className="font-heading text-2xl font-bold text-foreground mb-8 text-center">House Rules</h3>
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                            {houseRules.map((rule) => (
                                <div key={rule.label} className="bg-card border border-border rounded-xl p-5 text-center">
                                    <p className="font-body text-xs text-muted-foreground uppercase tracking-wider mb-2">
                                        {rule.label}
                                    </p>
                                    <p className="font-body text-sm font-semibold text-foreground">{rule.value}</p>
                                </div>
                            ))}
                        </div>
                    </motion.div>
                </div>
            </section>
        </div>
    );
}