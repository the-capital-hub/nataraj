
import React from "react";
import { Link } from "react-router-dom";
import {
  BookOpen,
  Home,
  ArrowRight,
  Phone,
  CalendarDays,
  HandHeart,
  Activity,
  Stethoscope,
  Bone,
  HeartPulse,
  Dumbbell,
  ShieldCheck,
} from "lucide-react";
import { motion } from "framer-motion";



import "./PatientResources.css";

const resources = [
  {
    title: "Knee Pain & Arthritis",
    description:
      "Understand the causes, symptoms and treatment options for knee pain and arthritis.",
    image: "/images/patient-resources/knee-pain.png",
    icon: Bone,
  },
  {
    title: "Knee Replacement",
    description:
      "Learn when knee replacement may be considered, the procedure and recovery journey.",
    image: "/images/patient-resources/knee-replacement.png",
    icon: HandHeart,
  },
  {
    title: "ACL & PCL Injuries",
    description:
      "Information on ligament injuries, treatment options and rehabilitation.",
    image: "/images/patient-resources/acl-pcl.png",
    icon: Activity,
  },
  {
    title: "Meniscus Injuries",
    description:
      "Understand meniscus tears, common symptoms, treatment and recovery.",
    image: "/images/patient-resources/meniscus.png",
    icon: Bone,
  },
  {
    title: "Shoulder Pain & Frozen Shoulder",
    description:
      "Learn about shoulder pain, stiffness, diagnosis and treatment options.",
    image: "/images/patient-resources/shoulder-pain.png",
    icon: Stethoscope,
  },
  {
    title: "Rotator Cuff Injuries",
    description:
      "Explore rotator cuff injuries, available treatments and rehabilitation.",
    image: "/images/patient-resources/rotator-cuff.png",
    icon: Activity,
  },
  {
    title: "Sports Medicine",
    description:
      "Learn about sports injuries, prevention, treatment and returning to activity.",
    image: "/images/patient-resources/sports-medicine.png",
    icon: Dumbbell,
  },
  {
    title: "Arthroscopy",
    description:
      "Understand arthroscopy and its role in evaluating and treating joint problems.",
    image: "/images/patient-resources/arthroscopy.png",
    icon: Stethoscope,
  },
  {
    title: "Fracture Management",
    description:
      "Information about fracture care, treatment approaches and recovery.",
    image: "/images/patient-resources/fracture-management.png",
    icon: Bone,
  },
  {
    title: "Joint Preservation",
    description:
      "Explore treatment approaches that aim to protect natural joints.",
    image: "/images/patient-resources/joint-preservation.png",
    icon: ShieldCheck,
  },
];

const PatientResources = () => {
  return (
    <>

      <main className="patient-resources-page">

        {/* HERO SECTION */}
        <section className="pr-hero">
          <div className="pr-hero-overlay" />

          <div className="pr-container pr-hero-content">
            <div className="pr-hero-label">
              <BookOpen size={17} />
              <span>PATIENT RESOURCES</span>
            </div>

            <h1>
              Patient <span>Resources</span>
            </h1>

            <div className="pr-hero-line" />

            <p>
              Educational information, guides and resources
              for your joint and sports health.
            </p>
          </div>
        </section>

        {/* BREADCRUMB */}
        <div className="pr-container">
          <div className="pr-breadcrumb">
            <Link to="/">
              <Home size={17} />
              <span>Home</span>
            </Link>

            <span className="pr-breadcrumb-arrow">›</span>

            <span className="pr-breadcrumb-current">
              Patient Resources
            </span>
          </div>
        </div>

        {/* INTRO SECTION */}
        <section className="pr-container pr-intro-section">
          <motion.div
            className="pr-intro-icon"
            initial={{ opacity: 0, x: -25 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <HandHeart size={75} strokeWidth={1.5} />
          </motion.div>

          <motion.div
            className="pr-intro-content"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2>
              Your Guide to Better
              <span> Joint Health</span>
            </h2>

            <div className="pr-section-line" />

            <p>
              Understanding your orthopaedic condition is an important
              part of making informed healthcare decisions.
            </p>

            <p>
              Explore our educational resources to learn more about
              common knee, shoulder and sports related conditions.
            </p>
          </motion.div>
        </section>

        {/* RESOURCE CATEGORIES */}
        <section className="pr-container pr-categories-section">
          <div className="pr-section-heading">
            <h2>
              Resources <span>Categories</span>
            </h2>
            <div className="pr-section-line" />
          </div>

          <div className="pr-resource-grid">
            {resources.map((resource, index) => {
              const Icon = resource.icon;

              return (
                <motion.article
                  className="pr-resource-card"
                  key={resource.title}
                  initial={{ opacity: 0, y: 25 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{
                    duration: 0.45,
                    delay: (index % 5) * 0.06,
                  }}
                >
                  <div className="pr-resource-image">
                    <img
                      src={resource.image}
                      alt={resource.title}
                      loading="lazy"
                    />
                  </div>

                  <div className="pr-resource-icon">
                    <Icon size={29} strokeWidth={1.8} />
                  </div>

                  <div className="pr-resource-body">
                    <h3>{resource.title}</h3>

                    <p>{resource.description}</p>

                    <Link
                      to="/contact"
                      className="pr-resource-button"
                      aria-label={`Enquire about ${resource.title}`}
                    >
                      Explore Resources
                      <ArrowRight size={16} />
                    </Link>
                  </div>
                </motion.article>
              );
            })}
          </div>
        </section>

        {/* MEDICAL INFORMATION NOTE */}
        <section className="pr-container pr-info-note">
          <div className="pr-info-icon">
            <HeartPulse size={30} />
          </div>

          <div>
            <h3>Make Informed Healthcare Decisions</h3>
            <p>
              These resources are intended for general educational
              purposes and should not replace an individual medical
              consultation or professional advice.
            </p>
          </div>
        </section>

        {/* CONTACT CTA */}
        <section className="pr-container pr-contact-section">
          <div className="pr-contact-card">
            <div className="pr-contact-icon">
              <HandHeart size={43} />
            </div>

            <div className="pr-contact-text">
              <h2>
                Need <span>Assistance?</span>
              </h2>

              <p>
                Have questions or need guidance about the right resource?
                Our team is here to help you.
              </p>
            </div>

            <div className="pr-contact-details">
              <a href="tel:9380443139">
                <Phone size={21} />
                <span>9380443139</span>
              </a>

              <Link to="/appointment">
                <CalendarDays size={21} />
                <span>Book an Appointment</span>
              </Link>
            </div>
          </div>
        </section>

      </main>

    </>
  );
};

export default PatientResources;
