
"use client";

import Image from "next/image";
import { Trophy, Sparkles, Star } from "lucide-react";
import "./LearningJourneyIllustration.css";

const stairs = Array.from({ length: 7 });

export default function LearningJourneyIllustration() {
  return (
    <div className="journey-art">
      {/* Background */}
      <div className="journey-background" />
      <div className="journey-halo" />
      <div className="journey-orbit journey-orbit-one" />
      <div className="journey-orbit journey-orbit-two" />

      {/* Staircase */}
      <div className="journey-stairs">
        {stairs.map((_, index) => (
          <div
            key={index}
            className={`stair-step stair-${index + 1}`}
          >
            <div className="stair-top" />
            <div className="stair-front" />
            <div className="stair-side" />
          </div>
        ))}
      </div>

      {/* Golden trophy */}
      <div className="hero-trophy">
        <div className="trophy-glow" />

        <div className="trophy-icon">
          <Trophy size={76} strokeWidth={1.6} />
        </div>

        <div className="trophy-neck" />
        <div className="trophy-base" />
        <div className="trophy-pedestal" />
      </div>

      {/* Magical floating book */}
      <div className="hero-book">
        <div className="book-aura" />

        <Image
          src="/images/open-book.png"
          alt="Magical open book representing knowledge and learning"
          width={784}
          height={437}
          priority
          className="book-image"
        />
      </div>

      {/* Animated sparkles */}
      <div className="magic-sparkle magic-one">
        <Sparkles size={24} />
      </div>

      <div className="magic-sparkle magic-two">
        <Star size={17} />
      </div>

      <div className="magic-sparkle magic-three">
        <Sparkles size={20} />
      </div>

      <div className="magic-sparkle magic-four">
        <Star size={15} />
      </div>

      <div className="magic-sparkle magic-five">
        <Sparkles size={17} />
      </div>

      <div className="magic-sparkle magic-six">
        <Star size={13} />
      </div>

      {/* Floating particles */}
      <div className="journey-particle particle-one" />
      <div className="journey-particle particle-two" />
      <div className="journey-particle particle-three" />
      <div className="journey-particle particle-four" />
    </div>
  );
}
