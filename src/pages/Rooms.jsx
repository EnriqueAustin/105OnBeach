import React from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Check, Star, Bed, Bath, Thermometer, Coffee, Shirt, Wind } from "lucide-react";

const WHALE_BOOKING = "https://www.booking.com/hotel/za/105-on-beach.en-gb.html";
const SAGE_BOOKING = "https://www.booking.com/hotel/za/105-on-beach-sage-room.en-gb.html";

const amenityIcons = {
    "Queen Bed": Bed,
    "Private Bathroom": Bath,
    "Hairdryer": Wind,
    "Tea & Coffee Maker": Coffee,
    "Electric Kettle": Thermometer,
    "Wardrobe": Shirt,
};

const rooms = [
    {
        name: "The Whale Room",
        subtitle: "Deluxe Double Room with Sea View",
        description: "Step into the Whale Room and be captivated by mesmerising sea views from every angle. This beautifully appointed deluxe double room features elegant coastal decor, a luxurious queen bed, and a private bathroom with all modern amenities. Watch dolphins play in the bay from your window, or simply relax in the warm comfort of this thoughtfully designed space.",
        rating: "9.2",
        reviews: 53,
        location_score: "9.6",
        images: [
            "https://cf.bstatic.com/xdata/images/hotel/max500/539273375.jpg?k=ce263bd0fd173cfe61f1308d1e802f08c4424cb45aabb4d45da3764146018c54&o=",
            "https://cf.bstatic.com/xdata/images/hotel/max500/539273446.jpg?k=72faf18a91b13e373ea288538a368fc1ddaed809af9cd56ec674647dd25cfeed&o=",
            "https://cf.bstatic.com/xdata/images/hotel/max300/539273439.jpg?k=bd6ace23e3b3f572bec72092b8acae4f850fc13210c20dea58fb8942af8bab89&o=",
            "https://cf.bstatic.com/xdata/images/hotel/max300/539273433.jpg?k=c58f4a35f0b715e643b7e3cb76d8764d53e3fdba90dd7b00052938e4edfb2bd0&o=",
        ],
        amenities: ["Queen Bed", "Private Bathroom", "Hairdryer", "Tea & Coffee Maker", "Electric Kettle", "Wardrobe"],
        highlights: ["Direct beachfront access", "Stunning sea views", "Swimming pool with ocean view", "Free WiFi (26 Mbps)", "Free private parking", "Non-smoking"],
        bookingUrl: WHALE_BOOKING,
    },
    {
        name: "The Sage Room",
        subtitle: "Double Room with Ocean View",
        description: "The Sage Room offers a serene escape with panoramic ocean views and beautifully curated decor in warm, natural tones. Featuring a queen bed, private bathroom, and direct terrace access, this room blends comfort with coastal elegance. Enjoy the outdoor dining area or take a few steps to the pool — every detail is designed for your perfect getaway.",
        rating: "9.2",
        reviews: 58,
        location_score: "9.8",
        images: [
            "https://cf.bstatic.com/xdata/images/hotel/max500/603043751.jpg?k=7d7589cb01828198f60a903e57aa08bdf8196588e4571c7e451cf9f7edadc853&o=",
            "https://cf.bstatic.com/xdata/images/hotel/max500/646105998.jpg?k=b9f6c37c8fd21ebd66b74a23c971cdf6fa62a74617361e886be6043599f24d32&o=",
            "https://cf.bstatic.com/xdata/images/hotel/max300/646105862.jpg?k=7889bb71e385005ca9784932ee51761f9df9a0a2960d1c424408c72a6ad53189&o=",
            "https://cf.bstatic.com/xdata/images/hotel/max300/646104659.jpg?k=a8c95ba629c32ab291fcdfe6b417a8e637ba5a76b1faca9e6cfe25adb8b75413&o=",
        ],
        amenities: ["Queen Bed", "Private Bathroom", "Hairdryer", "Tea & Coffee Maker", "Electric Kettle", "Wardrobe"],
        highlights: ["Panoramic ocean views", "Terrace access", "Year-round outdoor pool", "Free WiFi", "Free private parking", "Outdoor dining area"],
        bookingUrl: SAGE_BOOKING,
    },
];

function RoomCard({ room, index }) {
    const [selectedImg, setSelectedImg] = React.useState(0);
    const isReversed = index % 2 === 1;

    return (
        <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="mb-24 last:mb-0"
        >
            <div className={`grid lg:grid-cols-2 gap-12 items-start ${isReversed ? "lg:direction-rtl" : ""}`}>
                <div className={isReversed ? "lg:order-2" : ""}>
                    <div className="rounded-2xl overflow-hidden mb-4">
                        <img
                            src={room.images[selectedImg]}
                            alt={room.name}
                            className="w-full h-80 md:h-96 object-cover"
                        />
                    </div>
                    <div className="grid grid-cols-4 gap-3">
                        {room.images.map((img, i) => (
                            <button
                                key={i}
                                onClick={() => setSelectedImg(i)}
                                className={`rounded-xl overflow-hidden h-20 border-2 transition-all ${selectedImg === i ? "border-primary" : "border-transparent opacity-70 hover:opacity-100"
                                    }`}
                            >
                                <img src={img} alt="" className="w-full h-full object-cover" />
                            </button>
                        ))}
                    </div>
                </div>

                <div className={isReversed ? "lg:order-1" : ""}>
                    <div className="flex items-center gap-3 mb-3">
                        <div className="bg-primary text-primary-foreground font-body text-sm font-bold px-2.5 py-1 rounded-lg">
                            {room.rating}
                        </div>
                        <span className="font-body text-sm text-muted-foreground">
                            Wonderful · {room.reviews} reviews
                        </span>
                    </div>

                    <h2 className="font-heading text-3xl md:text-4xl font-bold text-foreground mb-2">
                        {room.name}
                    </h2>
                    <p className="font-body text-sm text-primary font-medium mb-6">
                        {room.subtitle}
                    </p>
                    <p className="font-body text-muted-foreground leading-relaxed mb-8">
                        {room.description}
                    </p>

                    <div className="mb-8">
                        <h4 className="font-body text-xs tracking-[0.2em] uppercase text-foreground/50 mb-4">Room Amenities</h4>
                        <div className="grid grid-cols-2 gap-3">
                            {room.amenities.map((a) => {
                                const Icon = amenityIcons[a] || Check;
                                return (
                                    <div key={a} className="flex items-center gap-2.5">
                                        <Icon className="w-4 h-4 text-primary" />
                                        <span className="font-body text-sm text-foreground/70">{a}</span>
                                    </div>
                                );
                            })}
                        </div>
                    </div>

                    <div className="mb-8">
                        <h4 className="font-body text-xs tracking-[0.2em] uppercase text-foreground/50 mb-4">Highlights</h4>
                        <div className="grid grid-cols-2 gap-2.5">
                            {room.highlights.map((h) => (
                                <div key={h} className="flex items-center gap-2.5">
                                    <Check className="w-4 h-4 text-green-600" />
                                    <span className="font-body text-sm text-foreground/70">{h}</span>
                                </div>
                            ))}
                        </div>
                    </div>

                    <a href={room.bookingUrl} target="_blank" rel="noopener noreferrer">
                        <Button className="bg-primary hover:bg-primary/90 text-primary-foreground font-body text-base px-10 py-6 rounded-full">
                            Book {room.name} on Booking.com
                        </Button>
                    </a>
                </div>
            </div>
        </motion.div>
    );
}

export default function Rooms() {
    return (
        <div>
            <section className="relative h-[50vh] min-h-[400px] flex items-center justify-center overflow-hidden">
                <div className="absolute inset-0">
                    <img
                        src="https://cf.bstatic.com/xdata/images/hotel/max300/539273433.jpg?k=c58f4a35f0b715e643b7e3cb76d8764d53e3fdba90dd7b00052938e4edfb2bd0&o="
                        alt="Room"
                        className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-black/50" />
                </div>
                <div className="relative z-10 text-center px-6">
                    <h1 className="font-heading text-5xl md:text-6xl font-bold text-white mb-4">Our Rooms</h1>
                    <p className="font-body text-white/80 max-w-lg mx-auto">
                        Two unique rooms, each thoughtfully designed with comfort and ocean views in mind.
                    </p>
                </div>
            </section>

            <section className="py-24 bg-background">
                <div className="max-w-7xl mx-auto px-6 lg:px-8">
                    {rooms.map((room, i) => (
                        <RoomCard key={room.name} room={room} index={i} />
                    ))}
                </div>
            </section>

            <section className="py-20 bg-secondary">
                <div className="max-w-4xl mx-auto px-6 text-center">
                    <h3 className="font-heading text-3xl font-bold text-foreground mb-4">Shared Amenities</h3>
                    <p className="font-body text-muted-foreground mb-8">Both rooms include access to these wonderful property features.</p>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                        {["Outdoor Swimming Pool", "Beachfront Access", "Spacious Terrace", "Private Parking", "Free WiFi", "Garden & Patio", "Swing Chairs", "BBQ Area"].map((a) => (
                            <div key={a} className="bg-card rounded-xl p-4 text-center shadow-sm">
                                <Check className="w-5 h-5 text-primary mx-auto mb-2" />
                                <span className="font-body text-sm text-foreground/70">{a}</span>
                            </div>
                        ))}
                    </div>
                </div>
            </section>
        </div>
    );
}