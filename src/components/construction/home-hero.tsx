"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import { useState } from "react";
import { photos, services } from "@/lib/construction";

const slides = [
  {
    name: "General construction",
    lines: ["Building across", "Mindanao"],
    intro:
      "General construction, renovation and building systems for government agencies and private businesses.",
    photo: photos.crew,
    id: services[0].id,
  },
  {
    name: "Renovation & fit-out",
    lines: ["Renovating", "workplaces"],
    intro:
      "We plan interior upgrades around your staff, operating hours and use of each space.",
    photo: photos.atrium,
    id: services[1].id,
  },
  {
    name: "Building systems",
    lines: ["Connecting", "your facility"],
    intro:
      "We fit out data rooms and install cabling, Wi-Fi and CCTV in new and existing buildings.",
    photo: photos.cabinets,
    id: services[2].id,
  },
];
export function HomeHero() {
  const [index, setIndex] = useState(0);
  const slide = slides[index];
  function step(delta: number) {
    setIndex((i) => (i + delta + slides.length) % slides.length);
  }
  return (
    <section
      className="cs-hero cs-night"
      aria-label="Construction services"
      aria-roledescription="carousel"
      onKeyDown={(e) => {
        if (e.key === "ArrowLeft") step(-1);
        if (e.key === "ArrowRight") step(1);
      }}
    >
      <div className="cs-hero-image" data-slide={index} key={slide.id}>
        <Image
          src={slide.photo.src}
          alt={slide.photo.alt + " (illustrative photo)"}
          fill
          loading="eager"
          fetchPriority="high"
        />
      </div>
      <div className="cs-wrap">
        <div className="cs-home-copy">
          <div aria-live="polite" aria-atomic="true">
            <p className="cs-eyebrow">Cherrvey Construction Services</p>
            <h1>
              {slide.lines[0]}
              <br />
              {slide.lines[1]}
              <span className="cs-stop">.</span>
            </h1>
            <p className="cs-intro">{slide.intro}</p>
          </div>
          <div className="cs-actions">
            <Link href={index === 0 ? "/services" : "/services#" + slide.id} className="cs-btn">
              Our Services <ArrowRight />
            </Link>
            <Link href="/projects" className="cs-btn cs-outline">
              View Projects <ArrowUpRight />
            </Link>
          </div>
        </div>
        <div className="cs-hero-bar">
          <div className="cs-count" aria-hidden="true">
            0{index + 1}
            <span>
              <i style={{ width: ((index + 1) * 100) / slides.length + "%" }} />
            </span>
            <b>0{slides.length}</b>
          </div>
          <div className="cs-hero-nav">
            <span>{slide.name}</span>
            <button type="button" aria-label="Previous service" onClick={() => step(-1)}>
              <ArrowLeft />
            </button>
            <button type="button" aria-label="Next service" onClick={() => step(1)}>
              <ArrowRight />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
