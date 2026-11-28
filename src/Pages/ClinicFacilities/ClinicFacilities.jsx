
import React from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";

import {
  ArrowRight,
  Building2,
  Stethoscope,
  Users,
  ScanLine,
  HeartHandshake,
  Activity,
  Bone,
  Dumbbell,
  ShieldCheck,
  MessageCircle,
  Accessibility,
  CalendarDays,
  ChevronRight,
} from "lucide-react";

import "./ClinicFacilities.css";

// IMAGE PATH
const image = (name) =>
  `/images/clinic-facilities/${name}`;

// SPECIALISATIONS
const specialisations = [
  {
    title: "Knee and lower limb care",
    icon: Bone,
  },
  {
    title: "Shoulder, elbow and upper limb care",
    icon: Accessibility,
  },
  {
    title: "Arthroscopic procedures",
    icon: ScanLine,
  },
  {
    title: "Joint replacement",
    icon: Activity,
  },
  {
    title: "Sports injury management",
    icon: Dumbbell,
  },
  {
    title: "Trauma and fracture surgeries",
    icon: Stethoscope,
  },
  {
    title: "Joint preservation treatments",
    icon: HeartHandshake,
  },
  {
    title: "Orthopaedic second opinions",
    icon: MessageCircle,
  },
];

// FACILITIES
const facilities = [
  {
    title: "Digital X Ray Room",
    description:
      "Imaging space for orthopaedic assessment.",
    src: image("digital-xray-room.png"),
    alt: "Illustrative digital X ray room",
    icon: ScanLine,
  },
  {
    title: "Procedure Room",
    description:
      "A clinical procedure room setup.",
    src: image("procedure-room.png"),
    alt: "Illustrative orthopaedic procedure room",
    icon: Stethoscope,
  },
  {
    title: "Patient Waiting Area",
    description:
      "A welcoming space for patients and visitors.",
    src: image("patient-waiting-area.png"),
    alt: "Illustrative patient waiting area",
    icon: Users,
  },
];

// ANIMATION
const fadeUp = {
  hidden: {
    opacity: 0,
    y: 22,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.55,
      ease: "easeOut",
    },
  },
};

// PAGE COMPONENT
export default function ClinicFacilities() {
  return (
    <main className="clinic-facilities-page">

      {/* HERO SECTION */}

      <section className="cf-hero">

        <div className="cf-hero-copy">

          <div className="cf-breadcrumb">
            <Link to="/">Home</Link>
            <ChevronRight size={14} />
            <span>About Our Clinic</span>
          </div>

          <span className="cf-eyebrow">
            <Building2 size={15} />
            OUR CLINIC AND FACILITIES
          </span>

          <h1>
            About Our Clinic
            <span>and Facilities</span>
          </h1>

          <p>
            A dedicated centre for comprehensive
            orthopaedic care, focusing on knee,
            shoulder, elbow and sports related
            conditions.
          </p>

          <Link
            to="/contact"
            className="cf-primary-button"
          >
            Book an Appointment
            <ArrowRight size={17} />
          </Link>

        </div>

        <div className="cf-hero-image-wrap">
          <img
            src={image("clinic-reception.png")}
            alt="Illustrative orthopaedic clinic reception"
          />
        </div>

      </section>

      {/* COMPREHENSIVE CARE */}

      <motion.section
        className="cf-care-section cf-container"
        variants={fadeUp}
        initial="hidden"
        whileInView="visible"
        viewport={{
          once: true,
          amount: 0.15,
        }}
      >

        <div className="cf-care-image">
          <img
            src={image("examination-room.png")}
            alt="Illustrative orthopaedic examination room"
          />
        </div>

        <div className="cf-care-copy">

          <span className="cf-eyebrow">
            <Stethoscope size={15} />
            OUR APPROACH
          </span>

          <h2>
            Comprehensive
            <span> Orthopaedic Care</span>
          </h2>

          <p>
            Our centre focuses on the evaluation
            and management of knee, shoulder,
            elbow and sports related orthopaedic
            conditions.
          </p>

          <div className="cf-care-points">

            <div>
              <Users />
              <strong>
                Patient focused
                <br />
                consultation
              </strong>
            </div>

            <div>
              <ScanLine />
              <strong>
                Condition
                <br />
                evaluation
              </strong>
            </div>

            <div>
              <HeartHandshake />
              <strong>
                Clear treatment
                <br />
                guidance
              </strong>
            </div>

            <div>
              <Activity />
              <strong>
                Recovery
                <br />
                guidance
              </strong>
            </div>

          </div>

        </div>

      </motion.section>

      {/* SPECIALISATIONS AND FACILITIES */}

      <section className="cf-details-section cf-container">

        {/* SPECIALISATIONS */}

        <motion.div
          className="cf-speciality-panel"
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{
            once: true,
            amount: 0.15,
          }}
        >

          <span className="cf-eyebrow">
            <Activity size={15} />
            OUR EXPERTISE
          </span>

          <h2>
            Areas of
            <span> Specialisation</span>
          </h2>

          <div className="cf-speciality-grid">

            {specialisations.map(
              ({ title, icon: Icon }) => (
                <div
                  className="cf-speciality-item"
                  key={title}
                >
                  <span className="cf-speciality-icon">
                    <Icon size={21} />
                  </span>

                  <span>{title}</span>
                </div>
              )
            )}

          </div>

        </motion.div>

        {/* CLINIC FACILITIES */}

        <motion.div
          className="cf-facilities-panel"
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{
            once: true,
            amount: 0.15,
          }}
        >

          <span className="cf-eyebrow">
            <Building2 size={15} />
            OUR FACILITIES
          </span>

          <h2>
            Clinic
            <span> Facilities</span>
          </h2>

          <p className="cf-facilities-intro">
            Explore the clinical spaces and
            facilities relevant to orthopaedic care.
          </p>

          <div className="cf-facility-cards">

            {facilities.map(
              ({
                title,
                description,
                src,
                alt,
                icon: Icon,
              }) => (

                <article
                  className="cf-facility-card"
                  key={title}
                >

                  <img
                    src={src}
                    alt={alt}
                  />

                  <div className="cf-facility-card-copy">

                    <Icon size={17} />

                    <div>
                      <h3>{title}</h3>
                      <p>{description}</p>
                    </div>

                  </div>

                </article>

              )
            )}

          </div>

          <p className="cf-image-note">
            Facility photographs are illustrative and
            should be verified against the actual
            clinic setup before publication.
          </p>

        </motion.div>

      </section>

      {/* OUR COMMITMENT */}

      <motion.section
        className="cf-commitment cf-container"
        variants={fadeUp}
        initial="hidden"
        whileInView="visible"
        viewport={{
          once: true,
          amount: 0.2,
        }}
      >

        <div className="cf-commitment-heading">

          <ShieldCheck size={39} />

          <h2>
            Our
            <span> Commitment</span>
          </h2>

        </div>

        <p>
          We aim to provide a patient friendly
          consultation experience, clear communication
          about treatment choices and guidance
          throughout the recovery journey.
        </p>

      </motion.section>

      {/* FINAL CTA */}

      <section className="cf-cta cf-container">

        <div className="cf-cta-art">
          <img
            src={image("knee-joint-illustration.png")}
            alt="Medical illustration of a knee joint"
          />
        </div>

        <div className="cf-cta-copy">

          <span>
            YOUR ORTHOPAEDIC CARE JOURNEY
          </span>

          <h2>
            Consult with Our Team
          </h2>

          <p>
            Get guidance for your orthopaedic concerns.
          </p>

        </div>

        <Link
          to="/contact"
          className="cf-cta-button"
        >
          <CalendarDays size={18} />
          Book Your Appointment
          <ArrowRight size={17} />
        </Link>

      </section>

    </main>
  );
}
