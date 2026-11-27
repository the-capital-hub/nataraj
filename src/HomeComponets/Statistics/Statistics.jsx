
import { useEffect, useRef, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import {
  Bone,
  Activity,
  Stethoscope,
  HeartPulse,
  UsersRound,
  Award
} from "lucide-react";

import "./Statistics.css";

const statistics = [
  {
    id: 1,
    value: 2000,
    label: "Knee Replacements",
    icon: Bone
  },
  {
    id: 2,
    value: 2000,
    label: "Fracture Treatment",
    icon: Activity
  },
  {
    id: 3,
    value: 2000,
    label: "Knee Arthroscopy",
    icon: Stethoscope
  },
  {
    id: 4,
    value: 1000,
    label: "Shoulder Arthroscopy",
    icon: HeartPulse
  },
  {
    id: 5,
    value: 30000,
    label: "Happy Patients",
    icon: UsersRound
  },
  {
    id: 6,
    value: 17,
    label: "Experience",
    icon: Award
  }
];

function StatisticCounter({ value }) {
  const [count, setCount] = useState(0);
  const counterRef = useRef(null);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    const element = counterRef.current;

    if (!element) return;

    if (prefersReducedMotion) {
      setCount(value);
      return;
    }

    let animationFrame;
    let hasStarted = false;

    const duration = 1800;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting || hasStarted) return;

        hasStarted = true;
        observer.disconnect();

        const startTime = performance.now();

        const animateCounter = (currentTime) => {
          const elapsed = currentTime - startTime;
          const progress = Math.min(elapsed / duration, 1);

          // Smooth ease out animation
          const easedProgress = 1 - Math.pow(1 - progress, 3);

          const nextValue = Math.round(value * easedProgress);

          setCount(nextValue);

          if (progress < 1) {
            animationFrame = requestAnimationFrame(animateCounter);
          } else {
            setCount(value);
          }
        };

        animationFrame = requestAnimationFrame(animateCounter);
      },
      {
        threshold: 0.35
      }
    );

    observer.observe(element);

    return () => {
      observer.disconnect();

      if (animationFrame) {
        cancelAnimationFrame(animationFrame);
      }
    };
  }, [value, prefersReducedMotion]);

  return (
    <h3 className="statistic-number" ref={counterRef}>
      {count.toLocaleString("en-IN")}
    </h3>
  );
}

export default function Statistics() {
  return (
    <section className="statistics-section" id="achievements">

      <div className="statistics-overlay" />

      <div className="statistics-container">

        {/* SECTION HEADING */}

        <motion.div
          className="statistics-heading"
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <span className="statistics-eyebrow">
            EXPERIENCE AND ACHIEVEMENTS
          </span>

          <h2>
            A Journey of <span>Trusted Care</span>
          </h2>

          <p>
            Dedicated orthopaedic care focused on better
            mobility and improved quality of life.
          </p>
        </motion.div>

        {/* STATISTICS GRID */}

        <div className="statistics-grid">

          {statistics.map((item, index) => {
            const Icon = item.icon;

            return (
              <motion.article
                className="statistics-item"
                key={item.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.6,
                  delay: index * 0.08
                }}
              >

                <div className="statistics-icon">
                  <Icon size={29} strokeWidth={1.7} />
                </div>

                <div className="statistics-number-wrap">
                  <StatisticCounter value={item.value} />
                </div>

                <p className="statistics-label">
                  {item.label}
                </p>

                <span className="statistics-accent" />

              </motion.article>
            );
          })}

        </div>
      </div>
    </section>
  );
}
