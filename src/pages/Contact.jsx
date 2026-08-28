import React from "react";
import { Link } from "react-router-dom";
import "./Pages.css";

// Placeholder page — contact form and map to be built out later.
export default function Contact() {
  return (
    <main className="placeholder-page contour-bg">
      <div className="placeholder-page__inner">
        <span className="eyebrow">GET IN TOUCH</span>
        <h1 className="section-title">Contact</h1>
        <p>
          Reach us at{" "}
          <a href="mailto:skgeoone.survey@gmail.com">skgeoone.survey@gmail.com</a>{" "}
          or <a href="tel:+919025265522">+91 90252 65522</a>. A full contact
          form is coming soon.
        </p>
        <Link to="/" className="placeholder-page__back">
          &larr; Back to home
        </Link>
      </div>
    </main>
  );
}
