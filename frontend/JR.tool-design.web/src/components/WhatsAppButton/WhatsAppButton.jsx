import Icon from "../Icon.jsx";
import { contactInfo } from "../../data/services.js";
import "./WhatsAppButton.css";

export default function WhatsAppButton() {
  const digitsOnly = contactInfo.phone.replace(/\D/g, "");
  const href = `https://wa.me/91${digitsOnly}?text=${encodeURIComponent(
    "Hi, I'd like to share a mold design project.",
  )}`;

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="whatsapp-btn"
      aria-label="Chat on WhatsApp"
    >
      <Icon name="whatsapp" size={26} />
    </a>
  );
}
