
import { motion } from "framer-motion";
import {
  CalendarDays,
  ArrowRight,
  Phone,
  Activity
} from "lucide-react";

import doctorImage from "../../assets/home/doctor-suit.png";
import "./AppointmentCTA.css";

export default function AppointmentCTA() {
  return (
    <section className="appointment-cta-section" id="appointment">

      <div className="appointment-cta-container">

        {/* LEFT CONTENT */}

        <motion.div
          className="appointment-cta-content"
          initial={{ opacity: 0, x: -40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >

          <div className="appointment-cta-label">
            <span className="appointment-label-icon">
              <CalendarDays size={23} />
            </span>

            <span>BOOK A CONSULTATION</span>
          </div>

          <h2>
            <span className="appointment-heading-main">
              Schedule Your
            </span>

            <span className="appointment-heading-main">
              Appointment with
            </span>

            <span className="appointment-heading-name">
              Dr. Nataraj
            </span>
          </h2>

          <div className="appointment-heading-line" />

          <p className="appointment-cta-description">
            Get expert evaluation, a clear diagnosis and a
            personalised treatment plan for your knee,
            shoulder or sports injury concerns.
          </p>

          <div className="appointment-cta-actions">

            <a
              href="/contact"
              className="appointment-book-button"
            >
              <CalendarDays size={24} />

              <span>Book an Appointment</span>

              <span className="appointment-button-arrow">
                <ArrowRight size={23} />
              </span>
            </a>

            <a
              href="/contact"
              className="appointment-contact-link"
            >
              <span className="appointment-phone-icon">
                <Phone size={25} />
              </span>

              <span className="appointment-contact-text">
                <small>For Appointments</small>
                <strong>Contact the Clinic</strong>
              </span>
            </a>

          </div>

        </motion.div>

        {/* RIGHT DOCTOR VISUAL */}

        <motion.div
          className="appointment-cta-visual"
          initial={{ opacity: 0, x: 40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >

          {/* BACKGROUND IMAGE */}

          <div className="appointment-doctor-background">

            <div className="appointment-medical-decoration">
              <Activity size={100} strokeWidth={0.8} />
            </div>

            <div className="appointment-medical-cross">
              +
            </div>

          </div>

          {/* GREEN CURVE */}

          <div className="appointment-green-curve" />

          {/* DOCTOR IMAGE */}

          <img
            src={doctorImage}
            alt="Dr. Nataraj"
            className="appointment-doctor-image"
            loading="lazy"
          />

        </motion.div>

      </div>
    </section>
  );
}
