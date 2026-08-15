import Icon from "../Icon.jsx";
import { contactInfo } from "../../data/services.js";
import "./Contact.css";

export default function Contact() {
  const mailtoHref = `mailto:${contactInfo.email}?subject=${encodeURIComponent(
    "Mold Design Project Details",
  )}`;

  return (
    <section id="contact" className="section contact">
      <h2 className="section-heading contact__heading">
        Let's Build Your Mold Design
      </h2>
      <p className="section-subtext contact__subtext">
        Share your 3D part, 2D drawing or tooling requirement.
      </p>

      <div className="contact__details">
        <a href={`tel:${contactInfo.phone}`} className="contact__row">
          <Icon name="phone" size={18} />
          <span>{contactInfo.phoneDisplay}</span>
        </a>
        <a href={`mailto:${contactInfo.email}`} className="contact__row">
          <Icon name="mail" size={18} />
          <span>{contactInfo.email}</span>
        </a>
        <p className="contact__row contact__row--static">
          <Icon name="pin" size={18} />
          <span>{contactInfo.location}</span>
        </p>
      </div>

      <a href={mailtoHref} className="btn btn-primary">
        Email Project Details
      </a>
    </section>
  );
}
