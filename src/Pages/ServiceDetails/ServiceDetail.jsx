import { useState } from "react";
import { Link, useParams } from "react-router-dom";
import { motion } from "framer-motion";
import {
  ArrowRight,
  CalendarDays,
  Check,
  ChevronDown,
  Clock3,
  Dumbbell,
  HeartPulse,
  Menu,
  Phone,
  ShieldCheck,
  Stethoscope,
  Users,
  Activity,
} from "lucide-react";
import { serviceDetails } from "./serviceDetailsData";
import "./ServiceDetail.css";

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, ease: "easeOut" },
  },
};

const benefits = [
  {
    icon: Activity,
    title: "Pain Management",
    text: "A treatment plan based on your symptoms",
  },
  {
    icon: Dumbbell,
    title: "Better Movement",
    text: "Support for strength and mobility",
  },
  {
    icon: ShieldCheck,
    title: "Individual Care",
    text: "Care planned around your condition",
  },
  {
    icon: HeartPulse,
    title: "Ongoing Guidance",
    text: "Support through follow up and recovery",
  },
];

const processIcons = [Stethoscope, Users, Activity, Dumbbell, HeartPulse];

function Header() {
  return (
    <></>
  );
}

function SectionTitle({ eyebrow, title, description }) {
  return (
    <div className="sd-section-title">
      {eyebrow && <span className="sd-eyebrow">{eyebrow}</span>}
      <h2>{title}</h2>
      {description && <p>{description}</p>}
    </div>
  );
}

export default function ServiceDetail() {
  const { slug } = useParams();
  const data = serviceDetails[slug];
  const [openFaq, setOpenFaq] = useState(0);

  if (!data) {
    return (
      <main className="sd-not-found">
        <h1>Service Not Found</h1>
        <p>Please explore our available services.</p>
        <Link className="sd-button sd-button-green" to="/services">
          View Services
        </Link>
      </main>
    );
  }

  return (
    <div className="service-detail-page">
      <Header />

      <main>
        <section className="sd-hero">
          <div className="sd-hero-copy">
            <div className="sd-breadcrumb">
              <Link to="/">Home</Link>
              <span>›</span>
              <Link to="/services">Services</Link>
              <span>›</span>
              <span>{data.title}</span>
            </div>
            <span className="sd-eyebrow">{data.category}</span>
            <h1>{data.title}</h1>
            <p>{data.intro}</p>
            <div className="sd-hero-actions">
              <Link className="sd-button sd-button-green" to="/contact">
                <CalendarDays size={18} /> Book an Appointment{" "}
                <ArrowRight size={18} />
              </Link>
              <Link className="sd-button sd-button-outline" to="/contact">
                <Stethoscope size={18} /> Consult With Dr. Nataraj{" "}
                <ArrowRight size={18} />
              </Link>
            </div>
          </div>
          <div className="sd-hero-image">
            <img
              src={data.heroImage}
              alt={`${data.title} medical illustration`}
            />
          </div>
        </section>

        <motion.section
          className="sd-benefits"
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
        >
          {benefits.map(({ icon: Icon, title, text }) => (
            <div className="sd-benefit" key={title}>
              <span className="sd-icon-circle">
                <Icon size={27} />
              </span>
              <span>
                <strong>{title}</strong>
                <small>{text}</small>
              </span>
            </div>
          ))}
        </motion.section>

        <motion.section
          className="sd-overview sd-section"
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          <div className="sd-overview-image">
            <img src={data.overviewImage} alt={`${data.title} overview`} />
          </div>
          <div className="sd-overview-copy">
            <SectionTitle
              eyebrow={data.overviewEyebrow}
              title={data.overviewTitle}
            />
            <p>{data.overview}</p>
          </div>
        </motion.section>

        <motion.section
          className="sd-condition-grid sd-section"
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          <div className="sd-info-card">
            <h2>Conditions We Treat</h2>
            <ul>
              {data.conditions.map((item) => (
                <li key={item}>
                  <Check size={17} />
                  {item}
                </li>
              ))}
            </ul>
          </div>
          <div className="sd-condition-image">
            <img src={data.overviewImage} alt="" />
          </div>
          <div className="sd-info-card">
            <h2>Common Symptoms</h2>
            <ul>
              {data.symptoms.map((item) => (
                <li key={item}>
                  <Check size={17} />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </motion.section>

        <motion.section
          className="sd-process sd-section"
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          <SectionTitle
            title="The Treatment Process"
            description="A clear and individual approach to assessment, treatment and follow up."
          />
          <div className="sd-process-list">
            {data.process.map(([title, text], index) => {
              const Icon = processIcons[index];
              return (
                <div className="sd-process-item" key={title}>
                  <span className="sd-process-icon">
                    <Icon size={28} />
                  </span>
                  <h3>{title}</h3>
                  <p>{text}</p>
                  {index < data.process.length - 1 && (
                    <ArrowRight className="sd-process-arrow" size={22} />
                  )}
                </div>
              );
            })}
          </div>
        </motion.section>

        <motion.section
          className="sd-recovery sd-section"
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          <div className="sd-recovery-image">
            <img
              src={data.recoveryImage}
              alt="Patient during guided recovery"
            />
          </div>
          <div className="sd-recovery-copy">
            <SectionTitle
              eyebrow={data.recoveryEyebrow}
              title={data.recoveryTitle}
            />
            <p>{data.recovery}</p>
            <div className="sd-recovery-facts">
              {data.recoveryFacts.map(([title, text], index) => (
                <div key={title}>
                  {[<Activity />, <Dumbbell />, <Clock3 />, <Users />][index]}
                  <span>
                    <strong>{title}</strong>
                    <small>{text}</small>
                  </span>
                </div>
              ))}
            </div>
          </div>
        </motion.section>

        <motion.section
          className="sd-faq sd-section"
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          <div className="sd-faq-heading">
            <h2>Frequently Asked Questions</h2>
            <span>
              Have more questions?{" "}
              <Link to="/contact">
                Contact Us <ArrowRight size={16} />
              </Link>
            </span>
          </div>
          <div className="sd-faq-grid">
            {data.faqs.map(([question, answer], index) => (
              <div
                className={`sd-faq-item ${openFaq === index ? "is-open" : ""}`}
                key={question}
              >
                <button
                  onClick={() => setOpenFaq(openFaq === index ? -1 : index)}
                  aria-expanded={openFaq === index}
                >
                  {question}
                  <ChevronDown size={19} />
                </button>
                {openFaq === index && <p>{answer}</p>}
              </div>
            ))}
          </div>
        </motion.section>

        <motion.section
          className="sd-cta"
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          <div className="sd-cta-icon">
            <CalendarDays size={35} />
          </div>
          <div className="sd-cta-copy">
            <span>{data.ctaTitle}</span>
            <h2>{data.ctaHeading}</h2>
            <p style={{color:"white"}} >{data.ctaText}</p>
          </div>
          <Link className="sd-button sd-button-light" to="/contact">
            <CalendarDays size={17} /> Book Your Appointment
          </Link>
        </motion.section>
      </main>
    </div>
  );
}
