import React, { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, X, Waves } from "lucide-react";
import { Button } from "@/components/ui/button";
import { motion, AnimatePresence } from "framer-motion";

const NAV_LINKS = [
    { path: "/Home", label: "Home" },
    { path: "/Rooms", label: "Rooms" },
    { path: "/Gallery", label: "Gallery" },
    { path: "/Location", label: "Location" },
    { path: "/Contact", label: "Contact" },
];

const BOOKING_URL = "https://www.booking.com/hotel/za/105-on-beach.en-gb.html";

export default function Navbar() {
    const [open, setOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);
    const location = useLocation();

    useEffect(() => {
        const onScroll = () => setScrolled(window.scrollY > 40);
        window.addEventListener("scroll", onScroll);
        return () => window.removeEventListener("scroll", onScroll);
    }, []);

    useEffect(() => {
        setOpen(false);
    }, [location.pathname]);

    return (
        <nav
            className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${scrolled
                    ? "bg-white/95 backdrop-blur-md shadow-sm"
                    : "bg-transparent"
                }`}
        >
            <div className="max-w-7xl mx-auto px-6 lg:px-8">
                <div className="flex items-center justify-between h-20">
                    <Link to="/Home" className="flex items-center gap-2.5">
                        <Waves className={`w-7 h-7 transition-colors duration-300 ${scrolled ? "text-primary" : "text-white"}`} />
                        <span className={`font-heading text-xl font-semibold tracking-wide transition-colors duration-300 ${scrolled ? "text-foreground" : "text-white"}`}>
                            105 On Beach
                        </span>
                    </Link>

                    <div className="hidden md:flex items-center gap-8">
                        {NAV_LINKS.map((link) => (
                            <Link
                                key={link.path}
                                to={link.path}
                                className={`font-body text-sm font-medium tracking-wide transition-colors duration-300 hover:opacity-80 ${location.pathname === link.path
                                        ? scrolled ? "text-primary" : "text-white border-b-2 border-white pb-0.5"
                                        : scrolled ? "text-foreground/70" : "text-white/80"
                                    }`}
                            >
                                {link.label}
                            </Link>
                        ))}
                        <a href={BOOKING_URL} target="_blank" rel="noopener noreferrer">
                            <Button className="bg-primary hover:bg-primary/90 text-primary-foreground font-body text-sm px-6 rounded-full">
                                Book Now
                            </Button>
                        </a>
                    </div>

                    <button
                        onClick={() => setOpen(!open)}
                        className={`md:hidden transition-colors ${scrolled ? "text-foreground" : "text-white"}`}
                    >
                        {open ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
                    </button>
                </div>
            </div>

            <AnimatePresence>
                {open && (
                    <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        exit={{ opacity: 0, height: 0 }}
                        className="md:hidden bg-white/95 backdrop-blur-md border-t border-border overflow-hidden"
                    >
                        <div className="px-6 py-6 space-y-4">
                            {NAV_LINKS.map((link) => (
                                <Link
                                    key={link.path}
                                    to={link.path}
                                    className={`block font-body text-base font-medium ${location.pathname === link.path ? "text-primary" : "text-foreground/70"
                                        }`}
                                >
                                    {link.label}
                                </Link>
                            ))}
                            <a href={BOOKING_URL} target="_blank" rel="noopener noreferrer" className="block pt-2">
                                <Button className="w-full bg-primary hover:bg-primary/90 text-primary-foreground font-body rounded-full">
                                    Book Now
                                </Button>
                            </a>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </nav>
    );
}