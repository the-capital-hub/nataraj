
import { Link } from "react-router-dom";

import {
  MapPin,
  Phone,
  Clock3,
  ArrowUpRight,
  ChevronRight
} from "lucide-react";

import {
  FaWhatsapp,
  FaYoutube,
  FaInstagram,
  FaLinkedinIn
} from "react-icons/fa6";

import logo from "../../assets/logo.png";

import "./Footer.css";

const quickLinks = [
  { label: "Home", path: "/" },
  { label: "About Doctor", path: "/about" },
  { label: "Procedures", path: "/procedures" },
  { label: "Sports Injuries", path: "/sports-injuries" },
  { label: "Patient Resources", path: "/patient-resources" },
  { label: "Photo Gallery", path: "/gallery" },
  { label: "Video Gallery", path: "/videos" },
  { label: "FAQs", path: "/faqs" },
  { label: "Contact Us", path: "/contact" }
];

const treatmentLinks = [
  { label: "Knee and Lower Limb", path: "/treatments/knee" },
  { label: "Shoulder and Upper Limb", path: "/treatments/shoulder" },
  { label: "Sports Injury Treatment", path: "/sports-injuries" },
  { label: "Trauma and Fractures", path: "/trauma-fractures" },
  { label: "Joint Preservation", path: "/joint-preservation" },
  { label: "Knee Replacement", path: "/procedures" },
  { label: "Shoulder Replacement", path: "/procedures" },
  { label: "Arthroscopy", path: "/procedures" }
];

const socialLinks = [
  {
    name: "WhatsApp",
    icon: <FaWhatsapp />,
    url: "",
    className: "footer-whatsapp"
  },
  {
    name: "YouTube",
    icon: <FaYoutube />,
    url: "",
    className: "footer-youtube"
  },
  {
    name: "Instagram",
    icon: <FaInstagram />,
    url: "",
    className: "footer-instagram"
  },
  {
    name: "LinkedIn",
    icon: <FaLinkedinIn />,
    url: "",
    className: "footer-linkedin"
  }
];

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="site-footer">

      {/* Decorative Background */}

      <div className="footer-decoration footer-decoration-one" />
      <div className="footer-decoration footer-decoration-two" />

      <div className="footer-container">

        {/* Main Footer */}

        <div className="footer-main">

          {/* Brand Column */}

          <div className="footer-brand-column">

            <Link to="/" className="footer-logo">
              <img
                src={logo}
                alt="Dr. Nataraj H.M"
              />
            </Link>

            <p className="footer-description">
              Providing specialised orthopaedic care for
              knee and shoulder conditions, sports injuries,
              fractures and joint related problems.

              Our focus is on personalised treatment,
              better mobility and improved quality of life.
            </p>

            <div className="footer-socials">

              {socialLinks.map((social) => (
                <a
                  key={social.name}
                  href={social.url || undefined}
                  target={social.url ? "_blank" : undefined}
                  rel={social.url ? "noopener noreferrer" : undefined}
                  aria-label={social.name}
                  className={`footer-social-link ${social.className}`}
                  onClick={(event) => {
                    if (!social.url) event.preventDefault();
                  }}
                >
                  {social.icon}
                </a>
              ))}

            </div>

          </div>

          {/* Quick Links */}

          <div className="footer-column">

            <h3 className="footer-heading">
              Quick Links
            </h3>

            <span className="footer-heading-line" />

            <ul className="footer-link-list">

              {quickLinks.map((item) => (
                <li key={item.label}>
                  <Link to={item.path}>
                    <ChevronRight size={15} />
                    <span>{item.label}</span>
                  </Link>
                </li>
              ))}

            </ul>

          </div>

          {/* Treatments */}

          <div className="footer-column">

            <h3 className="footer-heading">
              Our Treatments
            </h3>

            <span className="footer-heading-line" />

            <ul className="footer-link-list">

              {treatmentLinks.map((item) => (
                <li key={item.label}>
                  <Link to={item.path}>
                    <ChevronRight size={15} />
                    <span>{item.label}</span>
                  </Link>
                </li>
              ))}

            </ul>

          </div>

          {/* Contact Information */}

          <div className="footer-column footer-contact-column">

            <h3 className="footer-heading">
              Get In Touch
            </h3>

            <span className="footer-heading-line" />

            <div className="footer-contact-list">

              <div className="footer-contact-item">

                <span className="footer-contact-icon">
                  <MapPin size={19} />
                </span>

                <div>
                  <h4>Clinic Address</h4>
                  <p>
                    5 Sports Health, Site No. 40 and 41,
                    1st Floor, MPS Building, Ambedkar Nagar,
                    Mullur, Sarjapur Road, Carmelram,
                    Bengaluru, Karnataka 560035.
                  </p>
                </div>

              </div>

              <a
                href="tel:9380443139"
                className="footer-contact-item"
              >

                <span className="footer-contact-icon">
                  <Phone size={18} />
                </span>

                <div>
                  <h4>Call Us</h4>
                  <p>+91 9380443139</p>
                </div>

              </a>

              <div className="footer-contact-item">

                <span className="footer-contact-icon">
                  <Clock3 size={19} />
                </span>

                <div>
                  <h4>Consultation Hours</h4>
                  <p>
                    Monday to Saturday
                    <br />
                    3:00 PM to 8:00 PM
                  </p>
                </div>

              </div>

            </div>

            <Link
              to="/contact"
              className="footer-contact-button"
            >
              Book an Appointment
              <ArrowUpRight size={17} />
            </Link>

          </div>

        </div>

        {/* Footer Bottom */}

        <div className="footer-bottom">

          <p className="footer-copyright">
            © {currentYear} Dr. Nataraj H.M.
            All Rights Reserved.
          </p>

          <div className="footer-legal-links">

            <Link to="/privacy-policy">
              Privacy Policy
            </Link>

            <span />

            <Link to="/terms">
              Terms and Conditions
            </Link>

            <span />

            <Link to="/disclaimer">
              Medical Disclaimer
            </Link>

          </div>

          <a href="#top" className="footer-back-top">
            Back to Top
            <ArrowUpRight size={16} />
          </a>

        </div>

      </div>

    </footer>
  );
};

export default Footer;
