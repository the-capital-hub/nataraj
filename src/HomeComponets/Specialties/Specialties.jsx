import { motion } from "framer-motion";
import {
  Bone,
  Activity,
  Dumbbell,
  Accessibility,
  HeartPulse,
  Stethoscope,
  Award,
  UsersRound,
  Building2,
  ArrowUpRight,
  ArrowRight
} from "lucide-react";

import "./Specialties.css";
import kneeReplacement from "../../assets/home/knee-replacement.png";
import shoulderArthroscopy from "../../assets/home/shoulder-arthroscopy.png";
import sportsInjury from "../../assets/home/sports-injury.png";
import ligamentReconstruction from "../../assets/home/ligament-reconstruction.png";
import jointPain from "../../assets/home/joint-pain.png";
import orthopaedicConsultation from "../../assets/home/orthopaedic-consultation.png";

const treatments = [
  {
    title: "Knee Replacement",
    description:
      "Restore mobility, reduce pain and return to an active life.",
    image: kneeReplacement,
    icon: Bone
  },
  {
    title: "Shoulder Arthroscopy",
    description:
      "Minimally invasive treatment for shoulder injuries and joint problems.",
    image: shoulderArthroscopy,
    icon: Activity
  },
  {
    title: "Sports Injury Treatment",
    description:
      "Expert care for sports related injuries with a focus on safe recovery.",
    image: sportsInjury,
    icon: Dumbbell
  },
  {
    title: "Ligament Reconstruction",
    description:
      "Rebuild and restore ligament strength for a stable and active lifestyle.",
    image: ligamentReconstruction,
    icon: Accessibility
  },
  {
    title: "Joint Pain Treatment",
    description:
      "Accurate diagnosis and effective treatment for persistent joint pain.",
    image: jointPain,
    icon: HeartPulse
  },
  {
    title: "Orthopaedic Consultation",
    description:
      "Expert evaluation, clear guidance and the right treatment plan for your condition.",
    image: orthopaedicConsultation,
    icon: Stethoscope
  }
];

const benefits = [
  {
    icon: Award,
    title: "Advanced Treatment",
    description: "Modern orthopaedic treatment options"
  },
  {
    icon: UsersRound,
    title: "Personalised Care",
    description: "Treatment plans based on your needs"
  },
  {
    icon: Building2,
    title: "Better Mobility",
    description: "Focused on long term joint health"
  }
];

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.12
    }
  }
};

const cardVariants = {
  hidden: {
    opacity: 0,
    y: 35
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.65,
      ease: "easeOut"
    }
  }
};

function SpecialtyCard({ item, index }) {
  const Icon = item.icon;

  return (
    <motion.article
      className="specialty-card"
      variants={cardVariants}
      whileHover={{ y: -7 }}
      transition={{ duration: 0.3 }}
    >
      <div className="specialty-card-image">
        <img src={item.image} alt={item.title} loading="lazy" />

        <div className="specialty-image-overlay" />

        <div className="specialty-icon">
          <Icon size={27} strokeWidth={1.7} />
        </div>
      </div>

      <div className="specialty-card-content">
        <span className="specialty-number">
          0{index + 1}
        </span>

        <h3>{item.title}</h3>

        <p>{item.description}</p>

        <button
          type="button"
          className="specialty-arrow"
          aria-label={`Explore ${item.title}`}
        >
          <ArrowRight size={21} />
        </button>
      </div>
    </motion.article>
  );
}

export default function Specialties() {
  return (
    <section className="specialties-section" id="specialties">
      <div className="specialties-background-shape shape-top" />
      <div className="specialties-background-shape shape-bottom" />

      <div className="specialties-container">

        {/* LEFT CONTENT */}

        <motion.div
          className="specialties-intro"
          initial={{ opacity: 0, x: -40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.8 }}
        >
          <div className="specialties-label">
            <span className="specialties-label-icon">
              <Bone size={21} />
            </span>
            <span>OUR SPECIALITIES</span>
          </div>

          <h2>
            Expert Care for
            <br />
            Your <span>Bones and Joints</span>
          </h2>

          <p className="specialties-description">
            Comprehensive orthopaedic care for joint problems,
            injuries and movement related conditions, with
            advanced treatment options and a personalised approach.
          </p>

          <div className="specialties-benefits">
            {benefits.map((benefit, index) => {
              const Icon = benefit.icon;

              return (
                <motion.div
                  className="specialty-benefit"
                  key={benefit.title}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.15, duration: 0.5 }}
                >
                  <div className="benefit-icon">
                    <Icon size={27} strokeWidth={1.7} />
                  </div>

                  <div>
                    <h4>{benefit.title}</h4>
                    <p>{benefit.description}</p>
                  </div>
                </motion.div>
              );
            })}
          </div>

          <a href="/treatments" className="specialties-cta">
            <span>Explore All Treatments</span>
            <span className="cta-icon">
              <ArrowUpRight size={23} />
            </span>
          </a>
        </motion.div>

        {/* RIGHT TREATMENT CARDS */}

        <motion.div
          className="specialties-grid"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.12 }}
        >
          {treatments.map((item, index) => (
            <SpecialtyCard
              item={item}
              index={index}
              key={item.title}
            />
          ))}
        </motion.div>

      </div>
    </section>
  );
}