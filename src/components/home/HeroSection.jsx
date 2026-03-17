import React from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Star, MapPin } from "lucide-react";
import { Link } from "react-router-dom";

const BOOKING_URL = "https://www.booking.com/hotel/za/105-on-beach.en-gb.html";

export default function HeroSection() {
    return (
        <section className="relative h-screen min-h-[700px] flex items-center justify-center overflow-hidden">
            <div className="absolute inset-0">
                <img
                    src="https://cf.bstatic.com/xdata/images/hotel/max1024x768/682930002.jpg?k=3af2948c4e316675eb247981e3d277989bacba2acf3d106688075bd0d6d9ffe8&o="
                    alt="105 On Beach pool and ocean view"
                    className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/20 to-black/60" />
            </div>

            <div className="relative z-10 text-center px-6 max-w-4xl mx-auto">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, ease: "easeOut" }}
                >
                    <div className="flex items-center justify-center gap-2 mb-6">
                        <MapPin className="w-4 h-4 text-white/80" />
                        <span className="font-body text-sm tracking-[0.2em] uppercase text-white/80">
                            St. Helena Bay, South Africa
                        </span>
                    </div>

                    <h1 className="font-heading text-5xl md:text-7xl lg:text-8xl font-bold text-white leading-tight mb-6">
                        105 On Beach
                    </h1>

                    <p className="font-body text-lg md:text-xl text-white/85 max-w-2xl mx-auto mb-4 leading-relaxed">
                        A beachfront retreat with breathtaking ocean views, where the rhythm of the waves meets warm South African hospitality.
                    </p>

                    <div className="flex items-center justify-center gap-1 mb-10">
                        {[...Array(5)].map((_, i) => (
                            <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-400" />
                        ))}
                        <span className="ml-2 font-body text-sm text-white/80">9.2 / 10 — Wonderful (111 reviews)</span>
                    </div>

                    <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                        <a href={BOOKING_URL} target="_blank" rel="noopener noreferrer">
                            <Button className="bg-white text-foreground hover:bg-white/90 font-body text-base px-10 py-6 rounded-full shadow-xl">
                                Book Your Stay
                            </Button>
                        </a>
                        <Link to="/Rooms">
                            <Button variant="outline" className="border-white/40 text-white hover:bg-white/10 font-body text-base px-10 py-6 rounded-full backdrop-blur-sm bg-white/5">
                                Explore Rooms
                            </Button>
                        </Link>
                    </div>
                </motion.div>
            </div>

            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1.2, duration: 1 }}
                className="absolute bottom-8 left-1/2 -translate-x-1/2"
            >
                <div className="w-6 h-10 rounded-full border-2 border-white/40 flex justify-center pt-2">
                    <motion.div
                        animate={{ y: [0, 8, 0] }}
                        transition={{ repeat: Infinity, duration: 1.5 }}
                        className="w-1.5 h-1.5 rounded-full bg-white/60"
                    />
                </div>
            </motion.div>
        </section>
    );
}