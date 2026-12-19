"use client";

import Image from "next/image";
import { useState } from "react";
import { Arrow, Logo } from "./icons";

const email = "sauravrana025@gmail.com";
const whatsapp = "919870252469";

export default function Contact() {
  const [message, setMessage] = useState("");

  async function copyAddress() {
    try {
      await navigator.clipboard.writeText(email);
      setMessage("Email copied");
    } catch {
      setMessage("Select the email address to copy it");
    }
  }

  return (
    <footer id="contact">
      <Image src="/midnight.png" alt="" fill sizes="100vw" className="night" />
      <div className="wrap contact-content">
        <h2>Let’s talk<span className="period">.</span></h2>
        <div className="email-row">
          <a href={`mailto:${email}`}>{email} <Arrow direction="out" /></a>
          <button onClick={copyAddress} className="circle-button" aria-label="Copy email address" title="Copy email address">
            <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true">
              <rect x="9" y="9" width="12" height="12" rx="2.5" />
              <path d="M6 15H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v1" />
            </svg>
          </button>
        </div>
        <a className="whatsapp-button" href={`https://wa.me/${whatsapp}?text=Hi%20Saurav%2C%20I%20found%20your%20portfolio.`}
          target="_blank" rel="noreferrer" aria-label="Chat with Saurav on WhatsApp at +91 98702 52469">
          <svg viewBox="0 0 24 24" width="21" height="21" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M20.5 11.5a8.5 8.5 0 0 1-12.6 7.4L3 20.5l1.6-4.6A8.5 8.5 0 1 1 20.5 11.5Z" />
            <path d="M8.7 8.3c.2-.5.5-.6.8-.6h.4c.2 0 .4.1.5.4l.7 1.6c.1.3.1.5-.1.7l-.5.6c-.2.2-.2.4-.1.6.4.7.9 1.2 1.5 1.6.4.3.8.4 1 .4.2 0 .4-.2.6-.4l.6-.7c.2-.2.4-.2.7-.1l1.6.8c.3.1.4.3.4.5 0 .4-.2 1-.6 1.3-.4.4-1 .6-1.5.5-1-.1-2.3-.8-3.5-2-1.3-1.2-2-2.4-2.2-3.4-.2-.9 0-1.6.2-1.8Z" />
          </svg>
          <span>Chat on WhatsApp</span>
          <span className="whatsapp-number">+91 98702 52469</span>
        </a>
        <span role="status">{message}</span>
      </div>
      <div className="footer-end wrap">
        <Logo />
        <span>Saurav Singh Rana</span>
        <a href="#top">Back to top <Arrow direction="up" /></a>
      </div>
    </footer>
  );
}
