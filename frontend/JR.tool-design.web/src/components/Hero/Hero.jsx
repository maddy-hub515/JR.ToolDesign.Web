import heroImage from "../../assets/Hero_Right_img.jpg";
import "./Hero.css";

export default function Hero() {
  return (
    <section id="top" className="hero section">
      <div className="hero__copy">
        <h1 className="hero__title">
          Design for <span>Manufacturing.</span>
        </h1>
        <p className="hero__subtext">
          Professional injection mold design, plastic part design, 3D mold
          development and manufacturing-ready engineering drawings.
        </p>
        <a href="#contact" className="btn btn-primary">
          Get a Design Quote
        </a>
      </div>

      <div className="hero__visual" aria-hidden="true">
        <img src={heroImage} alt="Mold design preview" className="hero__image" />
      </div>
    </section>
  );
}
