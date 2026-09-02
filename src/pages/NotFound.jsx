import React from "react";
import { Link } from "react-router-dom";
import "./Pages.css";

export default function NotFound() {
  return (
    <main className="placeholder-page contour-bg">
      <div className="placeholder-page__inner">
        <span className="eyebrow">404</span>
        <h1 className="section-title">Page not found</h1>
        <p>
          The page you're looking for doesn't exist — it may have moved, or
          the link might be outdated.
        </p>
        <Link to="/" className="placeholder-page__back">
          &larr; Back to home
        </Link>
      </div>
    </main>
  );
}
