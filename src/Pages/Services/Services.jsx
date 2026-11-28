
import React from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  ArrowRight,
  CalendarDays,
  Phone,
  ShieldCheck,
  CheckCircle2,
  Bone,
  Activity,
  Dumbbell,
  HeartPulse,
  ScanLine,
  ChevronRight,
} from "lucide-react";

import "./Services.css";

// HERO AND SERVICE IMAGES
import heroImage from "../../assets/services/01-hero-consultation.png";
import kneeReplacement from "../../assets/services/02-knee-replacement.png";
import shoulderReplacement from "../../assets/services/03-shoulder-replacement.png";
import kneeArthroscopy from "../../assets/services/04-knee-arthroscopy.png";
import shoulderArthroscopy from "../../assets/services/05-shoulder-arthroscopy.png";
import sportsInjury from "../../assets/services/06-sports-injury-treatment.png";
import fractureManagement from "../../assets/services/07-fracture-management.png";
import ligamentReconstruction from "../../assets/services/08-ligament-reconstruction.png";
import jointPreservation from "../../assets/services/09-joint-preservation-treatments.png";
import kneeCare from "../../assets/services/10-comprehensive-knee-care.png";
import shoulderCare from "../../assets/services/11-advanced-shoulder-care.png";
import jointCare from "../../assets/services/12-joint-preservation-care.png";

// ANIMATION
const reveal = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.65,
      ease: "easeOut",
    },
  },
};

// SERVICES DATA
const services = [
  {
    title: "Knee Replacement Surgery",
    slug: "knee-replacement",
    description:
      "Advanced treatment for severe knee arthritis and joint damage.",
    image: kneeReplacement,
    icon: Bone,
  },
  {
    title: "Shoulder Replacement Surgery",
    slug: "shoulder-replacement",
    description:
      "Treatment for advanced shoulder arthritis and joint damage.",
    image: shoulderReplacement,
    icon: Activity,
  },
  {
    title: "Knee Arthroscopy",
    slug: "knee-arthroscopy",
    description:
      "Minimally invasive keyhole procedures for knee problems.",
    image: kneeArthroscopy,
    icon: ScanLine,
  },
  {
    title: "Shoulder Arthroscopy",
    slug: "shoulder-arthroscopy",
    description:
      "Keyhole procedures for rotator cuff tears and shoulder instability.",
    image: shoulderArthroscopy,
    icon: ScanLine,
  },
  {
    title: "Sports Injury Treatment",
    slug: "sports-injury-treatment",
    description:
      "Diagnosis and treatment of sports related joint injuries.",
    image: sportsInjury,
    icon: Dumbbell,
  },
  {
    title: "Fracture Management",
    slug: "fracture-management",
    description:
      "Comprehensive evaluation and surgical management of fractures.",
    image: fractureManagement,
    icon: Bone,
  },
  {
    title: "Ligament Reconstruction",
    slug: "ligament-reconstruction",
    description:
      "Advanced procedures to repair or reconstruct damaged ligaments.",
    image: ligamentReconstruction,
    icon: Activity,
  },
  {
    title: "Joint Preservation Treatments",
    slug: "joint-preservation",
    description:
      "Treatment approaches to preserve natural joints where possible.",
    image: jointPreservation,
    icon: HeartPulse,
  },
];

// KNEE CONDITIONS
const kneeConditions = [
  "Knee Arthritis",
  "MCL and LCL Injuries",
  "ACL Injuries",
  "Cartilage Injuries",
  "PCL Injuries",
  "Patella Instability",
  "Meniscus Tears",
];

// SHOULDER CONDITIONS
const shoulderConditions = [
  "Frozen Shoulder",
  "Shoulder Arthritis",
  "Rotator Cuff Injuries",
  "Shoulder Instability",
  "Shoulder Dislocation",
  "Shoulder Tendon Problems",
];

// SPORTS CONDITIONS
const sportsConditions = [
  "ACL Injuries",
  "PCL Injuries",
  "Meniscus Tears",
  "MCL and LCL Injuries",
  "Shoulder Dislocations",
  "Rotator Cuff Injuries",
  "Cartilage Injuries",
  "Sports Related Fractures",
];

// PROCEDURES
const procedures = [
  "Total Knee Replacement",
  "Elbow Arthroscopy",
  "Partial Knee Replacement",
  "Ligament Reconstruction",
  "Computer Assisted Knee Replacement",
  "Fracture Fixation",
  "Shoulder Replacement Surgery",
  "Meniscus Repair",
  "Knee Arthroscopy",
  "Rotator Cuff Repair",
  "Shoulder Arthroscopy",
];

// JOINT PRESERVATION
const preservationItems = [
  "Arthritis and Joint Preservation",
  "Orthobiological Treatments",
  "Prolotherapy",
  "Regenerative Therapies",
  "Orthopaedic Second Opinion",
];

// SECTION LABEL
function SectionLabel({ children }) {
  return (
    <span className="service-section-label">
      <span />
      {children}
    </span>
  );
}

// SERVICE CARD
function ServiceCard({ service, index }) {
  const Icon = service.icon;

  return (
    <motion.article
      className="service-card"
      variants={reveal}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.15 }}
      transition={{ delay: index * 0.05 }}
    >
      <div className="service-card-top">
        <div className="service-card-icon">
          <Icon size={25} strokeWidth={1.8} />
        </div>

        <div className="service-card-info">
          <h3>{service.title}</h3>
          <p>{service.description}</p>
        </div>
      </div>

      <div className="service-card-image">
        <img src={service.image} alt={service.title} />

        <Link
          to={`/services/${service.slug}`}
          aria-label={`View ${service.title} details`}
        >
          <ArrowRight size={19} />
        </Link>
      </div>
    </motion.article>
  );
}

// CONDITION LIST
function ConditionList({ items }) {
  return (
    <div className="condition-list">
      {items.map((item) => (
        <div className="condition-list-item" key={item}>
          <CheckCircle2 size={17} />
          <span>{item}</span>
        </div>
      ))}
    </div>
  );
}

// CONDITION SECTION
function ConditionSection({
  label,
  title,
  description,
  image,
  imageAlt,
  items,
  reverse = false,
}) {
  return (
    <motion.section
      className={`condition-section ${
        reverse ? "condition-reverse" : ""
      }`}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.15 }}
      variants={reveal}
    >
      <div className="condition-image">
        <img src={image} alt={imageAlt} />
      </div>

      <div className="condition-content">
        <SectionLabel>{label}</SectionLabel>
        <h2>{title}</h2>
        <p>{description}</p>
      </div>

      <ConditionList items={items} />
    </motion.section>
  );
}

// MAIN SERVICES PAGE
export default function Services() {
  return (
    <main className="services-page">

      {/* HERO */}

      <section className="services-hero">
        <div className="services-hero-bg-shape" />

        <div className="services-hero-container">
          <div className="services-breadcrumb">
            <Link to="/">Home</Link>
            <ChevronRight size={14} />
            <span>Services</span>
          </div>

          <motion.div
            className="services-hero-content"
            initial="hidden"
            animate="visible"
            variants={{
              visible: {
                transition: { staggerChildren: 0.14 },
              },
            }}
          >
            <motion.div variants={reveal}>
              <SectionLabel>OUR TREATMENTS</SectionLabel>
            </motion.div>

            <motion.h1 variants={reveal}>
              Expert Care For
              <span>Every Movement.</span>
            </motion.h1>

            <motion.p variants={reveal}>
              Comprehensive orthopaedic care for knee, shoulder,
              sports injuries and joint conditions. Personalised
              treatment focused on better mobility and recovery.
            </motion.p>

            <motion.div
              className="services-hero-actions"
              variants={reveal}
            >
              <Link
                to="/contact"
                className="service-btn service-btn-green"
              >
                Book An Appointment
                <ArrowRight size={18} />
              </Link>

              <a
                href="#specialities"
                className="service-btn service-btn-outline"
              >
                Explore Treatments
                <ArrowRight size={18} />
              </a>
            </motion.div>

            <motion.div
              className="services-hero-trust"
              variants={reveal}
            >
              <ShieldCheck size={22} />
              <span>Evidence Based Orthopaedic Care</span>
            </motion.div>
          </motion.div>

          <motion.div
            className="services-hero-visual"
            initial={{ opacity: 0, x: 35 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.9 }}
          >
            <img
              src={heroImage}
              alt="Doctor explaining knee treatment to a patient"
            />
          </motion.div>
        </div>

        <div className="services-hero-wave" />
      </section>

      {/* SPECIALITIES */}

      <section className="specialities-section" id="specialities">
        <div className="specialities-heading">
          <div>
            <SectionLabel>WHAT WE TREAT</SectionLabel>

            <h2>
              Our <span>Specialities</span>
            </h2>
          </div>

          <p>
            Comprehensive treatment options for joint health,
            movement and recovery.
          </p>
        </div>

        <div className="specialities-grid">
          {services.map((service, index) => (
            <ServiceCard
              key={service.slug}
              service={service}
              index={index}
            />
          ))}
        </div>
      </section>

      {/* KNEE CARE */}

      <ConditionSection
        label="KNEE AND LOWER LIMB"
        title={
          <>
            Comprehensive <span>Knee Care</span>
          </>
        }
        description="The knee is one of the most important weight bearing joints in the human body. Knee injuries, arthritis, ligament damage and cartilage problems can affect everyday activities."
        image={kneeCare}
        imageAlt="Patient experiencing knee pain"
        items={kneeConditions}
      />

      {/* SHOULDER CARE */}

      <ConditionSection
        label="SHOULDER AND UPPER LIMB"
        title={
          <>
            Advanced <span>Shoulder Care</span>
          </>
        }
        description="Shoulder problems can affect lifting, reaching, sleeping and daily arm movements. Proper evaluation helps identify the condition and guide suitable treatment."
        image={shoulderCare}
        imageAlt="Doctor examining a patient with shoulder pain"
        items={shoulderConditions}
        reverse
      />

      {/* SPORTS MEDICINE */}

      <section className="sports-medicine-section">
        <div className="sports-medicine-image">
          <img
            src={sportsInjury}
            alt="Sports injury assessment"
          />
        </div>

        <div className="sports-medicine-content">
          <SectionLabel>SPORTS MEDICINE</SectionLabel>

          <h2>
            Get Back To The
            <span>Activities You Love.</span>
          </h2>

          <p>
            Sports injuries can affect athletes and active individuals.
            We provide assessment and treatment for a wide range of
            sports related injuries.
          </p>

          <div className="sports-condition-tags">
            {sportsConditions.map((item) => (
              <span key={item}>{item}</span>
            ))}
          </div>
        </div>
      </section>

      {/* PROCEDURES AND PRESERVATION */}

      <section className="procedures-preservation-section">
        <div className="procedures-column">
          <SectionLabel>SURGICAL EXPERTISE</SectionLabel>

          <h2>
            Orthopaedic <span>Procedures</span>
          </h2>

          <p>
            Treatment procedures are selected according to individual
            diagnosis, medical condition and recovery goals.
          </p>

          <div className="procedures-list">
            {procedures.map((item) => (
              <div className="procedure-row" key={item}>
                <span>{item}</span>
                <ChevronRight size={17} />
              </div>
            ))}
          </div>
        </div>

        <div className="preservation-column">
          <SectionLabel>JOINT PRESERVATION</SectionLabel>

          <h2>
            Preserving Your <span>Natural Joints.</span>
          </h2>

          <p>
            Joint preservation focuses on managing joint problems
            while maintaining the patient's natural joint structure
            wherever possible.
          </p>

          <div className="preservation-content">
            <div className="preservation-list">
              {preservationItems.map((item) => (
                <div className="preservation-row" key={item}>
                  <CheckCircle2 size={19} />
                  <span>{item}</span>
                </div>
              ))}
            </div>

            <div className="preservation-image">
              <img
                src={jointCare}
                alt="Detailed knee joint preservation illustration"
              />
            </div>
          </div>
        </div>
      </section>

      {/* FINAL CTA */}

      <section className="services-final-cta">
        <div className="cta-icon">
          <CalendarDays size={34} />
        </div>

        <div className="cta-copy">
          <span>YOUR JOURNEY TO BETTER MOBILITY</span>

          <h2>
            Take The First Step Towards
            <strong> Better Joint Health.</strong>
          </h2>

          <p>
            Schedule a consultation to understand your condition
            and explore suitable treatment options.
          </p>
        </div>

        <div className="cta-actions">
          <Link to="/contact" className="cta-book-btn">
            <CalendarDays size={17} />
            Book Your Appointment
          </Link>

          <Link to="/contact" className="cta-call-btn">
            <Phone size={17} />
            Contact Us
          </Link>
        </div>
      </section>

    </main>
  );
}
