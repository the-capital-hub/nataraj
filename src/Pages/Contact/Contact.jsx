
import React, { useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";

import {
  Phone,
  MapPin,
  CalendarDays,
  Clock3,
  Navigation,
  UserRound,
  MessageSquare,
  Send,
  ShieldCheck,
  Stethoscope,
  Users,
  ChevronRight,
  ArrowRight,
} from "lucide-react";

import "./Contact.css";

const PHONE = "9380443139";
const WHATSAPP = "919380443139";

const ADDRESS =
  "5 Sports Health, Site No. 40 & 41, 1st Floor, MPS Building, Ambedkar Nagar, Mullur, Sarjapur Road, Carmelram, Bengaluru, Karnataka 560035, India";

const MAP_URL =
  "https://www.google.com/maps/search/?api=1&query=" +
  encodeURIComponent(ADDRESS);

const MAP_EMBED =
  "https://maps.google.com/maps?q=" +
  encodeURIComponent(ADDRESS) +
  "&z=14&output=embed";

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: "easeOut" },
  },
};

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    mobile: "",
    date: "",
    message: "",
  });

  const [error, setError] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));

    setError("");
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const mobile = formData.mobile.replace(/\D/g, "");

    if (!formData.name.trim()) {
      setError("Please enter your full name.");
      return;
    }

    if (!/^[0-9]{10}$/.test(mobile)) {
      setError("Please enter a valid 10 digit mobile number.");
      return;
    }

    if (!formData.message.trim()) {
      setError("Please enter your message or concern.");
      return;
    }

    const whatsappMessage = [
      "Appointment Request for Dr. Nataraj H M",
      "",
      `Name: ${formData.name.trim()}`,
      `Mobile: ${mobile}`,
      `Preferred Date: ${formData.date || "Not specified"}`,
      `Message: ${formData.message.trim()}`,
    ].join("\n");

    const url =
      `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(whatsappMessage)}`;

    window.open(url, "_blank", "noopener,noreferrer");
  };

  return (
    <main className="contact-page">

      {/* HERO */}

      <section className="ct-hero">

        <div className="ct-hero-copy">

          <div className="ct-breadcrumb">
            <Link to="/">Home</Link>
            <ChevronRight size={14} />
            <span>Contact Us</span>
          </div>

          <span className="ct-eyebrow">
            <CalendarDays size={15} />
            GET IN TOUCH
          </span>

          <h1>
            Get in Touch With
            <span>Dr. Nataraj H M</span>
          </h1>

          <div className="ct-title-line" />

          <h2>
            Your journey towards better joint health
            begins with the right consultation.
          </h2>

          <p>
            Whether you are experiencing knee pain,
            shoulder stiffness, a sports injury or a
            fracture, our team can help you arrange
            an appointment.
          </p>

        </div>

        <div className="ct-hero-image">
          <img
            src="/images/contact/contact-hero.png"
            alt="Orthopaedic doctor explaining a knee joint model"
          />
        </div>

      </section>

      {/* CONTACT DETAILS AND FORM */}

      <section className="ct-main ct-container">

        {/* LEFT COLUMN */}

        <motion.div
          className="ct-details"
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
        >

          <div className="ct-section-heading">
            <h2>Clinic & Contact Details</h2>
            <span />
          </div>

          <div className="ct-info-list">

            {/* ADDRESS */}

            <a
              href={MAP_URL}
              target="_blank"
              rel="noreferrer"
              className="ct-info-card ct-address-card"
            >

              <div className="ct-info-icon">
                <MapPin size={25} />
              </div>

              <div className="ct-info-content">
                <span>Clinic Address</span>
                <h3>5 Sports Health</h3>
                <p>
                  Site No. 40 & 41, 1st Floor,
                  MPS Building, Ambedkar Nagar,
                  Mullur, Sarjapur Road, Carmelram,
                  Bengaluru, Karnataka 560035, India.
                </p>
              </div>

              <ChevronRight className="ct-card-arrow" size={19} />

            </a>

            {/* PHONE */}

            <a
              href={`tel:${PHONE}`}
              className="ct-info-card"
            >

              <div className="ct-info-icon">
                <Phone size={24} />
              </div>

              <div className="ct-info-content">
                <span>Phone</span>
                <h3>{PHONE}</h3>
              </div>

              <ChevronRight className="ct-card-arrow" size={19} />

            </a>

            {/* DAYS */}

            <div className="ct-info-card">

              <div className="ct-info-icon">
                <CalendarDays size={24} />
              </div>

              <div className="ct-info-content">
                <span>Consultation Hours</span>
                <h3>Monday to Saturday</h3>
              </div>

            </div>

            {/* TIMING */}

            <div className="ct-info-card">

              <div className="ct-info-icon">
                <Clock3 size={24} />
              </div>

              <div className="ct-info-content">
                <span>Timing</span>
                <h3>3:00 PM to 8:00 PM</h3>
              </div>

            </div>

            {/* LOCATION */}

            <div className="ct-info-card">

              <div className="ct-info-icon">
                <MapPin size={24} />
              </div>

              <div className="ct-info-content">
                <span>Location</span>
                <h3>Bengaluru, Karnataka</h3>
              </div>

            </div>

          </div>

        </motion.div>

        {/* RIGHT COLUMN FORM */}

        <motion.div
          className="ct-form-panel"
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
        >

          <div className="ct-form-heading">
            <h2>
              Book a <span>Consultation</span>
            </h2>

            <p>
              Fill in your details and our team will
              get back to you soon.
            </p>
          </div>

          <form
            className="ct-form"
            onSubmit={handleSubmit}
          >

            <div className="ct-form-grid">

              <label className="ct-input">
                <UserRound size={19} />

                <input
                  type="text"
                  name="name"
                  placeholder="Your Full Name *"
                  value={formData.name}
                  onChange={handleChange}
                  autoComplete="name"
                  required
                />
              </label>

              <label className="ct-input">
                <Phone size={19} />

                <input
                  type="tel"
                  name="mobile"
                  placeholder="Mobile Number *"
                  value={formData.mobile}
                  onChange={handleChange}
                  autoComplete="tel"
                  inputMode="numeric"
                  maxLength={10}
                  required
                />
              </label>

              <label className="ct-input">
                <CalendarDays size={19} />

                <input
                  type="date"
                  name="date"
                  aria-label="Preferred appointment date"
                  value={formData.date}
                  onChange={handleChange}
                  min={new Date().toLocaleDateString("en-CA")}
                />
              </label>

            </div>

            <label className="ct-textarea">
              <MessageSquare size={19} />

              <textarea
                name="message"
                placeholder="Your Message / Concern *"
                value={formData.message}
                onChange={handleChange}
                rows={4}
                required
              />
            </label>

            {error && (
              <p className="ct-error" role="alert">
                {error}
              </p>
            )}

            <button
              type="submit"
              className="ct-submit"
            >
              <Send size={19} />
              Send Appointment Request
              <ArrowRight size={17} />
            </button>

            <div className="ct-privacy">
              <ShieldCheck size={20} />
              <p>
                Your information will be shared through
                WhatsApp when you submit your request.
              </p>
            </div>

          </form>

        </motion.div>

      </section>

      {/* MAP AND CLINIC LOCATION */}

      <section className="ct-location ct-container">

        <div className="ct-map">
          <iframe
            title="5 Sports Health clinic location"
            src={MAP_EMBED}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            allowFullScreen
          />
        </div>

        <div className="ct-location-copy">

          <span className="ct-eyebrow">
            <MapPin size={15} />
            FIND OUR CLINIC
          </span>

          <h2>5 Sports Health</h2>

          <div className="ct-location-address">
            <MapPin size={22} />
            <p>
              Site No. 40 & 41, 1st Floor,
              MPS Building, Ambedkar Nagar,
              Mullur, Sarjapur Road, Carmelram,
              Bengaluru, Karnataka 560035, India.
            </p>
          </div>

          <a
            href={MAP_URL}
            target="_blank"
            rel="noreferrer"
            className="ct-directions"
          >
            <Navigation size={18} />
            Get Directions
            <ArrowRight size={16} />
          </a>

        </div>

        <div className="ct-building">
          <img
            src="/images/contact/clinic-building.png"
            alt="Illustrative clinic building"
            loading="lazy"
          />
        </div>

      </section>

      {/* BENEFITS */}

      <section className="ct-benefits ct-container">

        <div className="ct-benefit">
          <span><Stethoscope size={24} /></span>
          <div>
            <h3>Expert Consultation</h3>
            <p>Personalised orthopaedic care</p>
          </div>
        </div>

        <div className="ct-benefit">
          <span><CalendarDays size={24} /></span>
          <div>
            <h3>Convenient Appointments</h3>
            <p>Within consultation hours</p>
          </div>
        </div>

        <div className="ct-benefit">
          <span><ShieldCheck size={24} /></span>
          <div>
            <h3>Patient Centric Approach</h3>
            <p>Care tailored to your condition</p>
          </div>
        </div>

        <div className="ct-benefit">
          <span><Users size={24} /></span>
          <div>
            <h3>Supportive Care Team</h3>
            <p>Here to guide you at every step</p>
          </div>
        </div>

      </section>

    </main>
  );
}
