import React from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { ArrowRight, Users, Bed, Bath } from "lucide-react";
import { Link } from "react-router-dom";

const rooms = [
    {
        name: "The Whale Room",
        desc: "A deluxe double room with mesmerising sea views, queen bed, and elegant coastal decor. Perfectly appointed with everything you need for a luxurious beachfront stay.",
        image: "https://cf.bstatic.com/xdata/images/hotel/max500/539273375.jpg?k=ce263bd0fd173cfe61f1308d1e802f08c4424cb45aabb4d45da3764146018c54&o=",
        features: ["Queen Bed", "Sea View", "Private Bathroom"],
        rating: "9.2",
    },
    {
        name: "The Sage Room",
        desc: "A beautifully styled room with panoramic ocean views, tasteful decor in warm sage tones, and direct access to the terrace and pool area.",
        image: "https://cf.bstatic.com/xdata/images/hotel/max500/603043751.jpg?k=7d7589cb01828198f60a903e57aa08bdf8196588e4571c7e451cf9f7edadc853&o=",
        features: ["Queen Bed", "Ocean View", "Private Bathroom"],
        rating: "9.2",
    },
];

export default function RoomsPreview() {
    return (
        <section className="py-24 lg:py-32 bg-secondary">
            <div className="max-w-7xl mx-auto px-6 lg:px-8">
                <div className="text-center mb-16">
                    <span className="font-body text-xs tracking-[0.25em] uppercase text-primary mb-4 block">
                        Accommodations
                    </span>
                    <h2 className="font-heading text-4xl md:text-5xl font-bold text-foreground mb-4">
                        Our Rooms
                    </h2>
                    <p className="font-body text-muted-foreground max-w-lg mx-auto">
                        Two beautifully appointed rooms, each with stunning views of the Atlantic Ocean and St. Helena Bay.
                    </p>
                </div>

                <div className="grid md:grid-cols-2 gap-8">
                    {rooms.map((room, i) => (
                        <motion.div
                            key={room.name}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: i * 0.15 }}
                            className="bg-card rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition-shadow duration-500 group"
                        >
                            <div className="relative h-72 overflow-hidden">
                                <img
                                    src={room.image}
                                    alt={room.name}
                                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                                />
                                <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm rounded-full px-3 py-1.5">
                                    <span className="font-body text-sm font-semibold text-primary">{room.rating}/10</span>
                                </div>
                            </div>
                            <div className="p-8">
                                <h3 className="font-heading text-2xl font-semibold text-foreground mb-3">{room.name}</h3>
                                <p className="font-body text-sm text-muted-foreground leading-relaxed mb-6">{room.desc}</p>
                                <div className="flex flex-wrap gap-3 mb-6">
                                    {room.features.map((f) => (
                                        <span key={f} className="font-body text-xs bg-secondary text-foreground/70 px-3 py-1.5 rounded-full">
                                            {f}
                                        </span>
                                    ))}
                                </div>
                                <Link to="/Rooms">
                                    <Button variant="outline" className="rounded-full font-body text-sm group/btn">
                                        View Details
                                        <ArrowRight className="w-4 h-4 ml-2 group-hover/btn:translate-x-1 transition-transform" />
                                    </Button>
                                </Link>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}