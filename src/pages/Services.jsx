import React from "react";
import { Link } from "react-router-dom";
import "./Pages.css";

// Placeholder page — full Services breakdown to be built out later.
export default function Services() {
  return (
    <main className="placeholder-page contour-bg">
      <div className="placeholder-page__inner">
        <span className="eyebrow">WHAT WE DO</span>
        <h1 className="section-title">Services</h1>
        <p>
          A detailed breakdown of Drone Survey, Inspection, Aerial
          Photography and DGPS services is coming soon.
        </p>
        <Link to="/" className="placeholder-page__back">
          &larr; Back to home
        </Link>
      </div>
    </main>
  );
}
