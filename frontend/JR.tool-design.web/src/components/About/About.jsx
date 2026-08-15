import Icon from "../Icon.jsx";
import { aboutHighlights, engineer } from "../../data/services.js";
import aboutCardImage from "../../assets/AboutRightSideCard_img.png";
import "./About.css";

export default function About() {
  return (
    <section id="about" className="section about">
      <div className="about__copy">
        <h2 className="section-heading">About ALPHA</h2>
        <p className="about__lead">
          ALPHA ToolTech Engineering provides freelance mold design support for
          plastic injection tooling and related engineering requirements.
        </p>

        <ul className="about__highlights">
          {aboutHighlights.map((item) => (
            <li key={item}>
              <Icon name="check" size={18} />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </div>

      <div className="engineer-card">
        <img
          src={aboutCardImage}
          alt="Engineer profile"
          className="engineer-card__image"
        />
        <p className="engineer-card__name">{engineer.name}</p>
        <p className="engineer-card__title">{engineer.title}</p>
        <p className="engineer-card__skills">{engineer.skills}</p>
      </div>
    </section>
  );
}
