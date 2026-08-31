import React, { useState } from "react";
import { Link } from "react-router-dom";
import "./Home.css";

/*
  Expected assets in: src/assets/homepage/
  ------------------------------------------------
  hero-video.mp4        -> looping background video for the hero section
  hero-video2.mp4        -> second hero video — a dot switcher below the
                             hero lets visitors flip between the two; this
                             one shows no "SK GEO ONE" text overlay
  drone-survey.jpg      -> Drone Survey service card image
  inspection.jpg        -> Inspection service card image
  aerial-photography.jpg-> Aerial Photography service card image
  dgps.jpg               -> DGPS service card image

  Drop your files in with these exact names, or update the imports
  below to match whatever you've already placed in that folder.
*/
import heroVideo from "../assets/homepage/hero-video.mp4";
import heroVideo2 from "../assets/homepage/hero-video2.mp4";
import droneSurveyImg from "../assets/homepage/drone-survey.PNG";
import inspectionImg from "../assets/homepage/Inspection1.jpeg";
import aerialImg from "../assets/homepage/aerial-photography1.jpeg";
import dgpsImg from "../assets/homepage/dgps.jpeg";

const HERO_VIDEOS = [
  { id: "hero-2", src: heroVideo2, showText: false, label: "Hero video 2" },
  { id: "hero-1", src: heroVideo, showText: true, label: "Hero video 1" },
];

const SERVICES = [
  {
    id: "drone-survey",
    title: "Drone Survey",
    image: droneSurveyImg,
    summary: "PPK-grade aerial data capture",
    details:
      "High-precision drone surveying for land parcels, topography and large-scale sites — delivering orthomosaics, DSM, DTM and contour maps built to survey-grade accuracy.",
  },
  {
    id: "inspection",
    title: "Inspection",
    image: inspectionImg,
    summary: "Structural & asset inspection",
    details:
      "Close-range drone inspection of towers, buildings, quarries and infrastructure — spotting defects and tracking progress without scaffolding or downtime.",
  },
  {
    id: "aerial-photography",
    title: "Aerial Photography",
    image: aerialImg,
    summary: "High-resolution imagery",
    details:
      "Cinematic and technical aerial photography for marketing, documentation and site records — captured across Tamil Nadu with production-ready output.",
  },
  {
    id: "dgps",
    title: "DGPS",
    image: dgpsImg,
    summary: "Centimetre-level ground control",
    details:
      "Differential GPS ground control and verification points that anchor every survey to true coordinates — the backbone of our accuracy guarantee.",
  },
];

export default function Home() {
  const [activeHero, setActiveHero] = useState(0);

  return (
    <main className="home">
      {/* ============ HERO ============ */}
      <section className="hero">
        <video
          key={HERO_VIDEOS[activeHero].id}
          className="hero__video"
          autoPlay
          muted
          loop
          playsInline
          poster="/hero-poster.jpg"
        >
          <source src={HERO_VIDEOS[activeHero].src} type="video/mp4" />
        </video>
        <div className="hero__overlay" />

        {HERO_VIDEOS[activeHero].showText && (
          <div className="hero__content">
            <span className="eyebrow">
              N11.6643&deg; E78.1460&deg; &mdash; SALEM, TAMIL NADU
            </span>
            <h1 className="hero__title">SK GEO ONE</h1>
            <p className="hero__tagline">Drone &middot; GIS &middot; DGPS Survey</p>
          </div>
        )}

        <div className="hero__dots" role="tablist" aria-label="Hero videos">
          {HERO_VIDEOS.map((video, index) => (
            <button
              key={video.id}
              type="button"
              role="tab"
              aria-selected={index === activeHero}
              aria-label={video.label}
              className={`hero__dot${index === activeHero ? " is-active" : ""}`}
              onClick={() => setActiveHero(index)}
            />
          ))}
        </div>

        <a href="#about" className="hero__scroll" aria-label="Scroll to about section">
          <span className="hero__scroll-line" />
        </a>
      </section>

      {/* ============ ABOUT (short) ============ */}
      <section id="about" className="about">
        <div className="about__inner">
          <span className="eyebrow">WHO WE ARE</span>
          <h2 className="section-title">About SK Geo One</h2>
          <p className="about__text">
            SK Geo One, based in Salem, Tamil Nadu, offers advanced drone-based
            PPK surveying and mapping services for land, construction, mining,
            agriculture, forestry, and government projects. We deliver precise
            property boundary mapping, topographic surveys, contour mapping,
            and area measurements, along with construction progress
            monitoring, earthwork and cut-fill analysis, and corridor mapping
            for roads, canals, and railways. Our services extend to quarry and
            mine monitoring, farm and plantation mapping, and forest boundary
            and encroachment monitoring. We provide accurate deliverables
            including orthomosaics, DSM, DTM, DEM, contours, 3D models, point
            clouds, CAD drawings, and GIS shapefiles. Trusted for precision,
            speed, and reliable data across Tamil Nadu.
          </p>
          <Link to="/about" className="about__link">
            More about us &rarr;
          </Link>
        </div>
      </section>

      {/* ============ SERVICES ============ */}
      <section className="services contour-bg">
        <span className="eyebrow services__eyebrow">WHAT WE DO</span>
        <h2 className="section-title services__title">Our Services</h2>

        <div className="services__grid">
          {SERVICES.map((service) => (
            <button
              type="button"
              key={service.id}
              className="service-card"
              aria-label={`${service.title} — ${service.summary}`}
            >
              <div className="service-card__inner">
                <div
                  className="service-card__front"
                  style={{ backgroundImage: `url(${service.image})` }}
                >
                  <div className="service-card__front-overlay">
                    <h3>{service.title}</h3>
                    <span className="service-card__hint">{service.summary}</span>
                  </div>
                </div>
                <div className="service-card__back">
                  <h3>{service.title}</h3>
                  <p>{service.details}</p>
                </div>
              </div>
            </button>
          ))}
        </div>

        <Link to="/services" className="about__link services__link">
          All services &rarr;
        </Link>
      </section>

      {/* ============ FOOTER ============ */}
      <footer className="footer">
        <div className="footer__inner">
          <div className="footer__brand">
            <span className="footer__logo">SK GEO ONE</span>
            <p className="footer__tag">
              Drone &middot; GIS &middot; DGPS Survey &mdash; Salem, Tamil Nadu
            </p>
          </div>

          <div className="footer__contact">
            <a href="mailto:skgeoone.survey@gmail.com" className="footer__contact-item">
              <svg
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <rect x="2" y="4" width="20" height="16" rx="2" />
                <path d="m22 6-10 7L2 6" />
              </svg>
              <span>skgeoone.survey@gmail.com</span>
            </a>
            <a href="tel:+919025265522" className="footer__contact-item">
              <svg
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z" />
              </svg>
              <span>+91 90252 65522</span>
            </a>
          </div>

          <nav className="footer__nav">
            <Link to="/">Home</Link>
            <Link to="/about">About</Link>
            <Link to="/services">Services</Link>
            <Link to="/clients">Clients</Link>
            <Link to="/contact">Contact</Link>
          </nav>
        </div>

        <div className="footer__bottom">
          <span>&copy; {new Date().getFullYear()} SK Geo One. All rights reserved.</span>
        </div>
      </footer>
    </main>
  );
}
