import { useState } from "react";
import "./HeroSection.css";

export default function HeroSection() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <section className="hero">
      {/* Background video */}
      {/* <h1>Hero</h1> */}
      <video autoPlay muted loop playsInline className="hero-video">
        <source src="/logo.mp4" type="video/mp4" />
      </video>
    </section>
  );
}
