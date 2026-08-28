import React from "react";
import { Link } from "react-router-dom";
import "./Pages.css";

// Placeholder page — client logos and case studies to be built out later.
export default function Clients() {
  return (
    <main className="placeholder-page contour-bg">
      <div className="placeholder-page__inner">
        <span className="eyebrow">WHO WE'VE WORKED WITH</span>
        <h1 className="section-title">Clients</h1>
        <p>Client logos and case studies are coming soon.</p>
        <Link to="/" className="placeholder-page__back">
          &larr; Back to home
        </Link>
      </div>
    </main>
  );
}
