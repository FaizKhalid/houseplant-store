import React from "react";
import { Link } from "react-router-dom";

export default function Landing() {
  return (
    <section className="landing">
      <div className="hero">
        <h1>GreenHouse</h1>
        <p>
          Your online houseplant shop — fresh, healthy, and easy to care for.
        </p>
        <Link to="/products" className="cta">
          Get Started
        </Link>
      </div>
    </section>
  );
}
