
import { useState, useEffect } from "react";
import { NavLink, Link } from "react-router-dom";
import {
  MapPin,
  Clock3,
  Phone,
  ChevronDown,
  Menu,
  X,
  CalendarDays,
  ArrowUpRight
} from "lucide-react";

import {
  FaWhatsapp,
  FaYoutube,
  FaInstagram,
  FaLinkedinIn
} from "react-icons/fa6";

import { AnimatePresence, motion } from "framer-motion";

import logo from "../../assets/logo.png";

import "./Navbar.css";


const treatmentLinks = [
  {
    label: "All Treatments",
    path: "/services",
  },
  {
    label: "Knee Replacement Surgery",
    path: "/services/knee-replacement",
  },
  {
    label: "Shoulder Replacement Surgery",
    path: "/services/shoulder-replacement",
  },
  {
    label: "Knee Arthroscopy",
    path: "/services/knee-arthroscopy",
  },
  {
    label: "Shoulder Arthroscopy",
    path: "/services/shoulder-arthroscopy",
  },
  {
    label: "Sports Injury Treatment",
    path: "/services/sports-injury-treatment",
  },
  {
    label: "Fracture Management",
    path: "/services/fracture-management",
  },
  {
    label: "Ligament Reconstruction",
    path: "/services/ligament-reconstruction",
  },
  {
    label: "Joint Preservation",
    path: "/services/joint-preservation",
  },
];


const resourceLinks = [
  { label: "Patient Resources", path: "/patient-resources" },
  { label: "Blogs and Articles", path: "/blogs" },
  { label: "Frequently Asked Questions", path: "/faqs" },
  { label: "Photo Gallery", path: "/gallery" },
  { label: "Video Gallery", path: "/videos" }
];

const Navbar = () => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState(null);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);
    };

    window.addEventListener("scroll", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";

    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  const closeMenu = () => {
    setMobileOpen(false);
    setActiveDropdown(null);
  };

  const toggleDropdown = (name) => {
    setActiveDropdown((prev) =>
      prev === name ? null : name
    );
  };

  const renderDropdown = (items) => (
    <motion.div
      className="nav-dropdown"
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 12 }}
      transition={{ duration: 0.25 }}
    >
      {items.map((item) => (
        <NavLink
          key={item.path}
          to={item.path}
          className="dropdown-link"
          onClick={closeMenu}
        >
          <span>{item.label}</span>
          <ArrowUpRight size={16} />
        </NavLink>
      ))}
    </motion.div>
  );

  return (
    <header
      className={`site-header ${scrolled ? "is-scrolled" : ""}`}
    >
      {/* Top Information Bar */}

      <div className="topbar">
        <div className="navbar-container topbar-inner">

          <div className="topbar-left">
            <div className="topbar-item">
              <MapPin size={17} />
              <span>Bengaluru, Karnataka</span>
            </div>

            <span className="topbar-divider" />

            <div className="topbar-item">
              <Clock3 size={17} />
              <span>Monday to Saturday, 3 PM to 8 PM</span>
            </div>
          </div>

          <div className="topbar-right">
            <a
              href="tel:9380443139"
              className="topbar-item"
            >
              <Phone size={17} />
              <span>+91 9380443139</span>
            </a>
          </div>

<div className="topbar-socials">

  <a
    href="#"
    aria-label="WhatsApp"
    className="social-link whatsapp"
  >
    <FaWhatsapp />
  </a>

  <a
    href="#"
    aria-label="YouTube"
    className="social-link youtube"
  >
    <FaYoutube />
  </a>

  <a
    href="#"
    aria-label="Instagram"
    className="social-link instagram"
  >
    <FaInstagram />
  </a>

  <a
    href="#"
    aria-label="LinkedIn"
    className="social-link linkedin"
  >
    <FaLinkedinIn />
  </a>

</div>


        </div>
      </div>

      {/* Main Navigation */}

      <div className="main-navbar">
        <div className="navbar-container navbar-inner">

          {/* Logo */}

          <Link
            to="/"
            className="navbar-logo"
            onClick={closeMenu}
          >
            <img
              src={logo}
              alt="Dr. Nataraj H.M"
            />
          </Link>

          {/* Desktop Navigation */}

          <nav className="desktop-navigation">

            <NavLink
              to="/"
              end
              className={({ isActive }) =>
                `nav-link ${isActive ? "active" : ""}`
              }
            >
              Home
            </NavLink>

            <NavLink
              to="/about"
              className={({ isActive }) =>
                `nav-link ${isActive ? "active" : ""}`
              }
            >
              About
            </NavLink>

            {/* Treatments Dropdown */}

            <div
              className="nav-dropdown-wrapper"
              onMouseEnter={() => setActiveDropdown("treatments")}
              onMouseLeave={() => setActiveDropdown(null)}
            >
              <button
                className={`nav-link dropdown-trigger ${
                  activeDropdown === "treatments" ? "active" : ""
                }`}
                onClick={() => toggleDropdown("treatments")}
                aria-expanded={activeDropdown === "treatments"}
              >
                Treatments
                <ChevronDown size={17} />
              </button>

              <AnimatePresence>
                {activeDropdown === "treatments" &&
                  renderDropdown(treatmentLinks)}
              </AnimatePresence>
            </div>

            <NavLink
              to="/procedures"
              className={({ isActive }) =>
                `nav-link ${isActive ? "active" : ""}`
              }
            >
              Procedures
            </NavLink>

            {/* Resources Dropdown */}

            <div
              className="nav-dropdown-wrapper"
              onMouseEnter={() => setActiveDropdown("resources")}
              onMouseLeave={() => setActiveDropdown(null)}
            >
              <button
                className={`nav-link dropdown-trigger ${
                  activeDropdown === "resources" ? "active" : ""
                }`}
                onClick={() => toggleDropdown("resources")}
                aria-expanded={activeDropdown === "resources"}
              >
                Resources
                <ChevronDown size={17} />
              </button>

              <AnimatePresence>
                {activeDropdown === "resources" &&
                  renderDropdown(resourceLinks)}
              </AnimatePresence>
            </div>

            <NavLink
              to="/contact"
              className={({ isActive }) =>
                `nav-link ${isActive ? "active" : ""}`
              }
            >
              Contact
            </NavLink>

          </nav>

          {/* Appointment Button */}

          <Link
            to="/appointment"
            className="appointment-button"
          >
            <CalendarDays size={18} />
            <span>Book Appointment</span>
          </Link>

          {/* Mobile Menu Button */}

          <button
            className="mobile-menu-button"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X size={25} /> : <Menu size={25} />}
          </button>

        </div>
      </div>

      {/* Mobile Navigation */}

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            className="mobile-navigation"
            initial={{ opacity: 0, y: -15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.3 }}
          >

            <NavLink to="/" end onClick={closeMenu}>
              Home
            </NavLink>

            <NavLink to="/about" onClick={closeMenu}>
              About
            </NavLink>

            <div className="mobile-dropdown">

              <button
                onClick={() => toggleDropdown("treatments")}
                aria-expanded={activeDropdown === "treatments"}
              >
                Treatments
                <ChevronDown size={18} />
              </button>

              <AnimatePresence>
                {activeDropdown === "treatments" && (
                  <motion.div
                    className="mobile-submenu"
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                  >
                    {treatmentLinks.map((item) => (
                      <NavLink
                        key={item.path}
                        to={item.path}
                        onClick={closeMenu}
                      >
                        {item.label}
                      </NavLink>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>

            </div>

            <NavLink to="/procedures" onClick={closeMenu}>
              Procedures
            </NavLink>

            <div className="mobile-dropdown">

              <button
                onClick={() => toggleDropdown("resources")}
                aria-expanded={activeDropdown === "resources"}
              >
                Resources
                <ChevronDown size={18} />
              </button>

              <AnimatePresence>
                {activeDropdown === "resources" && (
                  <motion.div
                    className="mobile-submenu"
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                  >
                    {resourceLinks.map((item) => (
                      <NavLink
                        key={item.path}
                        to={item.path}
                        onClick={closeMenu}
                      >
                        {item.label}
                      </NavLink>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>

            </div>

            <NavLink to="/contact" onClick={closeMenu}>
              Contact
            </NavLink>

            <Link
              to="/contact"
              className="mobile-appointment-button"
              onClick={closeMenu}
            >
              <CalendarDays size={18} />
              Book Appointment
            </Link>

          </motion.div>
        )}
      </AnimatePresence>

    </header>
  );
};

export default Navbar;
