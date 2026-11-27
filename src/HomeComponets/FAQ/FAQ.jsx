
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  MessageCircle,
  CalendarDays,
  ArrowRight,
  ChevronDown
} from "lucide-react";

import "./FAQ.css";


const faqItems = [
  {
    id: 1,
    question: "When should I see a doctor for ongoing knee pain?",
    answer: (
      <>
        Persistent pain, swelling, stiffness, or difficulty walking
        should be evaluated by an <strong>orthopedic surgeon</strong>{" "}
        to identify the cause.
      </>
    )
  },
  {
    id: 2,
    question: "Can knee problems be treated without surgery?",
    answer: (
      <>
        Yes. Depending on the condition, medicines, physiotherapy,
        injections, and joint preserving treatments may help avoid
        or delay surgery with appropriate{" "}
        <strong>knee pain treatment</strong>.
      </>
    )
  },
  {
    id: 3,
    question: "How do I know if my knee injury needs an MRI?",
    answer: (
      <>
        An MRI may be recommended when a doctor suspects ligament,
        meniscus, or cartilage damage after examining your knee
        during <strong>knee injury treatment</strong>.
      </>
    )
  },
  {
    id: 4,
    question: "What causes difficulty raising or moving my shoulder?",
    answer: (
      <>
        Pain, stiffness, tendon problems, or injury can restrict
        shoulder movement. An assessment by a{" "}
        <strong>shoulder specialist</strong> can help determine the cause.
      </>
    )
  },
  {
    id: 5,
    question: "Is arthroscopy suitable for sports related injuries?",
    answer: (
      <>
        Arthroscopy can be used for selected ligament, meniscus,
        cartilage, and other joint problems as part of{" "}
        <strong>sports injury treatment</strong>.
      </>
    )
  },
  {
    id: 6,
    question: "Can a second opinion prevent unnecessary surgery?",
    answer: (
      <>
        A second evaluation can clarify the diagnosis and available
        treatment choices before deciding on{" "}
        <strong>orthopedic surgery</strong>.
      </>
    )
  },
  {
    id: 7,
    question: "What happens if a previous knee replacement is not working well?",
    answer: (
      <>
        Failed or painful replacements may sometimes require evaluation
        for revision surgery by a specialist experienced in{" "}
        <strong>revision knee replacement</strong>.
      </>
    )
  },
  {
    id: 8,
    question: "How soon can I return to normal activities after treatment?",
    answer: (
      <>
        Recovery varies according to the condition and procedure.
        Your doctor can provide a personalized timeline for{" "}
        <strong>orthopedic rehabilitation</strong>.
      </>
    )
  },
  {
    id: 9,
    question: "Are minimally invasive procedures available for joint problems?",
    answer: (
      <>
        Selected knee and shoulder conditions can be treated through
        small incision techniques when clinically appropriate,
        including <strong>minimally invasive surgery</strong>.
      </>
    )
  },
  {
    id: 10,
    question: "How can I choose the right treatment for my joint problem?",
    answer: (
      <>
        The right option depends on your symptoms, examination,
        imaging, activity level, and diagnosis. A consultation with
        a <strong>knee and shoulder specialist</strong> can help
        determine the suitable approach.
      </>
    )
  }
];


export default function FAQ() {
  const [activeIndex, setActiveIndex] = useState(0);

  const toggleFAQ = (index) => {
    setActiveIndex((current) => current === index ? null : index);
  };

  return (
    <section className="faq-section" id="faq">

      <div className="faq-container">

        {/* LEFT CONTENT */}

        <motion.div
          className="faq-intro"
          initial={{ opacity: 0, x: -35 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7 }}
        >

          <div className="faq-label">
            <span className="faq-label-icon">
              <MessageCircle size={23} fill="currentColor" />
            </span>
            <span>FAQ</span>
          </div>

          <h2>
            Frequently Asked
            <span>Questions</span>
          </h2>

          <div className="faq-heading-line" />

          <p className="faq-description">
            Find answers to common questions about orthopaedic
            treatments, consultations and appointments with
            Dr. Nataraj.
          </p>

          <a href="/contact" className="faq-appointment-button">
            <CalendarDays size={25} />

            <span>Book an Appointment</span>

            <span className="faq-button-arrow">
              <ArrowRight size={22} />
            </span>
          </a>

        </motion.div>

        {/* RIGHT ACCORDION */}

        <motion.div
          className="faq-list"
          initial={{ opacity: 0, x: 35 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.7 }}
        >

          {faqItems.map((item, index) => {
            const isOpen = activeIndex === index;

            return (
              <motion.article
                className={`faq-item ${isOpen ? "active" : ""}`}
                key={item.id}
                layout
              >

                <button
                  type="button"
                  className="faq-question"
                  onClick={() => toggleFAQ(index)}
                  aria-expanded={isOpen}
                  aria-controls={`faq-answer-${item.id}`}
                >

                  <span className="faq-question-icon">
                    <MessageCircle size={27} />
                  </span>

                  <span className="faq-question-text">
                    {item.question}
                  </span>

                  <span className="faq-chevron">
                    <ChevronDown size={24} />
                  </span>

                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      id={`faq-answer-${item.id}`}
                      className="faq-answer-wrapper"
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3 }}
                    >
                      <p className="faq-answer">
                        {item.answer}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>

              </motion.article>
            );
          })}

        </motion.div>

      </div>
    </section>
  );
}
