
import React, { useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";

import {
  CalendarDays,
  Clock3,
  MapPin,
  Phone,
  UserRound,
  Mail,
  MessageSquare,
  ShieldCheck,
  Stethoscope,
  Users,
  HeartHandshake,
  ArrowRight,
  ChevronRight,
  ClipboardPlus,
} from "lucide-react";

import "./Appointment.css";

const PHONE = "9380443139";
const WHATSAPP = "919380443139";

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: "easeOut" },
  },
};

export default function Appointment() {
  const [formData, setFormData] = useState({
    name: "",
    mobile: "",
    email: "",
    date: "",
    time: "",
    reason: "",
    details: "",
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

    if (
      formData.email &&
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)
    ) {
      setError("Please enter a valid email address.");
      return;
    }

    if (!formData.date) {
      setError("Please select your preferred appointment date.");
      return;
    }

    if (!formData.reason) {
      setError("Please select a reason for consultation.");
      return;
    }

    const message = [
      "Appointment Request",
      "Dr. Nataraj H M",
      "",
      `Name: ${formData.name.trim()}`,
      `Mobile: ${mobile}`,
      `Email: ${formData.email || "Not provided"}`,
      `Preferred Date: ${formData.date}`,
      `Preferred Time: ${formData.time || "Flexible"}`,
      `Reason: ${formData.reason}`,
      `Additional Details: ${formData.details || "Not provided"}`,
      "",
      "Please contact me regarding appointment availability.",
    ].join("\n");

    const whatsappUrl =
      `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(message)}`;

    window.open(
      whatsappUrl,
      "_blank",
      "noopener,noreferrer"
    );
  };

  const today = new Date().toLocaleDateString("en-CA");

  return (
    <main className="appointment-page">

      {/* HERO SECTION */}

      <section className="ap-hero">

        <div className="ap-hero-copy">

          <div className="ap-breadcrumb">
            <Link to="/">Home</Link>
            <ChevronRight size={14} />
            <span>Appointment</span>
          </div>

          <span className="ap-eyebrow">
            <CalendarDays size={16} />
            APPOINTMENT
          </span>

          <h1>
            Book an <span>Appointment</span>
          </h1>

          <div className="ap-title-line" />

          <p>
            Consult with Dr. Nataraj H M for expert
            orthopaedic and sports medicine care.
          </p>

        </div>

        <div className="ap-hero-image">
          <img
            src="/images/app/app.png"
            alt="Orthopaedic doctor preparing a consultation"
          />
        </div>

      </section>

      {/* MAIN CONTENT */}

      <section className="ap-main ap-container">

        {/* LEFT INFORMATION */}

        <motion.aside
          className="ap-sidebar"
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
        >

          {/* WHY BOOK */}

          <div className="ap-side-card">

            <div className="ap-side-heading">
              <h2>Why Book With Us?</h2>
              <span />
            </div>

            <div className="ap-benefit-list">

              <div className="ap-benefit">
                <span><Stethoscope size={23} /></span>
                <div>
                  <h3>Expert Consultation</h3>
                  <p>Personalised treatment for your condition</p>
                </div>
              </div>

              <div className="ap-benefit">
                <span><CalendarDays size={23} /></span>
                <div>
                  <h3>Convenient Scheduling</h3>
                  <p>Book at your preferred date and time</p>
                </div>
              </div>

              <div className="ap-benefit">
                <span><Users size={23} /></span>
                <div>
                  <h3>Supportive Care Team</h3>
                  <p>Guidance from consultation to recovery</p>
                </div>
              </div>

              <div className="ap-benefit">
                <span><ShieldCheck size={23} /></span>
                <div>
                  <h3>Patient Centric Approach</h3>
                  <p>Trusted and ethical patient care</p>
                </div>
              </div>

            </div>

          </div>

          {/* CONSULTATION DETAILS */}

          <div className="ap-side-card ap-consultation-card">

            <div className="ap-side-heading">
              <h2>Consultation Details</h2>
              <span />
            </div>

            <div className="ap-detail-list">

              <div className="ap-detail">
                <span><CalendarDays size={21} /></span>
                <div>
                  <strong>Consultation Days</strong>
                  <p>Monday to Saturday</p>
                </div>
              </div>

              <div className="ap-detail">
                <span><Clock3 size={21} /></span>
                <div>
                  <strong>Timing</strong>
                  <p>3:00 PM to 8:00 PM</p>
                </div>
              </div>

              <div className="ap-detail">
                <span><MapPin size={21} /></span>
                <div>
                  <strong>Clinic</strong>
                  <p>5 Sports Health, Bengaluru, Karnataka</p>
                </div>
              </div>

              <a
                href={`tel:${PHONE}`}
                className="ap-detail ap-phone-detail"
              >
                <span><Phone size={21} /></span>
                <div>
                  <strong>Phone</strong>
                  <p>{PHONE}</p>
                </div>
              </a>

            </div>

          </div>

        </motion.aside>

        {/* APPOINTMENT FORM */}

        <motion.section
          className="ap-form-panel"
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
        >

          <div className="ap-form-heading">
            <h2>
              Appointment <span>Request</span>
            </h2>

            <p>
              Fill in your details below to request an
              appointment with Dr. Nataraj H M.
            </p>
          </div>

          <form className="ap-form" onSubmit={handleSubmit}>

            <div className="ap-form-grid">

              {/* NAME */}

              <label className="ap-input">
                <UserRound size={20} />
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

              {/* MOBILE */}

              <label className="ap-input">
                <Phone size={20} />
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

              {/* EMAIL */}

              <label className="ap-input">
                <Mail size={20} />
                <input
                  type="email"
                  name="email"
                  placeholder="Email Address"
                  value={formData.email}
                  onChange={handleChange}
                  autoComplete="email"
                />
              </label>

              {/* DATE */}

              <label className="ap-input">
                <CalendarDays size={20} />
                <input
                  type="date"
                  name="date"
                  aria-label="Preferred appointment date"
                  value={formData.date}
                  onChange={handleChange}
                  min={today}
                  required
                />
              </label>

              {/* TIME */}

              <label className="ap-input">
                <Clock3 size={20} />
                <select
                  name="time"
                  value={formData.time}
                  onChange={handleChange}
                >
                  <option value="">Preferred Time</option>
                  <option value="3:00 PM to 4:00 PM">
                    3:00 PM to 4:00 PM
                  </option>
                  <option value="4:00 PM to 5:00 PM">
                    4:00 PM to 5:00 PM
                  </option>
                  <option value="5:00 PM to 6:00 PM">
                    5:00 PM to 6:00 PM
                  </option>
                  <option value="6:00 PM to 7:00 PM">
                    6:00 PM to 7:00 PM
                  </option>
                  <option value="7:00 PM to 8:00 PM">
                    7:00 PM to 8:00 PM
                  </option>
                  <option value="Flexible">
                    Flexible
                  </option>
                </select>
              </label>

              {/* REASON */}

              <label className="ap-input">
                <ClipboardPlus size={20} />
                <select
                  name="reason"
                  value={formData.reason}
                  onChange={handleChange}
                  required
                >
                  <option value="">Reason for Consultation *</option>
                  <option value="Knee Pain">Knee Pain</option>
                  <option value="Shoulder Pain">Shoulder Pain</option>
                  <option value="Sports Injury">Sports Injury</option>
                  <option value="Fracture">Fracture</option>
                  <option value="Joint Pain">Joint Pain</option>
                  <option value="Second Opinion">Second Opinion</option>
                  <option value="Other Orthopaedic Concern">
                    Other Orthopaedic Concern
                  </option>
                </select>
              </label>

            </div>

            {/* ADDITIONAL DETAILS */}

            <label className="ap-textarea">
              <MessageSquare size={20} />

              <textarea
                name="details"
                rows={4}
                placeholder="Additional Details (Symptoms, Injury, Previous Treatment, etc.)"
                value={formData.details}
                onChange={handleChange}
              />
            </label>

            {error && (
              <p className="ap-error" role="alert">
                {error}
              </p>
            )}

            {/* SUBMIT */}

            <button type="submit" className="ap-submit">
              <CalendarDays size={20} />
              Request Appointment
              <ArrowRight size={20} />
            </button>

            <div className="ap-security">
              <ShieldCheck size={20} />
              <p>
                Your information will be shared through
                WhatsApp when you submit your request.
              </p>
            </div>

          </form>

        </motion.section>

      </section>

      {/* HOW IT WORKS */}

      <section className="ap-how ap-container">

        <div className="ap-how-title">
          <h2>How It Works?</h2>
          <span />
        </div>

        <div className="ap-step">
          <span className="ap-step-number">1</span>
          <div>
            <h3>Fill the Form</h3>
            <p>Share your details and concern</p>
          </div>
        </div>

        <ArrowRight className="ap-step-arrow" size={25} />

        <div className="ap-step">
          <span className="ap-step-number">2</span>
          <div>
            <h3>We Will Contact You</h3>
            <p>Our team will confirm availability</p>
          </div>
        </div>

        <ArrowRight className="ap-step-arrow" size={25} />

        <div className="ap-step">
          <span className="ap-step-number">3</span>
          <div>
            <h3>Visit the Clinic</h3>
            <p>Consult with Dr. Nataraj H M</p>
          </div>
        </div>

      </section>

    </main>
  );
}
