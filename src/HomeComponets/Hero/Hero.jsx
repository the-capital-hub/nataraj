
import { motion } from "framer-motion";
import {
  ArrowRight,
  CalendarDays,
  PlayCircle,
  ShieldCheck,
  Bone,
  Activity,
  HeartPulse,
  Accessibility
} from "lucide-react";

import { Link } from "react-router-dom";

import heroBg from "../../assets/home/herobg.png";
import doctorImage from "../../assets/home/docotor.png";

import "./Hero.css";

const specialities = [
  {
    icon: Bone,
    title: "Knee Care",
    description: "Arthritis and Replacement"
  },
  {
    icon: Accessibility,
    title: "Shoulder Care",
    description: "Injury and Recovery"
  },
  {
    icon: Activity,
    title: "Sports Injuries",
    description: "Assessment and Treatment"
  },
  {
    icon: HeartPulse,
    title: "Trauma Care",
    description: "Fractures and Fixation"
  }
];

const reveal = {
  hidden: {
    opacity: 0,
    y: 30
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.75,
      ease: [0.22, 1, 0.36, 1]
    }
  }
};

const Hero = () => {
  return (
    <section
      className="nataraj-hero"
      style={{ backgroundImage: `url(${heroBg})` }}
    >
      <div className="nataraj-hero-overlay" />

      <div className="nataraj-hero-container">

        <div className="nataraj-hero-main">

          {/* LEFT CONTENT */}

          <motion.div
            className="nataraj-hero-copy"
            initial="hidden"
            animate="visible"
            variants={{
              visible: {
                transition: {
                  staggerChildren: 0.13
                }
              }
            }}
          >

            <motion.div
              className="nataraj-hero-eyebrow"
              variants={reveal}
            >
              <span className="nataraj-eyebrow-line" />
              <span>ORTHOPAEDIC SURGEON</span>
            </motion.div>

            <motion.h1 variants={reveal}>
              Expert Knee &
              <span className="nataraj-highlight">
                Shoulder Care
              </span>
               &nbsp;for a Pain Free,
              <span className="nataraj-white-title">
                Active Life.
              </span>
            </motion.h1>

            <motion.div
              className="nataraj-hero-subtitle"
              variants={reveal}
            >
              Advanced Orthopaedic Care.
              <span> Personalised Treatment.</span>
              <strong> Better Mobility.</strong>
            </motion.div>

            <motion.p
              className="nataraj-hero-description"
              variants={reveal}
            >
              Specialised orthopaedic care for knee pain,
              shoulder conditions, sports injuries, ligament
              tears, fractures and joint related conditions,
              with a focus on restoring mobility and
              improving quality of life.
            </motion.p>

            {/* ACTION BUTTONS */}

            <motion.div
              className="nataraj-hero-actions"
              variants={reveal}
            >

              <Link
                to="/contact"
                className="nataraj-primary-btn"
              >
                <CalendarDays size={21} />

                <span>Book a Consultation</span>

                <ArrowRight size={19} />
              </Link>

              <Link
                to="/about"
                className="nataraj-secondary-btn"
              >
                <PlayCircle size={24} />
                <span>Know the Doctor</span>
              </Link>

            </motion.div>

            {/* TRUST INDICATOR */}

            <motion.div
              className="nataraj-hero-trust"
              variants={reveal}
            >
              <div className="nataraj-trust-icon">
                <ShieldCheck size={42} />
              </div>

              <span className="nataraj-trust-divider" />

              <div className="nataraj-trust-text">
                <strong>Patient Centred Care</strong>
                <span>Personalised Treatment Approach</span>
              </div>
            </motion.div>

          </motion.div>

          {/* RIGHT DOCTOR IMAGE */}

          <motion.div
            className="nataraj-hero-visual"
            initial={{
              opacity: 0,
              x: 65
            }}
            animate={{
              opacity: 1,
              x: 0
            }}
            transition={{
              duration: 1.1,
              delay: 0.25,
              ease: "easeOut"
            }}
          >

            <div className="nataraj-visual-glow" />

            <div className="nataraj-visual-circle" />

            <img
              src={doctorImage}
              alt="Dr. Nataraj H.M."
              className="nataraj-doctor-image"
              fetchPriority="high"
            />

            <div className="nataraj-doctor-caption">
              <strong>Dr. Nataraj H.M.</strong>
              <span>Knee and Shoulder Specialist</span>
            </div>

          </motion.div>

        </div>

        {/* SPECIALITY GLASS BAR */}

        <motion.div
          className="nataraj-speciality-bar"
          initial={{
            opacity: 0,
            y: 35
          }}
          animate={{
            opacity: 1,
            y: 0
          }}
          transition={{
            duration: 0.8,
            delay: 0.65
          }}
        >

          {specialities.map((item) => {
            const Icon = item.icon;

            return (
              <Link
                to="/treatments"
                className="nataraj-speciality-card"
                key={item.title}
              >

                <div className="nataraj-speciality-icon">
                  <Icon size={43} strokeWidth={1.6} />
                </div>

                <div className="nataraj-speciality-info">
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                </div>

              </Link>
            );
          })}

        </motion.div>

      </div>
    </section>
  );
};

export default Hero;
