
import React from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";

import {
  ArrowRight,
  Activity,
  Bone,
  ScanLine,
  ShieldCheck,
  Stethoscope,
  HeartPulse,
  CalendarDays,
} from "lucide-react";

import "./Procedures.css";

// IMAGE PATH
const img = (name) => `/images/procedures/${name}`;

// PROCEDURE DATA
const groups = [
  {
    id: "knee-procedures",
    eyebrow: "KNEE PROCEDURES",
    title: "Knee Procedures",
    description:
      "Surgical options for selected knee conditions, based on clinical evaluation.",
    items: [
      {
        title: "Total Knee Replacement",
        text: "A procedure that replaces the damaged joint surfaces with artificial components.",
        image: "total-knee-replacement.png",
        icon: Bone,
      },
      {
        title: "Partial Knee Replacement",
        text: "A joint replacement option for selected cases where damage is limited to part of the knee.",
        image: "partial-knee-replacement.png",
        icon: Activity,
      },
      {
        title: "Knee Arthroscopy",
        text: "A minimally invasive procedure that uses a small camera and specialised instruments.",
        image: "knee-arthroscopy.png",
        icon: ScanLine,
      },
    ],
  },

  {
    id: "shoulder-procedures",
    eyebrow: "SHOULDER PROCEDURES",
    title: "Shoulder Procedures",
    description:
      "Procedures considered for selected shoulder joint and soft tissue conditions.",
    items: [
      {
        title: "Shoulder Replacement",
        text: "Replacement of damaged shoulder joint surfaces with prosthetic components when appropriate.",
        image: "shoulder-replacement.png",
        icon: Bone,
      },
      {
        title: "Shoulder Arthroscopy",
        text: "A camera assisted procedure used to assess and treat selected shoulder conditions.",
        image: "shoulder-arthroscopy.png",
        icon: ScanLine,
      },
      {
        title: "Rotator Cuff Repair",
        text: "A procedure to repair a torn rotator cuff tendon when clinically indicated.",
        image: "rotator-cuff-repair.png",
        icon: Activity,
      },
    ],
  },

  {
    id: "sports-injury-procedures",
    eyebrow: "SPORTS INJURY PROCEDURES",
    title: "Sports Injury Procedures",
    description:
      "Treatment options for selected ligament, meniscus and sports related injuries.",
    items: [
      {
        title: "ACL Reconstruction",
        text: "Reconstruction of the anterior cruciate ligament using a graft in selected injuries.",
        image: "acl-reconstruction.png",
        icon: Activity,
      },
      {
        title: "PCL Reconstruction",
        text: "Reconstruction of the posterior cruciate ligament when assessment indicates surgery.",
        image: "pcl-reconstruction.png",
        icon: Activity,
      },
      {
        title: "Meniscus Repair",
        text: "Repair of suitable meniscus tears with the aim of preserving meniscal tissue.",
        image: "meniscus-repair.png",
        icon: ScanLine,
      },
      {
        title: "Ligament Reconstruction",
        text: "Reconstruction options for selected ligament injuries, guided by the injury pattern.",
        image: "ligament-reconstruction.png",
        icon: ShieldCheck,
      },
    ],
  },

  {
    id: "trauma-joint-preservation",
    eyebrow: "TRAUMA AND JOINT PRESERVATION",
    title: "Trauma and Joint Preservation",
    description:
      "Options to stabilise fractures and assess ways to preserve a natural joint where suitable.",
    items: [
      {
        title: "Fracture Fixation",
        text: "Stabilisation of selected fractures using implants such as plates, screws or rods.",
        image: "fracture-fixation.png",
        icon: Bone,
      },
      {
        title: "Joint Preservation",
        text: "A range of approaches considered to protect the natural joint in suitable cases.",
        image: "joint-preservation.png",
        icon: HeartPulse,
      },
    ],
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
      duration: 0.5,
      ease: "easeOut",
    },
  },
};

// PROCEDURES PAGE
export default function Procedures() {
  return (
    <main className="procedures-page">

      {/* HERO SECTION */}

      <section className="pr-hero">

        <div className="pr-hero-copy">

          <div className="pr-kicker">
            <Activity size={16} />
            ORTHOPAEDIC CARE
          </div>

          <h1>
            Advanced Orthopaedic
            <span> Procedures</span>
          </h1>

          <p>
            Explore procedure options for knee,
            shoulder, sports related injuries and
            other orthopaedic conditions.
          </p>

          <Link
            className="pr-button"
            to="/contact"
          >
            Book a Consultation
            <ArrowRight size={17} />
          </Link>

        </div>

        <div className="pr-hero-image">
          <img
            src={img("procedures-hero.png")}
            alt="Illustrative orthopaedic operating room"
          />
        </div>

      </section>

      {/* INTRO SECTION */}

      <section className="pr-intro pr-container">

        <div className="pr-intro-icon">
          <Stethoscope size={28} />
        </div>

        <div>

          <span className="pr-eyebrow">
            TREATMENT INFORMATION
          </span>

          <h2>
            Understanding Your Procedure Options
          </h2>

          <p>
            Each procedure is considered according
            to the patient’s condition, examination
            findings and available treatment choices.
            Your doctor can explain the potential
            benefits, limitations and risks relevant
            to your situation.
          </p>

        </div>

      </section>

      {/* CATEGORY NAVIGATION */}

      <nav
        className="pr-jump-links pr-container"
        aria-label="Procedure categories"
      >

        {groups.map((group) => (
          <a
            key={group.id}
            href={`#${group.id}`}
          >
            {group.title}
            <ArrowRight size={14} />
          </a>
        ))}

      </nav>

      {/* PROCEDURE GROUPS */}

      {groups.map((group) => (

        <motion.section
          className="pr-group pr-container"
          id={group.id}
          key={group.id}
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{
            once: true,
            amount: 0.08,
          }}
        >

          <div className="pr-section-heading">

            <span className="pr-eyebrow">
              {group.eyebrow}
            </span>

            <h2>{group.title}</h2>

            <p>{group.description}</p>

          </div>

          <div className="pr-card-grid">

            {group.items.map(
              ({ title, text, image, icon: Icon }) => (

                <article
                  className="pr-card"
                  key={title}
                >

                  <div className="pr-card-image">

                    <img
                      src={img(image)}
                      alt={`${title} medical illustration`}
                      loading="lazy"
                    />

                  </div>

                  <div className="pr-card-body">

                    <div className="pr-card-title">

                      <span>
                        <Icon size={18} />
                      </span>

                      <h3>{title}</h3>

                    </div>

                    <p>{text}</p>

                    <Link
                      to="/contact"
                      className="pr-text-link"
                    >
                      Discuss this procedure
                      <ArrowRight size={15} />
                    </Link>

                  </div>

                </article>

              )
            )}

          </div>

        </motion.section>

      ))}

      {/* CONSULTATION SECTION */}

      <section className="pr-consult pr-container">

        <div className="pr-consult-image">

          <img
            src={img("orthopaedic-consultation.png")}
            alt="Illustrative orthopaedic doctor consultation"
            loading="lazy"
          />

        </div>

        <div className="pr-consult-copy">

          <span className="pr-eyebrow">
            PERSONALISED ASSESSMENT
          </span>

          <h2>
            Not Sure Which Procedure Is Right for You?
          </h2>

          <p>
            A consultation can help you understand
            your diagnosis and discuss suitable
            treatment options, including non surgical
            care where appropriate.
          </p>

          <Link
            className="pr-button"
            to="/contact"
          >
            Request a Consultation
            <ArrowRight size={17} />
          </Link>

        </div>

      </section>

      {/* APPOINTMENT CTA */}

      <section className="pr-cta pr-container">

        <img
          src={img("procedures-appointment-cta.png")}
          alt="Orthopaedic appointment banner illustration"
          loading="lazy"
        />

        <div className="pr-cta-overlay">

          <span>YOUR NEXT STEP</span>

          <h2>Book Your Appointment</h2>

          <p>
            Discuss your orthopaedic concerns
            and available care options.
          </p>

          <Link
            to="/contact"
            className="pr-cta-button"
          >
            <CalendarDays size={17} />
            Book Appointment
            <ArrowRight size={16} />
          </Link>

        </div>

      </section>

      {/* DISCLAIMER */}

      <p className="pr-disclaimer pr-container">
        The images are illustrative. Procedure
        selection and treatment decisions require
        individual assessment by a qualified clinician.
      </p>

    </main>
  );
}
