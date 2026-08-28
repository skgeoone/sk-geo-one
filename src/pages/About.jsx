import React from "react";
import { Link } from "react-router-dom";
import "./Pages.css";

// Placeholder page — full About content to be built out later.
export default function About() {
  return (
    <main className="placeholder-page contour-bg">
      <div className="placeholder-page__inner">
        <span className="eyebrow">ABOUT SK GEO ONE</span>
        <h1 className="section-title">About</h1>
        <p>
          The full About page is coming soon — team, equipment, certifications
          and project history for SK Geo One.
        </p>
        <Link to="/" className="placeholder-page__back">
          &larr; Back to home
        </Link>
      </div>
    </main>
  );
}
