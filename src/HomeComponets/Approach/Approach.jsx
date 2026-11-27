
import { motion } from "framer-motion";
import {
  MessagesSquare,
  ClipboardList,
  HandHeart,
  ChartNoAxesCombined,
  Layers,
  ArrowRight
} from "lucide-react";

import conditionImage from "../../assets/home/approach-condition.png";
import evaluationImage from "../../assets/home/approach-evaluation.png";
import treatmentImage from "../../assets/home/approach-treatment.png";
import recoveryImage from "../../assets/home/approach-recovery.png";

import "./Approach.css";

const approachSteps = [
  {
    id: "01",
    title: "Understand Your Condition",
    description:
      "We listen to your symptoms, concerns and treatment goals to understand your condition better.",
    image: conditionImage,
    icon: MessagesSquare
  },
  {
    id: "02",
    title: "Detailed Evaluation",
    description:
      "A thorough clinical examination and review of your reports help assess the cause of your concern.",
    image: evaluationImage,
    icon: ClipboardList
  },
  {
    id: "03",
    title: "Personalised Treatment Plan",
    description:
      "We discuss suitable treatment options based on your condition, lifestyle and individual needs.",
    image: treatmentImage,
    icon: HandHeart
  },
  {
    id: "04",
    title: "Recovery and Follow Up",
    description:
      "We support your recovery with guidance, rehabilitation and follow up based on your progress.",
    image: recoveryImage,
    icon: ChartNoAxesCombined
  }
];

const headingVariants = {
  hidden: { opacity: 0, y: 25 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7 }
  }
};

const cardVariants = {
  hidden: { opacity: 0, y: 35 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.65,
      ease: "easeOut"
    }
  }
};

function ApproachCard({ item, index }) {
  const Icon = item.icon;

  return (
    <motion.article
      className="approach-card"
      variants={cardVariants}
      whileHover={{ y: -7 }}
      transition={{ duration: 0.3 }}
    >
      <div className="approach-card-image">
        <img
          src={item.image}
          alt={item.title}
          loading="lazy"
        />

        <div className="approach-image-overlay" />

        <span className="approach-step-number">
          {item.id}
        </span>
      </div>

      <div className="approach-card-content">

        <div className="approach-card-heading">
          <span className="approach-card-icon">
            <Icon size={27} strokeWidth={1.8} />
          </span>

          <h3>{item.title}</h3>
        </div>

        <p>{item.description}</p>

        <span className="approach-card-accent" />
      </div>

      {index !== approachSteps.length - 1 && (
        <span className="approach-connector" aria-hidden="true">
          <ArrowRight size={22} />
        </span>
      )}
    </motion.article>
  );
}

export default function Approach() {
  return (
    <section className="approach-section" id="our-approach">

      <div className="approach-background-shape approach-shape-top" />
      <div className="approach-background-shape approach-shape-bottom" />

      <div className="approach-container">

        {/* SECTION HEADING */}

        <motion.div
          className="approach-heading"
          variants={headingVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
        >
          <div className="approach-label">
            <span className="approach-label-icon">
              <Layers size={22} />
            </span>

            <span>OUR APPROACH TO CARE</span>
          </div>

          <h2>
            A Patient Centric <span>Approach</span>
          </h2>

          <p>
            A structured and personalised treatment journey
            focused on understanding your condition,
            appropriate care and recovery.
          </p>
        </motion.div>

        {/* APPROACH CARDS */}

        <motion.div
          className="approach-grid"
          variants={{
            hidden: {},
            visible: {
              transition: {
                staggerChildren: 0.13
              }
            }
          }}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.12 }}
        >
          {approachSteps.map((item, index) => (
            <ApproachCard
              item={item}
              index={index}
              key={item.id}
            />
          ))}
        </motion.div>

      </div>
    </section>
  );
}
