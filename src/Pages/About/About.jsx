
import { motion } from "framer-motion";
import {
  Award,
  BookOpen,
  GraduationCap,
  UsersRound,
  Star,
  Bone,
  Activity,
  Dumbbell,
  Stethoscope,
  HeartPulse,
  Accessibility,
  CalendarDays,
  ArrowRight,
  ArrowUpRight,
  ClipboardCheck,
  BriefcaseMedical,
} from "lucide-react";

import { Link } from "react-router-dom";

import doctorImage from "../../assets/about/doctor.png";
import aboutHeroBg from "../../assets/about/about-hero-bg.png";
import doctorProfileBg from "../../assets/about/doctor-profile-bg.png";
import approachImage from "../../assets/about/approach-treatment.png";

import "./About.css";

/* ANIMATION VARIANTS */

const fadeUp = {
  hidden: { opacity: 0, y: 35 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: "easeOut" },
  },
};

const fadeLeft = {
  hidden: { opacity: 0, x: -45 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.8, ease: "easeOut" },
  },
};

const fadeRight = {
  hidden: { opacity: 0, x: 45 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.8, ease: "easeOut" },
  },
};

const staggerContainer = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.12 },
  },
};

/* PAGE DATA */

const expertise = [
  {
    title: "Total and Partial Knee Replacement",
    icon: Bone,
    description:
      "Surgical treatment options for selected knee joint conditions.",
  },
  {
    title: "Computer Assisted Joint Replacement",
    icon: Activity,
    description:
      "Computer assisted approaches to joint replacement procedures.",
  },
  {
    title: "Knee Arthroscopy",
    icon: Stethoscope,
    description:
      "Arthroscopic procedures for selected knee conditions.",
  },
  {
    title: "Shoulder Arthroscopy",
    icon: Accessibility,
    description:
      "Arthroscopic treatment options for shoulder conditions.",
  },
  {
    title: "ACL and PCL Reconstruction",
    icon: Dumbbell,
    description:
      "Surgical management of selected knee ligament injuries.",
  },
  {
    title: "Meniscus Repair",
    icon: HeartPulse,
    description:
      "Treatment options for meniscus injuries and related conditions.",
  },
  {
    title: "Rotator Cuff Repair",
    icon: Activity,
    description:
      "Surgical management of selected rotator cuff injuries.",
  },
  {
    title: "Shoulder Instability Management",
    icon: Accessibility,
    description:
      "Evaluation and treatment of shoulder instability.",
  },
  {
    title: "Complex Fracture Fixation",
    icon: Bone,
    description:
      "Surgical management of complex fractures.",
  },
  {
    title: "Sports Injury Management",
    icon: Dumbbell,
    description:
      "Care and treatment planning for sports related injuries.",
  },
  {
    title: "Joint Preservation Procedures",
    icon: HeartPulse,
    description:
      "Treatment approaches focused on preserving joint function.",
  },
];

const education = [
  {
    title: "MBBS",
    institute:
      "Kempegowda Institute of Medical Sciences (KIMS), Bengaluru",
    icon: GraduationCap,
  },
  {
    title: "MS Orthopaedics",
    institute: "K S H Medical Academy, Mangaluru",
    icon: GraduationCap,
  },
  {
    title: "Fellowship in Advanced Shoulder and Knee Surgeries",
    institute: "Concordia Hospital, Italy",
    icon: Award,
  },
  {
    title: "MCh Orthopaedics",
    institute:
      "American Institute of Medicine, University of Seychelles",
    icon: BookOpen,
  },
  {
    title: "Fellowship in Arthroscopy and Sports Medicine",
    institute: "ISAKOS",
    icon: BriefcaseMedical,
  },
  {
    title: "Fellowship in Joint Replacement (Computer Assisted)",
    institute: "ISHKS",
    icon: ClipboardCheck,
  },
];

const philosophyPoints = [
  {
    icon: UsersRound,
    title: "Patient Centred Care",
    text: "Understanding each patient's medical needs, lifestyle and recovery goals.",
  },
  {
    icon: BookOpen,
    title: "Evidence Based Treatment",
    text: "Considering appropriate treatment options through careful evaluation and clinical assessment.",
  },
  {
    icon: HeartPulse,
    title: "Better Outcomes",
    text: "Supporting patients throughout their treatment and recovery journey.",
  },
];

const stats = [
  {
    value: "17+",
    label: "Years of Experience",
    icon: Award,
  },
];

/* REUSABLE SECTION LABEL */

function SectionLabel({ children }) {
  return (
    <span className="about-section-label">
      <span className="about-section-label-icon">
        <Star size={16} />
      </span>
      {children}
    </span>
  );
}

/* HERO SECTION */

function AboutHero() {
  return (
    <section
      className="about-hero"
      style={{ backgroundImage: `url(${aboutHeroBg})` }}
    >
      <div className="about-hero-overlay" />

      <div className="about-page-container about-hero-content">
        <motion.div
          className="about-breadcrumb"
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <Link to="/">Home</Link>
          <ArrowRight size={14} />
          <span>About Us</span>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.15 }}
        >
          <h1>
            About <span>Dr. Nataraj H M</span>
          </h1>

          <p>
            Experienced orthopaedic care specialising in knee and
            shoulder conditions, joint replacement, arthroscopy
            and sports medicine.
          </p>
        </motion.div>
      </div>

      <div className="about-hero-green-curve" />
    </section>
  );
}

/* DOCTOR PROFILE SECTION */

function DoctorProfile() {
  return (
    <section className="about-profile-section">
      <div className="about-page-container about-profile-grid">
        <motion.div
          className="about-profile-visual"
          variants={fadeLeft}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
        >
          <div
            className="about-profile-image-shape"
            style={{
              backgroundImage: `url(${doctorProfileBg})`,
            }}
          />

          <motion.img
            src={doctorImage}
            alt="Dr. Nataraj H M, Orthopaedic Surgeon"
            className="about-profile-doctor"
            loading="lazy"
            initial={{ opacity: 0, y: 30, scale: 0.96 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.9, delay: 0.15 }}
          />

          <motion.div
            className="about-profile-image-caption"
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.5 }}
          >
            <span className="about-caption-icon">
              <Award size={23} />
            </span>

            <div>
              <strong>Dr. Nataraj H M</strong>
              <span>Orthopaedic Surgeon</span>
            </div>
          </motion.div>
        </motion.div>

        <motion.div
          className="about-profile-content"
          variants={fadeRight}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
        >
          <SectionLabel>ABOUT THE DOCTOR</SectionLabel>

          <h2>
            <span>Dr.</span> Nataraj H M
          </h2>

          <h3>
            Experienced Orthopaedic Surgeon
            <span className="about-title-divider" />
            Knee and Shoulder Care
          </h3>

          <p className="about-profile-description">
            Dr. Nataraj H M is an Orthopaedic Surgeon based in
            Bengaluru, specialising in knee and shoulder surgery,
            joint replacement, arthroscopy, sports medicine and
            fracture management.
          </p>

          <p className="about-profile-description">
            With more than 17 years of experience in orthopaedics,
            he has developed expertise in managing a wide range of
            musculoskeletal conditions, from common joint problems
            to complex ligament injuries and fractures.
          </p>

          <p className="about-profile-description">
            He believes that successful treatment begins with an
            accurate diagnosis, a clear understanding of the
            patient's needs and a carefully planned treatment
            approach.
          </p>

          <motion.div
            className="about-profile-stats"
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
          >
            {stats.map((stat) => {
              const Icon = stat.icon;

              return (
                <motion.div
                  className="about-stat-card"
                  key={stat.label}
                  variants={fadeUp}
                  whileHover={{ y: -5 }}
                >
                  <span className="about-stat-icon">
                    <Icon size={27} />
                  </span>

                  <div>
                    <strong>{stat.value}</strong>
                    <span>{stat.label}</span>
                  </div>
                </motion.div>
              );
            })}
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}

/* PROFESSIONAL EXPERTISE SECTION */

function ExpertiseSection() {
  return (
    <section className="about-expertise-section">
      <div className="about-page-container">
        <motion.div
          className="about-section-heading"
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          <div>
            <h2>Professional Expertise</h2>
            <span className="about-heading-underline" />
          </div>

          <Link to="/treatments" className="about-view-link">
            View All Treatments
            <ArrowUpRight size={19} />
          </Link>
        </motion.div>

        <motion.div
          className="about-expertise-grid"
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.12 }}
        >
          {expertise.map((item) => {
            const Icon = item.icon;

            return (
              <motion.article
                className="about-expertise-card"
                key={item.title}
                variants={fadeUp}
                whileHover={{ y: -7 }}
              >
                <span className="about-expertise-icon">
                  <Icon size={36} strokeWidth={1.6} />
                </span>

                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </motion.article>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}

/* EDUCATION AND PHILOSOPHY SECTION */

function EducationSection() {
  return (
    <section className="about-education-section">
      <div className="about-page-container about-education-grid">
        <motion.div
          className="about-education-column"
          variants={fadeLeft}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          <div className="about-section-heading about-column-heading">
            <div>
              <h2>Education and Qualifications</h2>
              <span className="about-heading-underline" />
            </div>
          </div>

          <motion.div
            className="about-education-timeline"
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            {education.map((item) => {
              const Icon = item.icon;

              return (
                <motion.div
                  className="about-education-item"
                  key={item.title}
                  variants={fadeUp}
                >
                  <span className="about-timeline-dot" />

                  <div className="about-education-card">
                    <span className="about-education-icon">
                      <Icon size={25} />
                    </span>

                    <div>
                      <h3>{item.title}</h3>
                      <p>{item.institute}</p>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </motion.div>

          <p className="about-qualification-note">
            Qualification and fellowship details should be
            verified before publication.
          </p>
        </motion.div>

        <motion.div
          className="about-achievements-column"
          variants={fadeRight}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          <div className="about-section-heading about-column-heading">
            <div>
              <h2>Our Philosophy</h2>
              <span className="about-heading-underline" />
            </div>
          </div>

          <h3 className="about-philosophy-heading">
            Patient Centred Care. Evidence Based Treatment.
            Better Outcomes.
          </h3>

          <p className="about-philosophy-description">
            Every patient has different medical needs, lifestyle
            requirements and recovery goals. Our philosophy is to
            provide individualised treatment recommendations,
            explain available options and support patients
            throughout their treatment journey.
          </p>

          <motion.div
            className="about-achievements-list"
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            {philosophyPoints.map((item) => {
              const Icon = item.icon;

              return (
                <motion.div
                  className="about-achievement-item"
                  key={item.title}
                  variants={fadeUp}
                >
                  <span className="about-achievement-icon">
                    <Icon size={25} />
                  </span>

                  <div>
                    <h3>{item.title}</h3>
                    <p>{item.text}</p>
                  </div>
                </motion.div>
              );
            })}
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}

/* CTA SECTION */

function AboutCTA() {
  return (
    <section className="about-cta-section">
      <div className="about-page-container">
        <motion.div
          className="about-cta-card"
          initial={{ opacity: 0, y: 35 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.8 }}
        >
          <div className="about-cta-image">
            <img
              src={approachImage}
              alt="Doctor explaining a knee joint model"
              loading="lazy"
            />
          </div>

          <div className="about-cta-content">
            <SectionLabel>YOUR HEALTH MATTERS</SectionLabel>

            <h2>
              Take the First Step Towards Better <span>Joint Health</span>
            </h2>

            <p>
              Discuss your orthopaedic concerns and understand
              the treatment options suitable for your needs.
            </p>

            <Link to="/appointment" className="about-cta-button">
              <CalendarDays size={19} />
              Book a Consultation
              <ArrowRight size={19} />
            </Link>
          </div>

          <div className="about-cta-decoration" />
        </motion.div>
      </div>
    </section>
  );
}

/* MAIN ABOUT PAGE */

export default function About() {
  return (
    <main className="about-page">
      <AboutHero />
      <DoctorProfile />
      <ExpertiseSection />
      <EducationSection />
      <AboutCTA />
    </main>
  );
}
