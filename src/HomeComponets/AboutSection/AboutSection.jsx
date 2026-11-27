
import { motion } from "framer-motion";
import {
  UserRound,
  GraduationCap,
  Bone,
  Hospital,
  UsersRound,
  ArrowRight,
  Award,
  Stethoscope
} from "lucide-react";

import { Link } from "react-router-dom";

import doctorImage from "../../assets/home/doctor.png";

import "./AboutSection.css";

const details = [
  {
    icon: GraduationCap,
    title: "Education & Qualifications",
    description:
      "MBBS, MS Orthopaedics, MCh Orthopaedics and International Fellowships."
  },
  {
    icon: Bone,
    title: "Professional Expertise",
    description:
      "Knee replacement, shoulder arthroscopy, ligament reconstruction and sports injuries."
  },
  {
    icon: Hospital,
    title: "Clinical Experience",
    description:
      "Orthopaedic practice in Bengaluru with experience in complex joint conditions."
  },
  {
    icon: UsersRound,
    title: "Treatment Philosophy",
    description:
      "Personalised care, evidence based treatment and individual recovery planning."
  }
];

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.14
    }
  }
};

const fadeUp = {
  hidden: {
    opacity: 0,
    y: 25
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.7,
      ease: [0.22, 1, 0.36, 1]
    }
  }
};

const AboutDoctor = () => {
  return (
    <section className="about-doctor-section" id="about-doctor">

      <div className="about-background-shape" />
      <div className="about-background-circle" />

      <div className="about-doctor-container">

        <div className="about-doctor-layout">

          {/* LEFT DOCTOR VISUAL */}

          <motion.div
            className="about-doctor-visual"
            initial={{
              opacity: 0,
              x: -45
            }}
            whileInView={{
              opacity: 1,
              x: 0
            }}
            viewport={{
              once: true,
              amount: 0.2
            }}
            transition={{
              duration: 0.9,
              ease: "easeOut"
            }}
          >

            <div className="about-doctor-blue-shape" />

            <div className="about-doctor-green-accent" />

            <div className="about-doctor-image-frame">

              <img
                src={doctorImage}
                alt="Dr. Nataraj H.M. Orthopaedic Surgeon"
                className="about-doctor-image"
                loading="lazy"
              />

            </div>

            {/* EXPERIENCE BADGE */}

            <div className="about-experience-badge">

              <div className="about-experience-icon">
                <Award size={26} />
              </div>

              <strong>17+</strong>

              <span>Years of Experience</span>

            </div>

            {/* IMAGE CAPTION */}

            <div className="about-doctor-caption">
              <Stethoscope size={19} />

              <div>
                <strong>Dr. Nataraj H.M.</strong>
                <span>Orthopaedic Surgeon</span>
              </div>
            </div>

          </motion.div>

          {/* RIGHT CONTENT */}

          <motion.div
            className="about-doctor-content"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{
              once: true,
              amount: 0.15
            }}
          >

            {/* SECTION LABEL */}

            <motion.div
              className="about-section-label"
              variants={fadeUp}
            >

              <span className="about-label-icon">
                <UserRound size={19} />
              </span>

              <span>ABOUT THE DOCTOR</span>

            </motion.div>

            {/* TITLE */}

            <motion.h2 variants={fadeUp}>
              Dr. Nataraj H.M.
            </motion.h2>

            <motion.div
              className="about-doctor-specialty"
              variants={fadeUp}
            >
              <span>Orthopaedic Surgeon</span>

              <span className="about-specialty-divider" />

              <strong>Knee & Shoulder Specialist</strong>
            </motion.div>

            {/* DESCRIPTION */}

            <motion.p
              className="about-doctor-description"
              variants={fadeUp}
            >
              Dr. Nataraj H M is an experienced Orthopaedic
              Surgeon based in Bengaluru, specialising in
              knee and shoulder surgery, joint replacement,
              arthroscopy, sports medicine and fracture
              management.

              <br /><br />

              With more than 17 years of experience in
              orthopaedics, he has developed expertise in
              managing a wide range of musculoskeletal
              conditions, from common joint problems to
              complex ligament injuries and fractures.

              <br /><br />

              He believes that successful treatment begins
              with an accurate diagnosis, a clear
              understanding of the patient's needs and a
              carefully planned treatment approach.
            </motion.p>

            {/* INFORMATION CARDS */}

            <motion.div
              className="about-doctor-details"
              variants={fadeUp}
            >

              {details.map((item) => {
                const Icon = item.icon;

                return (
                  <div
                    className="about-detail-card"
                    key={item.title}
                  >

                    <div className="about-detail-icon">
                      <Icon size={30} strokeWidth={1.7} />
                    </div>

                    <div className="about-detail-text">
                      <h3>{item.title}</h3>
                      <p>{item.description}</p>
                    </div>

                  </div>
                );
              })}

            </motion.div>

            {/* CTA */}

            <motion.div
              className="about-doctor-actions"
              variants={fadeUp}
            >

              <Link
                to="/about"
                className="about-doctor-button"
              >
                <span>Know More About Dr. Nataraj H.M.</span>

                <span className="about-button-icon">
                  <ArrowRight size={20} />
                </span>
              </Link>

            </motion.div>

          </motion.div>

        </div>

      </div>

    </section>
  );
};

export default AboutDoctor;
