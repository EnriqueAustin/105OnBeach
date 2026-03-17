import React from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";

const BOOKING_URL = "https://www.booking.com/hotel/za/105-on-beach.en-gb.html";

export default function CTASection() {
    return (
        <section className="relative py-32 overflow-hidden">
            <div className="absolute inset-0">
                <img
                    src="https://cf.bstatic.com/xdata/images/hotel/max300/682926009.jpg?k=c0af88c70bf3bdaa30959d94b261d77ad516dc7f6d9c83040511c5ed69f75a21&o="
                    alt="Terrace with swings"
                    className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-primary/80" />
            </div>
            <div className="relative z-10 max-w-3xl mx-auto px-6 text-center">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                >
                    <h2 className="font-heading text-4xl md:text-5xl font-bold text-white mb-6">
                        Ready for Your<br />Coastal Escape?
                    </h2>
                    <p className="font-body text-white/80 text-lg mb-10 leading-relaxed">
                        Book directly on Booking.com and secure your stay at 105 On Beach.
                        Wake up to the sound of the ocean every morning.
                    </p>
                    <a href={BOOKING_URL} target="_blank" rel="noopener noreferrer">
                        <Button className="bg-white text-primary hover:bg-white/90 font-body text-base px-12 py-6 rounded-full shadow-xl">
                            Book on Booking.com
                        </Button>
                    </a>
                </motion.div>
            </div>
        </section>
    );
}