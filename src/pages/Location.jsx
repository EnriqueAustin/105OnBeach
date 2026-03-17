import React from "react";
import { motion } from "framer-motion";
import { MapPin, Navigation, Mountain, Fish, Compass, TreePine, Clock, Car } from "lucide-react";
import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";

const attractions = [
    {
        name: "Middle Bay Beach",
        distance: "Steps away",
        icon: Fish,
        desc: "Right at your doorstep — golden sands and gentle waves for swimming and relaxation.",
    },
    {
        name: "Vasco da Gama Monument",
        distance: "1.6 mi",
        icon: Compass,
        desc: "Historic monument commemorating the explorer's arrival in St. Helena Bay.",
    },
    {
        name: "Columbine Nature Reserve",
        distance: "14 mi",
        icon: TreePine,
        desc: "A coastal nature reserve with hiking trails, wildflowers, and a historic lighthouse.",
    },
    {
        name: "West Coast Fossil Park",
        distance: "20 mi",
        icon: Mountain,
        desc: "World-renowned fossil site with prehistoric animal remains and guided tours.",
    },
    {
        name: "Bergriver Golf Course",
        distance: "17 mi",
        icon: Navigation,
        desc: "A scenic 18-hole golf course set against the backdrop of the Swartland landscape.",
    },
    {
        name: "Saldanha Bay",
        distance: "25 mi",
        icon: Fish,
        desc: "A major fishing harbour and gateway to the West Coast National Park and Langebaan Lagoon.",
    },
];

const ratings = [
    { label: "Staff", score: 9.6 },
    { label: "Facilities", score: 9.3 },
    { label: "Cleanliness", score: 9.6 },
    { label: "Comfort", score: 9.6 },
    { label: "Value for Money", score: 9.4 },
    { label: "Location", score: 9.7 },
    { label: "Free WiFi", score: 8.8 },
];

export default function Location() {
    return (
        <div>
            <section className="relative h-[50vh] min-h-[400px] flex items-center justify-center overflow-hidden">
                <div className="absolute inset-0">
                    <img
                        src="https://cf.bstatic.com/xdata/images/hotel/max300/682929778.jpg?k=472a76e97ec40fb36ca54c6d0facf2ca068d7e3583d1b3f801bdae300372c4cf&o="
                        alt="Location view"
                        className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-black/50" />
                </div>
                <div className="relative z-10 text-center px-6">
                    <h1 className="font-heading text-5xl md:text-6xl font-bold text-white mb-4">Location</h1>
                    <p className="font-body text-white/80 max-w-lg mx-auto">
                        Discover St. Helena Bay and the stunning West Coast of South Africa.
                    </p>
                </div>
            </section>

            <section className="py-24 bg-background">
                <div className="max-w-7xl mx-auto px-6 lg:px-8">
                    <div className="grid lg:grid-cols-2 gap-16">
                        <div>
                            <span className="font-body text-xs tracking-[0.25em] uppercase text-primary mb-4 block">Find Us</span>
                            <h2 className="font-heading text-3xl md:text-4xl font-bold text-foreground mb-6">
                                105 Beach Road,<br />St. Helena Bay
                            </h2>
                            <p className="font-body text-muted-foreground leading-relaxed mb-8">
                                Located directly on the beachfront in the peaceful village of St. Helena Bay, Western Cape.
                                Our guest house sits on Middle Bay Beach, offering uninterrupted views of the Atlantic Ocean.
                                The area is renowned for whale watching (June–November), incredible sunsets, and the relaxed
                                West Coast lifestyle.
                            </p>

                            <div className="bg-card border border-border rounded-2xl p-6 mb-8">
                                <h4 className="font-body text-sm font-semibold text-foreground mb-4 flex items-center gap-2">
                                    <Car className="w-4 h-4 text-primary" />
                                    Getting Here
                                </h4>
                                <div className="space-y-3 font-body text-sm text-muted-foreground">
                                    <div className="flex justify-between">
                                        <span>From Cape Town</span>
                                        <span className="font-medium text-foreground">~1.5 hours drive</span>
                                    </div>
                                    <div className="flex justify-between">
                                        <span>Cape Town International Airport</span>
                                        <span className="font-medium text-foreground">~150 km</span>
                                    </div>
                                    <div className="flex justify-between">
                                        <span>Langebaan</span>
                                        <span className="font-medium text-foreground">~45 min drive</span>
                                    </div>
                                </div>
                            </div>

                            <div className="bg-card border border-border rounded-2xl p-6">
                                <h4 className="font-body text-sm font-semibold text-foreground mb-4">Guest Ratings</h4>
                                <div className="space-y-3">
                                    {ratings.map((r) => (
                                        <div key={r.label} className="flex items-center gap-3">
                                            <span className="font-body text-sm text-muted-foreground w-32">{r.label}</span>
                                            <div className="flex-1 h-2 bg-secondary rounded-full overflow-hidden">
                                                <div
                                                    className="h-full bg-primary rounded-full"
                                                    style={{ width: `${(r.score / 10) * 100}%` }}
                                                />
                                            </div>
                                            <span className="font-body text-sm font-semibold text-foreground w-8">{r.score}</span>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>

                        <div>
                            <div className="rounded-2xl overflow-hidden h-80 mb-8 border border-border">
                                <MapContainer
                                    center={[-32.7588, 17.9951]}
                                    zoom={13}
                                    style={{ height: "100%", width: "100%" }}
                                    scrollWheelZoom={false}
                                >
                                    <TileLayer
                                        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                                        attribution='&copy; OpenStreetMap'
                                    />
                                    <Marker position={[-32.7588, 17.9951]}>
                                        <Popup>
                                            <strong>105 On Beach</strong><br />
                                            105 Beach Road, St. Helena Bay
                                        </Popup>
                                    </Marker>
                                </MapContainer>
                            </div>

                            <div className="space-y-4">
                                {attractions.map((a, i) => (
                                    <motion.div
                                        key={a.name}
                                        initial={{ opacity: 0, x: 20 }}
                                        whileInView={{ opacity: 1, x: 0 }}
                                        viewport={{ once: true }}
                                        transition={{ duration: 0.4, delay: i * 0.08 }}
                                        className="bg-card border border-border rounded-xl p-5 hover:shadow-md transition-shadow"
                                    >
                                        <div className="flex items-start gap-4">
                                            <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                                                <a.icon className="w-5 h-5 text-primary" />
                                            </div>
                                            <div className="flex-1">
                                                <div className="flex items-center justify-between mb-1">
                                                    <h4 className="font-body text-sm font-semibold text-foreground">{a.name}</h4>
                                                    <span className="font-body text-xs text-primary font-medium">{a.distance}</span>
                                                </div>
                                                <p className="font-body text-xs text-muted-foreground leading-relaxed">{a.desc}</p>
                                            </div>
                                        </div>
                                    </motion.div>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
}