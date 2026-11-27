
import { motion } from "framer-motion";
import {
  ShieldCheck,
  UsersRound,
  Stethoscope,
  Handshake,
  Activity
} from "lucide-react";

import doctorImage from "../../assets/home/doctor-suit.png";
import "./WhyChooseUs.css";

const features = [
  {
    icon: UsersRound,
    title: "Personalised Care",
    description:
      "Individualised treatment plans based on your condition and goals."
  },
  {
    icon: Stethoscope,
    title: "Advanced Treatment",
    description:
      "Modern orthopaedic treatment options and careful clinical evaluation."
  },
  {
    icon: Handshake,
    title: "Patient Focused Approach",
    description:
      "Clear communication, empathy and long term care support."
  },
  {
    icon: Activity,
    title: "Recovery Guidance",
    description:
      "Step by step support for a safe and confident recovery."
  }
];

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.13
    }
  }
};

const cardVariants = {
  hidden: {
    opacity: 0,
    y: 25
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      ease: "easeOut"
    }
  }
};

export default function WhyChooseUs() {
  return (
    <section className="why-choose-section" id="why-choose-us">

      <div className="why-choose-container">

        {/* DOCTOR IMAGE */}

        <motion.div
          className="why-doctor-area"
          initial={{ opacity: 0, x: -40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.8 }}
        >
          <div className="why-doctor-blue-shape">
            <div className="why-knee-decoration">
              <Activity size={90} strokeWidth={0.8} />
            </div>
          </div>

          <div className="why-doctor-green-shape" />

          <img
            src={doctorImage}
            alt="Dr. Nataraj H.M."
            className="why-doctor-image"
            loading="lazy"
          />
        </motion.div>

        {/* RIGHT CONTENT */}

        <div className="why-content">

          <motion.div
            className="why-heading-area"
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <div className="why-section-label">
              <span className="why-label-icon">
                <ShieldCheck size={24} />
              </span>
              <span>WHY CHOOSE US</span>
            </div>

            <h2>
              Why Choose
              <br />
              <span>Dr. Nataraj H.M.?</span>
            </h2>

            <p className="why-intro-description">
              A trusted orthopaedic specialist dedicated to providing
              personalised and compassionate care for all your bone
              and joint needs.
            </p>
          </motion.div>

          {/* FEATURE CARDS */}

          <motion.div
            className="why-features-grid"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.15 }}
          >
            {features.map((feature) => {
              const Icon = feature.icon;

              return (
                <motion.article
                  className="why-feature-card"
                  key={feature.title}
                  variants={cardVariants}
                  whileHover={{ y: -5 }}
                >
                  <div className="why-feature-icon">
                    <Icon size={37} strokeWidth={1.8} />
                  </div>

                  <div className="why-feature-text">
                    <h3>{feature.title}</h3>
                    <p>{feature.description}</p>
                  </div>
                </motion.article>
              );
            })}
          </motion.div>

        </div>
      </div>
    </section>
  );
}
