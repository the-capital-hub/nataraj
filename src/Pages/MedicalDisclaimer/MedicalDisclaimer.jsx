
import React from "react";
import { Link } from "react-router-dom";
import {
  ShieldCheck,
  FileText,
  Stethoscope,
  Laptop,
  Users,
  CalendarDays,
  Siren,
  ExternalLink,
  Scale,
  Mail,
  MessageCircle,
  Phone,
  Home,
} from "lucide-react";



import "./MedicalDisclaimer.css";

const disclaimerData = [
  {
    title: "General Medical Disclaimer",
    icon: FileText,
    color: "blue",
    content:
      "The content on this website is intended to provide general information about orthopaedic conditions, treatments, procedures and our services. It is not intended to be a complete medical resource.",
  },
  {
    title: "No Substitute for Medical Advice",
    icon: Stethoscope,
    color: "green",
    content:
      "The information on this website should not be considered a substitute for professional medical advice, diagnosis or treatment from a qualified healthcare professional.",
  },
  {
    title: "No Online Diagnosis",
    icon: Laptop,
    color: "blue",
    content:
      "We do not provide any medical diagnosis or treatment advice online. A proper consultation and clinical evaluation are required to assess your condition and recommend appropriate treatment.",
  },
  {
    title: "Doctor Patient Relationship",
    icon: Users,
    color: "green",
    content:
      "Using this website or its content does not create a doctor patient relationship with Dr. Nataraj H.M. A formal consultation is required to establish a treatment relationship.",
  },
  {
    title: "Individual Treatment Outcomes",
    icon: CalendarDays,
    color: "blue",
    content:
      "Treatment results can vary from person to person depending on the nature of the condition, overall health, age, lifestyle and other individual factors. Past outcomes do not guarantee similar results for others.",
  },
  {
    title: "Emergency Medical Situations",
    icon: Siren,
    color: "green",
    content:
      "This website is not intended for emergency or urgent medical care. If you are experiencing a medical emergency, please visit the nearest emergency facility or contact local emergency services immediately.",
  },
  {
    title: "Website Content Accuracy",
    icon: ShieldCheck,
    color: "blue",
    content:
      "We make reasonable efforts to keep the information on this website accurate and up to date. However, medical knowledge and treatment approaches may change over time.",
  },
  {
    title: "External Links",
    icon: ExternalLink,
    color: "green",
    content:
      "This website may contain links to third party websites for additional information or resources. We are not responsible for the content, accuracy or privacy practices of these external websites.",
  },
  {
    title: "Limitation of Liability",
    icon: Scale,
    color: "blue",
    content:
      "To the extent permitted by applicable law, Dr. Nataraj H.M. and the website owner shall not be liable for any loss, injury or damage arising from the use of this website or its content.",
  },
  {
    title: "Contact Information",
    icon: Mail,
    color: "green",
    content:
      "If you have any questions about this Medical Disclaimer or the information on this website, please contact us through our phone number or appointment form.",
  },
];

const MedicalDisclaimer = () => {
  return (
    <>

      <main className="medical-disclaimer-page">

        {/* HERO SECTION */}
        <section className="md-hero">
          <div className="md-hero-overlay" />

          <div className="md-container md-hero-content">
            <div className="md-label">
              <ShieldCheck size={17} />
              <span>LEGAL INFORMATION</span>
            </div>

            <h1>
              Medical <span>Disclaimer</span>
            </h1>

            <div className="md-title-line" />

            <p>
              Important information about the use of this
              website and its content.
            </p>
          </div>

          <div className="md-hero-icon">
            <ShieldCheck size={105} strokeWidth={1.3} />
          </div>
        </section>

        {/* BREADCRUMB */}
        <div className="md-container">
          <div className="md-breadcrumb">
            <Link to="/">
              <Home size={17} />
              <span>Home</span>
            </Link>

            <span className="md-breadcrumb-arrow">›</span>

            <span className="md-breadcrumb-current">
              Medical Disclaimer
            </span>
          </div>
        </div>

        {/* MAIN CONTENT */}
        <section className="md-container md-content-section">
          <div className="md-content-layout">

            {/* LEFT VISUAL */}
            <aside className="md-side-visual">
              <div className="md-side-top">
                <ShieldCheck size={85} strokeWidth={1.3} />
              </div>

              <div className="md-side-bottom">
                <Stethoscope size={90} strokeWidth={1.3} />

                <h3>Your Health Matters</h3>

                <p>
                  Professional guidance and informed healthcare decisions
                  are important.
                </p>
              </div>
            </aside>

            {/* DISCLAIMER CONTENT */}
            <div className="md-main-content">
              <div className="md-intro">
                <span className="md-small-label">
                  IMPORTANT MEDICAL INFORMATION
                </span>

                <h2>Medical Disclaimer</h2>

                <div className="md-green-line" />

                <p>
                  The information provided on this website is for
                  general informational and educational purposes only.
                  Please read this Medical Disclaimer carefully
                  before using the website.
                </p>
              </div>

              <div className="md-sections">
                {disclaimerData.map((item, index) => {
                  const Icon = item.icon;

                  return (
                    <article className="md-card" key={item.title}>
                      <div className={`md-card-icon ${item.color}`}>
                        <Icon size={32} strokeWidth={1.9} />
                      </div>

                      <div className="md-card-content">
                        <h3>
                          {index + 1}. {item.title}
                        </h3>

                        <p>{item.content}</p>
                      </div>
                    </article>
                  );
                })}
              </div>
            </div>
          </div>
        </section>

        {/* CONTACT CTA */}
        <section className="md-container md-contact-section">
          <div className="md-contact-card">
            <div className="md-contact-icon">
              <MessageCircle size={42} />
            </div>

            <div className="md-contact-text">
              <h2>
                Have a <span>Question?</span>
              </h2>

              <p>
                For medical concerns or to book a consultation
                with Dr. Nataraj H.M., feel free to contact us.
              </p>
            </div>

            <div className="md-contact-details">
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

export default MedicalDisclaimer;
