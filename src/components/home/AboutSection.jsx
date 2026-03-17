import React from "react";
import { motion } from "framer-motion";
import { Waves, Sun, Car, Wifi } from "lucide-react";

const FEATURES = [
    { icon: Waves, title: "Beachfront", desc: "Steps from Middle Bay Beach" },
    { icon: Sun, title: "Pool & Terrace", desc: "Year-round outdoor swimming pool" },
    { icon: Car, title: "Free Parking", desc: "Private on-site parking" },
    { icon: Wifi, title: "Free WiFi", desc: "26 Mbps throughout the property" },
];

export default function AboutSection() {
    return (
        <section className="py-24 lg:py-32 bg-background">
            <div className="max-w-7xl mx-auto px-6 lg:px-8">
                <div className="grid lg:grid-cols-2 gap-16 items-center">
                    <motion.div
                        initial={{ opacity: 0, x: -30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                    >
                        <span className="font-body text-xs tracking-[0.25em] uppercase text-primary mb-4 block">
                            Welcome to
                        </span>
                        <h2 className="font-heading text-4xl md:text-5xl font-bold text-foreground mb-6 leading-tight">
                            Your Beachfront<br />Escape Awaits
                        </h2>
                        <p className="font-body text-muted-foreground leading-relaxed mb-6">
                            Nestled directly on the shores of St. Helena Bay, 105 On Beach offers an intimate guest house
                            experience with panoramic ocean views. Our beautifully appointed rooms, warm hospitality from
                            host Diane, and the sound of waves at your doorstep create a perfect coastal retreat.
                        </p>
                        <p className="font-body text-muted-foreground leading-relaxed mb-10">
                            Whether you're watching whales from the terrace, lounging by the pool, or exploring the nearby
                            Columbine Nature Reserve, every moment here is designed for relaxation and rejuvenation.
                        </p>

                        <div className="grid grid-cols-2 gap-6">
                            {FEATURES.map((f) => (
                                <div key={f.title} className="flex items-start gap-3">
                                    <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                                        <f.icon className="w-5 h-5 text-primary" />
                                    </div>
                                    <div>
                                        <p className="font-body text-sm font-semibold text-foreground">{f.title}</p>
                                        <p className="font-body text-xs text-muted-foreground">{f.desc}</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, x: 30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                        className="relative"
                    >
                        <div className="grid grid-cols-2 gap-4">
                            <img
                                src="https://cf.bstatic.com/xdata/images/hotel/max1024x768/682924510.jpg?k=b704486dc556d7afd943ca1e4d50732345682a5d3fe11415b9edf0a63ddb3cf5&o="
                                alt="Pool area"
                                className="rounded-2xl h-64 w-full object-cover"
                            />
                            <img
                                src="https://cf.bstatic.com/xdata/images/hotel/max500/603043751.jpg?k=7d7589cb01828198f60a903e57aa08bdf8196588e4571c7e451cf9f7edadc853&o="
                                alt="Sage Room bedroom"
                                className="rounded-2xl h-64 w-full object-cover mt-8"
                            />
                            <img
                                src="https://cf.bstatic.com/xdata/images/hotel/max500/539273375.jpg?k=ce263bd0fd173cfe61f1308d1e802f08c4424cb45aabb4d45da3764146018c54&o="
                                alt="Whale Room bedroom"
                                className="rounded-2xl h-64 w-full object-cover"
                            />
                            <img
                                src="https://cf.bstatic.com/xdata/images/hotel/max300/682925371.jpg?k=f8449898df07460e37a1ded8f006de6fb1fecaa74f486b4a6f6f5f3a38f18fcf&o="
                                alt="Terrace and pool"
                                className="rounded-2xl h-64 w-full object-cover mt-8"
                            />
                        </div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
}