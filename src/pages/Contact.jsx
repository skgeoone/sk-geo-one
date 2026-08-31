import React, { useRef, useState } from "react";
import emailjs from "@emailjs/browser";
import "./Contact.css";

/*
  EmailJS setup (no backend needed):
  1. Create a free account at https://www.emailjs.com
  2. Add an Email Service connected to skgeoone.survey@gmail.com
     (Email Services -> Add New Service -> Gmail -> follow the OAuth steps)
  3. In your Email Template, make sure the variables match this form's
     field names: {{user_name}}  {{user_email}}  {{phone}}  {{message}}
     "To email" should be set to skgeoone.survey@gmail.com
  4. Copy your Service ID, Template ID, and Public Key from the EmailJS
     dashboard and paste them below.
*/
const EMAILJS_SERVICE_ID = "service_cwjcj5j";
const EMAILJS_TEMPLATE_ID = "template_7w6i2ig";
const EMAILJS_PUBLIC_KEY = "9hLdAdnPHoSAUxBgr";

const CONTACT_EMAIL = "skgeoone.survey@gmail.com";
const CONTACT_PHONE_DISPLAY = "+91 90252 65522";
const CONTACT_PHONE_TEL = "+919025265522";
const INSTAGRAM_HANDLE = "sk_geoone__";
const INSTAGRAM_URL = "https://instagram.com/sk_geoone__";
const ADDRESS_LINE_1 = "Shop No. 5, Ganesh Complex, KMS Garden";
const ADDRESS_LINE_2 = "Ramakrishna Road Signal, Salem - 636016";
const MAPS_URL =
  "https://www.google.com/maps/search/?api=1&query=" +
  encodeURIComponent(
    "Shop No.5 Ganesh Complex KMS Garden Ramakrishna Road Signal Salem 636016"
  );

export default function Contact() {
  const formRef = useRef(null);
  const [status, setStatus] = useState("idle"); // idle | sending | success | error

  const handleSubmit = (e) => {
    e.preventDefault();

    if (EMAILJS_SERVICE_ID === "YOUR_SERVICE_ID") {
      // Not configured yet — see the setup comment above.
      setStatus("error");
      return;
    }

    setStatus("sending");

    emailjs
      .sendForm(EMAILJS_SERVICE_ID, EMAILJS_TEMPLATE_ID, formRef.current, {
        publicKey: EMAILJS_PUBLIC_KEY,
      })
      .then(() => {
        setStatus("success");
        formRef.current.reset();
      })
      .catch(() => {
        setStatus("error");
      });
  };

  return (
    <main className="contact-page">
      <section className="contact-hero">
        <span className="eyebrow">GET IN TOUCH</span>
        <h1 className="section-title gold-title">Contact Us</h1>
        <p className="contact-hero__sub">
          Tell us what you need surveyed — we'll get back to you shortly.
        </p>
      </section>

      <section className="contact-grid contour-bg">
        {/* ============ QUERY FORM ============ */}
        <div className="contact-card">
          <span className="eyebrow">SEND A QUERY</span>
          <h2 className="contact-card__title">Request a Survey</h2>

          <form ref={formRef} className="contact-form" onSubmit={handleSubmit}>
            <label className="contact-form__field">
              <span>Name</span>
              <input type="text" name="user_name" required placeholder="Your full name" />
            </label>

            <label className="contact-form__field">
              <span>Email</span>
              <input type="email" name="user_email" required placeholder="you@example.com" />
            </label>

            <label className="contact-form__field">
              <span>Phone Number</span>
              <input type="tel" name="phone" required placeholder="+91 90252 65522" />
            </label>

            <label className="contact-form__field">
              <span>Requirement</span>
              <textarea
                name="message"
                required
                rows={5}
                placeholder="Tell us about your survey — location, land type, project timeline, etc."
              />
            </label>

            <button type="submit" className="contact-form__submit" disabled={status === "sending"}>
              {status === "sending" ? "Sending…" : "Submit Query"}
            </button>

            {status === "success" && (
              <p className="contact-form__status contact-form__status--ok">
                Thank you — your query has been sent. We'll be in touch soon.
              </p>
            )}
            {status === "error" && (
              <p className="contact-form__status contact-form__status--error">
                Something went wrong sending your query. Please try again, or
                reach us directly at {CONTACT_EMAIL}.
              </p>
            )}
          </form>
        </div>

        {/* ============ CONTACT INFO ============ */}
        <div className="contact-card">
          <span className="eyebrow">REACH US DIRECTLY</span>
          <h2 className="contact-card__title">Contact Details</h2>

          <ul className="contact-info-list">
            <li>
              <a href={`mailto:${CONTACT_EMAIL}`} className="contact-info-item">
                <span className="contact-info-item__icon">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <rect x="2" y="4" width="20" height="16" rx="2" />
                    <path d="m22 6-10 7L2 6" />
                  </svg>
                </span>
                <span>{CONTACT_EMAIL}</span>
              </a>
            </li>

            <li>
              <a href={`tel:${CONTACT_PHONE_TEL}`} className="contact-info-item">
                <span className="contact-info-item__icon">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z" />
                  </svg>
                </span>
                <span>{CONTACT_PHONE_DISPLAY}</span>
              </a>
            </li>

            <li>
              <a
                href={INSTAGRAM_URL}
                target="_blank"
                rel="noreferrer"
                className="contact-info-item"
              >
                <span className="contact-info-item__icon">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <rect x="2" y="2" width="20" height="20" rx="5" />
                    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                    <path d="M17.5 6.5h.01" />
                  </svg>
                </span>
                <span>@{INSTAGRAM_HANDLE}</span>
              </a>
            </li>

            <li>
              <a
                href={MAPS_URL}
                target="_blank"
                rel="noreferrer"
                className="contact-info-item contact-info-item--address"
              >
                <span className="contact-info-item__icon">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0z" />
                    <circle cx="12" cy="10" r="3" />
                  </svg>
                </span>
                <span>
                  {ADDRESS_LINE_1}
                  <br />
                  {ADDRESS_LINE_2}
                </span>
              </a>
            </li>
          </ul>
        </div>
      </section>
    </main>
  );
}
