import React from "react";
import HeroSection from "../components/home/HeroSection";
import AboutSection from "../components/home/AboutSection";
import RoomsPreview from "../components/home/RoomsPreview";
import ReviewsSection from "../components/home/ReviewsSection";
import CTASection from "../components/home/CTASection";

export default function Home() {
    return (
        <div>
            <HeroSection />
            <AboutSection />
            <RoomsPreview />
            <ReviewsSection />
            <CTASection />
        </div>
    );
}