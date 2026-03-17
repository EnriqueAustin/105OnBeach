import React from "react";
import { motion } from "framer-motion";
import { Star, Quote } from "lucide-react";

const reviews = [
    {
        name: "Pule",
        country: "South Africa",
        text: "We received a warm welcome from Diane and check in was flawless. The property and room were stunning with panoramic views of the ocean.",
    },
    {
        name: "Silke",
        country: "Germany",
        text: "Sensationally beautiful interior, very tastefully decorated. The owner is extremely kind and welcoming. A truly wonderful place.",
    },
    {
        name: "Miguel",
        country: "South Africa",
        text: "Diane is a spectacular host. The home is stunning, inviting and oh so comfortable. We absolutely loved it here. Will definitely return.",
    },
    {
        name: "Alison",
        country: "South Africa",
        text: "Love meeting Di and her little doggies. The location could not be better — right on the beach with incredible views.",
    },
    {
        name: "Thando",
        country: "South Africa",
        text: "As advertised — great location, beautiful home + super friendly host!",
    },
    {
        name: "Bronwyn",
        country: "South Africa",
        text: "Location was fantastic, great views and value for money. Great host and very clean.",
    },
];

export default function ReviewsSection() {
    return (
        <section className="py-24 lg:py-32 bg-background overflow-hidden">
            <div className="max-w-7xl mx-auto px-6 lg:px-8">
                <div className="text-center mb-16">
                    <span className="font-body text-xs tracking-[0.25em] uppercase text-primary mb-4 block">
                        Guest Reviews
                    </span>
                    <h2 className="font-heading text-4xl md:text-5xl font-bold text-foreground mb-4">
                        What Our Guests Say
                    </h2>
                    <div className="flex items-center justify-center gap-2 mt-4">
                        <div className="bg-primary text-primary-foreground font-body text-lg font-bold px-3 py-1 rounded-lg">
                            9.2
                        </div>
                        <span className="font-body text-muted-foreground">Wonderful · 111 reviews on Booking.com</span>
                    </div>
                </div>

                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {reviews.map((review, i) => (
                        <motion.div
                            key={review.name}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.4, delay: i * 0.1 }}
                            className="bg-card border border-border rounded-2xl p-6 hover:shadow-md transition-shadow"
                        >
                            <Quote className="w-8 h-8 text-primary/20 mb-4" />
                            <p className="font-body text-sm text-foreground/80 leading-relaxed mb-6 italic">
                                "{review.text}"
                            </p>
                            <div className="flex items-center justify-between">
                                <div>
                                    <p className="font-body text-sm font-semibold text-foreground">{review.name}</p>
                                    <p className="font-body text-xs text-muted-foreground">{review.country}</p>
                                </div>
                                <div className="flex gap-0.5">
                                    {[...Array(5)].map((_, j) => (
                                        <Star key={j} className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                                    ))}
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}