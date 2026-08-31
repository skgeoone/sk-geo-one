import React, { useState } from "react";
import "./About.css";

/*
  Expected assets in: src/assets/about/
  See PUT_YOUR_FILES_HERE.txt in that folder for the full list and notes.
*/
import logoImg from "../assets/about/LogoMain.png";
import showcaseVideo from "../assets/about/company-showcase.mp4";
import showcaseVideo2 from "../assets/about/company-showcase2.mp4";
import showcaseVideo3 from "../assets/about/company-showcase3.mp4";
import shakilImg from "../assets/about/director-shakil.jpeg";
import kishoreImg from "../assets/about/director-kishore.jpeg";
import project1Img from "../assets/about/project-1.jpeg";
import project2Img from "../assets/about/project-2.jpeg";
import project3Img from "../assets/about/project-3.jpeg";
import project4Img from "../assets/about/project-4.jpeg";

const SHOWCASE_VIDEOS = [
  { id: "showcase-1", src: showcaseVideo, label: "Showcase video 1" },
  { id: "showcase-2", src: showcaseVideo2, label: "Showcase video 2" },
  { id: "showcase-3", src: showcaseVideo3, label: "Showcase video 3" },
];

const DIRECTORS = [
  {
    id: "shakil-khan",
    name: "Shakil Khan",
    title: "Founder & Geospatial Technology Director",
    image: shakilImg,
    // Shifts the visible crop down so the top of the head isn't cut off
    focalPosition: "center 15%",
    bio: [
      "Founder & Geospatial Technology Director of SK GeoOne, with an M.Sc. in Geology and 4+ years of experience in Drone Survey, DGPS/GNSS Surveying, Photogrammetry and Geospatial Data Processing.",
      "As a Licensed Medium Category Drone Pilot, I specialize in accurate surveying, drone mapping, 3D modelling, topographical and boundary surveys, and geospatial data analysis.",
      "At SK GeoOne, I lead survey planning, field operations and data processing, delivering reliable, technology-driven geospatial solutions.",
    ],
  },
  {
    id: "kishore-kumar",
    name: "Kishore Kumar",
    title: "Founder & Geospatial Technology Director",
    image: kishoreImg,
    focalPosition: "center 15%",
    bio: [
      "Founder & Geospatial Technology Director of SK GeoOne, with an M.Sc. in Geology and 4+ years of experience in Drone Survey, DGPS/GNSS Surveying, Photogrammetry and Geospatial Data Processing.",
      "As a Licensed Medium Category Drone Pilot, I specialize in accurate surveying, drone mapping, 3D modelling, topographical and boundary surveys, and geospatial data analysis.",
      "At SK GeoOne, I lead survey planning, field operations and data processing, delivering reliable, technology-driven geospatial solutions.",
    ],
  },
];

// Placeholder project entries built around SK Geo One's existing service
// lineup — swap in real project names, locations, and descriptions here
// whenever they're ready. No structural changes needed elsewhere.
const PROJECTS = [
  {
    id: "land-boundary",
    title: "Land Boundary Survey",
    image: project1Img,
    blurb: "Precise property boundary mapping and area measurement for a land parcel in Tamil Nadu.",
  },
  {
    id: "construction-monitoring",
    title: "Construction Progress Monitoring",
    image: project2Img,
    blurb: "Recurring drone flights tracking earthwork and cut-fill progress across a construction site.",
  },
  {
    id: "quarry-analysis",
    title: "Quarry & Mine Volume Analysis",
    image: project3Img,
    blurb: "Volumetric stockpile analysis and monitoring for an active quarry operation.",
  },
  {
    id: "farm-mapping",
    title: "Agricultural Farm Mapping",
    image: project4Img,
    blurb: "Plantation boundary mapping and crop-area assessment for a farm client.",
  },
];

export default function About() {
  const [activeVideo, setActiveVideo] = useState(0);

  return (
    <main className="about-page">
      {/* ============ INTRO — LOGO BACKDROP ============ */}
      <section
        className="about-hero"
        style={{ backgroundImage: `url(${logoImg})` }}
      >
        <div className="about-hero__overlay" />
        <div className="about-hero__content">
          <span className="eyebrow">WHO WE ARE</span>
          <h1 className="about-hero__title">About SK Geo One</h1>
          <p className="about-hero__tagline">
            Drone &middot; GIS &middot; DGPS Survey &mdash; Salem, Tamil Nadu
          </p>
        </div>
      </section>

      {/* ============ COMPANY DETAILS ============ */}
      <section className="about-section contour-bg">
        <div className="about-section__inner about-company">
          <span className="eyebrow">COMPANY OVERVIEW</span>
          <h2 className="section-title gold-title">What We Do</h2>
          <p className="about-company__text">
            SK Geo One, based in Salem, Tamil Nadu, offers advanced
            drone-based PPK surveying and mapping services for land,
            construction, mining, agriculture, forestry, and government
            projects. We deliver precise property boundary mapping,
            topographic surveys, contour mapping, and area measurements,
            along with construction progress monitoring, earthwork and
            cut-fill analysis, and corridor mapping for roads, canals, and
            railways. Our services extend to quarry and mine monitoring,
            farm and plantation mapping, and forest boundary and
            encroachment monitoring. We provide accurate deliverables
            including orthomosaics, DSM, DTM, DEM, contours, 3D models,
            point clouds, CAD drawings, and GIS shapefiles. Trusted for
            precision, speed, and reliable data across Tamil Nadu.
          </p>

          <div className="about-company__chips">
            {[
              "Land Surveying",
              "Construction Monitoring",
              "Mining & Quarry",
              "Agriculture",
              "Forestry",
              "Government Projects",
            ].map((chip) => (
              <span className="chip" key={chip}>
                {chip}
              </span>
            ))}
          </div>
        </div>

        {/* Showcase video */}
        <div className="about-video">
          <video
            key={SHOWCASE_VIDEOS[activeVideo].id}
            className="about-video__el"
            autoPlay
            muted
            loop
            playsInline
            preload="metadata"
          >
            <source src={SHOWCASE_VIDEOS[activeVideo].src} type="video/mp4" />
          </video>

          <div className="about-video__dots" role="tablist" aria-label="Showcase videos">
            {SHOWCASE_VIDEOS.map((video, index) => (
              <button
                key={video.id}
                type="button"
                role="tab"
                aria-selected={index === activeVideo}
                aria-label={video.label}
                className={`about-video__dot${index === activeVideo ? " is-active" : ""}`}
                onClick={() => setActiveVideo(index)}
              />
            ))}
          </div>
        </div>
      </section>

      {/* ============ DIRECTORS ============ */}
      <section className="about-section about-section--surface">
        <div className="about-section__inner">
          <span className="eyebrow">LEADERSHIP</span>
          <h2 className="section-title gold-title">Managing Directors</h2>

          <div className="directors-grid">
            {DIRECTORS.map((person, index) => (
              <article
                className={`director-card${index % 2 === 1 ? " director-card--reverse" : ""}`}
                key={person.id}
              >
                <div className="director-card__photo-wrap">
                  <img
                    src={person.image}
                    alt={person.name}
                    className="director-card__photo"
                    style={person.focalPosition ? { objectPosition: person.focalPosition } : undefined}
                  />
                </div>
                <div className="director-card__content">
                  <h3 className="director-card__name">{person.name}</h3>
                  <span className="director-card__title">{person.title}</span>
                  {person.bio.map((para, i) => (
                    <p className="director-card__bio" key={i}>
                      {para}
                    </p>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ============ PAST PROJECTS ============ */}
      <section className="about-section contour-bg">
        <div className="about-section__inner">
          <span className="eyebrow">OUR WORK</span>
          <h2 className="section-title gold-title">Projects We've Delivered</h2>

          <div className="projects-grid">
            {PROJECTS.map((project) => (
              <article className="project-card" key={project.id}>
                <div
                  className="project-card__image"
                  style={{ backgroundImage: `url(${project.image})` }}
                />
                <div className="project-card__body">
                  <h3>{project.title}</h3>
                  <p>{project.blurb}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
