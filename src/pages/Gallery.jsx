import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X } from "lucide-react";

const images = [
    { src: "https://cf.bstatic.com/xdata/images/hotel/max1024x768/682930002.jpg?k=3af2948c4e316675eb247981e3d277989bacba2acf3d106688075bd0d6d9ffe8&o=", alt: "Pool with ocean view", category: "Property" },
    { src: "https://cf.bstatic.com/xdata/images/hotel/max1024x768/682924510.jpg?k=b704486dc556d7afd943ca1e4d50732345682a5d3fe11415b9edf0a63ddb3cf5&o=", alt: "Swimming pool area", category: "Property" },
    { src: "https://cf.bstatic.com/xdata/images/hotel/max500/539273375.jpg?k=ce263bd0fd173cfe61f1308d1e802f08c4424cb45aabb4d45da3764146018c54&o=", alt: "Whale Room bedroom", category: "Whale Room" },
    { src: "https://cf.bstatic.com/xdata/images/hotel/max500/603043751.jpg?k=7d7589cb01828198f60a903e57aa08bdf8196588e4571c7e451cf9f7edadc853&o=", alt: "Sage Room bedroom", category: "Sage Room" },
    { src: "https://cf.bstatic.com/xdata/images/hotel/max500/539273446.jpg?k=72faf18a91b13e373ea288538a368fc1ddaed809af9cd56ec674647dd25cfeed&o=", alt: "Whale Room bathroom", category: "Whale Room" },
    { src: "https://cf.bstatic.com/xdata/images/hotel/max500/646105998.jpg?k=b9f6c37c8fd21ebd66b74a23c971cdf6fa62a74617361e886be6043599f24d32&o=", alt: "Sage Room bathroom", category: "Sage Room" },
    { src: "https://cf.bstatic.com/xdata/images/hotel/max300/682925371.jpg?k=f8449898df07460e37a1ded8f006de6fb1fecaa74f486b4a6f6f5f3a38f18fcf&o=", alt: "Terrace and pool view", category: "Property" },
    { src: "https://cf.bstatic.com/xdata/images/hotel/max300/539273439.jpg?k=bd6ace23e3b3f572bec72092b8acae4f850fc13210c20dea58fb8942af8bab89&o=", alt: "Kitchen area", category: "Whale Room" },
    { src: "https://cf.bstatic.com/xdata/images/hotel/max300/682926009.jpg?k=c0af88c70bf3bdaa30959d94b261d77ad516dc7f6d9c83040511c5ed69f75a21&o=", alt: "Porch with swings", category: "Property" },
    { src: "https://cf.bstatic.com/xdata/images/hotel/max300/539273433.jpg?k=c58f4a35f0b715e643b7e3cb76d8764d53e3fdba90dd7b00052938e4edfb2bd0&o=", alt: "Whale Room bed", category: "Whale Room" },
    { src: "https://cf.bstatic.com/xdata/images/hotel/max300/682929778.jpg?k=472a76e97ec40fb36ca54c6d0facf2ca068d7e3583d1b3f801bdae300372c4cf&o=", alt: "Pool terrace", category: "Property" },
    { src: "https://cf.bstatic.com/xdata/images/hotel/max300/646105862.jpg?k=7889bb71e385005ca9784932ee51761f9df9a0a2960d1c424408c72a6ad53189&o=", alt: "Sage Room living area", category: "Sage Room" },
    { src: "https://cf.bstatic.com/xdata/images/hotel/max300/682930255.jpg?k=6e06f628dc32587dbb35f966633c9fc071e801a88a92309f99f8a2ed60dbc0b9&o=", alt: "Outdoor swing view", category: "Property" },
    { src: "https://cf.bstatic.com/xdata/images/hotel/max300/646104659.jpg?k=a8c95ba629c32ab291fcdfe6b417a8e637ba5a76b1faca9e6cfe25adb8b75413&o=", alt: "Sage Room bed", category: "Sage Room" },
    { src: "https://cf.bstatic.com/xdata/images/hotel/max300/539273453.jpg?k=c4717f309116ba5d911f7bfcaccb368c0644bdcc7391daf331ccb216ffa110ed&o=", alt: "Bathroom details", category: "Whale Room" },
];

const categories = ["All", "Property", "Whale Room", "Sage Room"];

export default function Gallery() {
    const [activeFilter, setActiveFilter] = useState("All");
    const [lightbox, setLightbox] = useState(null);

    const filtered = activeFilter === "All" ? images : images.filter((img) => img.category === activeFilter);

    return (
        <div>
            <section className="relative h-[50vh] min-h-[400px] flex items-center justify-center overflow-hidden">
                <div className="absolute inset-0">
                    <img
                        src="https://cf.bstatic.com/xdata/images/hotel/max300/682930255.jpg?k=6e06f628dc32587dbb35f966633c9fc071e801a88a92309f99f8a2ed60dbc0b9&o="
                        alt="Gallery"
                        className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-black/50" />
                </div>
                <div className="relative z-10 text-center px-6">
                    <h1 className="font-heading text-5xl md:text-6xl font-bold text-white mb-4">Gallery</h1>
                    <p className="font-body text-white/80 max-w-lg mx-auto">
                        Explore our beautiful beachfront property through these images.
                    </p>
                </div>
            </section>

            <section className="py-16 bg-background">
                <div className="max-w-7xl mx-auto px-6 lg:px-8">
                    <div className="flex justify-center gap-3 mb-12 flex-wrap">
                        {categories.map((cat) => (
                            <button
                                key={cat}
                                onClick={() => setActiveFilter(cat)}
                                className={`font-body text-sm px-6 py-2.5 rounded-full transition-all ${activeFilter === cat
                                        ? "bg-primary text-primary-foreground"
                                        : "bg-secondary text-foreground/60 hover:bg-secondary/80"
                                    }`}
                            >
                                {cat}
                            </button>
                        ))}
                    </div>

                    <div className="columns-1 sm:columns-2 lg:columns-3 gap-4 space-y-4">
                        {filtered.map((img, i) => (
                            <motion.div
                                key={img.src}
                                layout
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                exit={{ opacity: 0 }}
                                transition={{ duration: 0.4 }}
                                className="break-inside-avoid cursor-pointer group"
                                onClick={() => setLightbox(img)}
                            >
                                <div className="rounded-2xl overflow-hidden relative">
                                    <img
                                        src={img.src}
                                        alt={img.alt}
                                        className="w-full object-cover group-hover:scale-105 transition-transform duration-700"
                                    />
                                    <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors duration-300" />
                                    <div className="absolute bottom-0 left-0 right-0 p-4 opacity-0 group-hover:opacity-100 transition-opacity">
                                        <p className="font-body text-sm text-white">{img.alt}</p>
                                        <span className="font-body text-xs text-white/70">{img.category}</span>
                                    </div>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            <AnimatePresence>
                {lightbox && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center p-6"
                        onClick={() => setLightbox(null)}
                    >
                        <button
                            onClick={() => setLightbox(null)}
                            className="absolute top-6 right-6 text-white/80 hover:text-white"
                        >
                            <X className="w-8 h-8" />
                        </button>
                        <motion.img
                            initial={{ scale: 0.9, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            exit={{ scale: 0.9, opacity: 0 }}
                            src={lightbox.src}
                            alt={lightbox.alt}
                            className="max-w-full max-h-[85vh] object-contain rounded-xl"
                            onClick={(e) => e.stopPropagation()}
                        />
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
}