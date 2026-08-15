import Icon from "../Icon.jsx";
import { services, designProcess } from "../../data/services.js";
import "./Services.css";

export default function Services() {
  return (
    <>
      <section id="services" className="section services">
        <div className="services__intro">
          <div className="services__intro-icon" aria-hidden="true">
            <Icon name="gear" size={40} strokeWidth={1.3} />
          </div>
          <h2 className="section-heading">Mold Design Services</h2>
          <p className="section-subtext" style={{ margin: "0 auto" }}>
            Complete design support from concept to manufacturing.
          </p>
        </div>

        <div className="services__grid">
          {services.map((service) => (
            <article key={service.title} className="service-card">
              <div className="service-card__icon">
                <Icon name={service.icon} size={22} />
              </div>
              <h3 className="service-card__title">{service.title}</h3>
              <p>{service.description}</p>
            </article>
          ))}
        </div>
      </section>

      <section id="process" className="section process section--tight">
        <h2 className="section-heading process__heading">Design Process</h2>
        <ol className="process__list">
          {designProcess.map((step) => (
            <li key={step.number} className="process__step">
              <span className="process__number">{step.number}</span>
              <h3 className="process__title">{step.title}</h3>
              <p>{step.description}</p>
            </li>
          ))}
        </ol>
      </section>
    </>
  );
}
