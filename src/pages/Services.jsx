import React from "react";
import "./Services.css";

/*
  Expected assets in: src/assets/services/
  See PUT_YOUR_FILES_HERE.txt in that folder for the full list and notes.
*/
import droneSurveyImg from "../assets/services/service-deliverables.jpeg";
import dgpsImg from "../assets/services/service-dgps.jpeg";
import topoImg from "../assets/services/service-topographic-mapping1.jpeg";
import constructionImg from "../assets/services/service-construction-monitoring1.jpeg";
import quarryImg from "../assets/services/service-quarry-mining1.jpeg";
import agricultureImg from "../assets/services/service-agriculture1.jpeg";
import gisImg from "../assets/services/service-forest.jpeg";
import inspectionImg from "../assets/services/inspection2.jpeg";

// Drawn from the company description — edit freely, no structural changes needed.
const SERVICES = [
  {
    id: "service-deliverables",
    number: "01",
    title: "our service deliverables",
    image: droneSurveyImg,
    description:
      " Accurate, ready-to-use outputs including orthomosaics, DSM, DTM, DEM, contours, 3D models, point clouds, CAD drawings and GIS shapefiles.",
  },
  {
    id: "dgps",
    number: "02",
    title: "DGPS / GNSS Ground Control",
    image: dgpsImg,
    description:
      "Differential GPS and GNSS ground control points that anchor every survey to true coordinates — the accuracy backbone behind all of our deliverables.",
  },
  {
    id: "topographic-mapping",
    number: "03",
    title: "Topographic & Contour Mapping",
    image: topoImg,
    description:
      "Precise property boundary mapping, topographic surveys, contour mapping and area measurements for land parcels of any size.",
  },
  {
    id: "construction-monitoring",
    number: "04",
    title: "Construction Progress Monitoring",
    image: constructionImg,
    description:
      "Recurring aerial monitoring of construction progress, earthwork and cut-fill analysis, plus corridor mapping for roads, canals and railways.",
  },
  {
    id: "quarry-mining",
    number: "05",
    title: "Quarry & Mine Monitoring",
    image: quarryImg,
    description:
      "Volumetric stockpile analysis and ongoing monitoring for quarry and mining operations — tracking extraction and material volumes over time.",
  },
  {
    id: "agriculture",
    number: "06",
    title: "Agriculture & Forestry Mapping",
    image: agricultureImg,
    description:
      "Farm and plantation mapping, plus forest boundary and encroachment monitoring — giving landowners a clear, current picture of their land.",
  },
  {
    id: "forest-mapping",
    number: "07",
    title: "Forest monitoring & GIS Mapping",
    image: gisImg,
    description:
      "GIS mapping and monitoring of forest boundaries, encroachments, and land use changes — providing actionable insights for conservation and management.",
  },
  {
    id: "Inspection",
    number: "08",
    title: "Inspection Services",
    image: inspectionImg,
    description:
      "Accurate, ready-to-use outputs including orthomosaics, DSM, DTM, DEM, contours, 3D models, point clouds, CAD drawings and GIS shapefiles.",
  },
];

export default function Services() {
  return (
    <main className="services-page">
      <section className="services-hero">
        <span className="eyebrow">WHAT WE DO</span>
        <h1 className="section-title gold-title">Our Services</h1>
        <p className="services-hero__sub">
          Hover any service to see what it covers.
        </p>
      </section>

      <section className="services-list contour-bg">
        {SERVICES.map((service) => (
          <article className="service-row" key={service.id}>
            <div className="service-row__image-wrap">
              <img
                src={service.image}
                alt={service.title}
                className="service-row__image"
              />
              <span className="service-row__number">{service.number}</span>
            </div>

            <div className="service-row__panel">
              <span className="service-row__panel-number">{service.number}</span>
              <h2 className="service-row__title">{service.title}</h2>
              <p className="service-row__desc">{service.description}</p>
            </div>
          </article>
        ))}
      </section>
    </main>
  );
}
