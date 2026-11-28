
import React, { useMemo, useState } from "react";
import {
  CircleHelp,
  Home,
  ChevronDown,
  Plus,
  Minus,
  Grid2X2,
  CalendarDays,
  Headset,
  Phone,
  ArrowRight,
  Search,
} from "lucide-react";

import "./FAQs.css";

const faqData = [
  {
    question: "What types of orthopedic problems does the clinic treat?",
    answer:
      "The clinic provides care for knee, shoulder, elbow, sports injuries, fractures, ligament problems, arthritis, and joint-related conditions.",
    keyword: "Orthopedic treatment",
  },
  {
    question: "Do I always need surgery for knee or shoulder pain?",
    answer:
      "No. Depending on the condition, treatment may include medicines, physiotherapy, activity changes, or joint-preserving approaches before surgery is considered.",
    keyword: "Non-surgical orthopedic treatment",
  },
  {
    question: "How do I know which treatment is right for my condition?",
    answer:
      "The doctor evaluates your symptoms, examination findings, and required investigations before recommending a suitable treatment plan.",
    keyword: "Orthopedic consultation",
  },
  {
    question: "Can I get a second opinion before having surgery?",
    answer:
      "A",
    keyword: "surgical second opinion",
    afterKeyword:
      " can help you understand your diagnosis, treatment choices, and whether surgery is appropriate.",
  },
  {
    question: "Do I need an MRI or X-ray before my consultation?",
    answer:
      "Not always. The doctor will decide which investigations are necessary based on your symptoms and clinical examination.",
    keyword: "Orthopedic diagnosis",
  },
  {
    question: "Does the clinic treat sports-related injuries?",
    answer:
      "Yes. The clinic provides treatment for sports injuries and ligament-related problems involving the knee and shoulder.",
    keyword: "Sports injury treatment",
  },
  {
    question: "Are minimally invasive procedures available?",
    answer:
      "Yes. The clinic provides minimally invasive procedures, including arthroscopic surgeries for selected knee, shoulder, and elbow conditions.",
    keyword: "Minimally invasive orthopedic surgery",
  },
  {
    question: "Can joint problems be treated without replacing the joint?",
    answer:
      "In suitable patients, joint-preservation procedures may help manage certain conditions and potentially delay or prevent joint replacement.",
    keyword: "Joint preservation treatment",
  },
  {
    question: "When should I see a knee or shoulder specialist?",
    answer:
      "You should consider a specialist consultation when persistent pain, stiffness, instability, reduced movement, or an injury is affecting your daily activities.",
    keyword: "Knee and shoulder specialist",
  },
  {
    question: "How can I book a consultation in Bangalore?",
    answer:
      "You can contact the clinic and request an appointment to discuss your knee, shoulder, sports injury, fracture, or other orthopedic concern.",
    keyword: "Orthopedic doctor in Bangalore",
  },
];

export default function FAQs() {
  const [openIndex, setOpenIndex] = useState(0);
  const [search, setSearch] = useState("");

  const filteredFAQs = useMemo(() => {
    const query = search.trim().toLowerCase();

    return faqData.filter((faq) => {
      return (
        faq.question.toLowerCase().includes(query) ||
        faq.answer.toLowerCase().includes(query) ||
        faq.keyword.toLowerCase().includes(query) ||
        (faq.afterKeyword || "").toLowerCase().includes(query)
      );
    });
  }, [search]);

  return (
    <main className="faqs-page">

      {/* HERO SECTION */}
      <section className="faqs-hero">
        <div className="faqs-hero__visual">
          <img
            src="/images/faqs/faqs-hero.png"
            alt="Orthopaedic doctor explaining a knee joint model"
          />
        </div>

        <div className="faqs-hero__overlay" />

        <div className="faqs-hero__inner">
          <span className="faqs-eyebrow">
            <CircleHelp size={16} />
            FAQs
          </span>

          <h1>
            Frequently Asked
            <span>Questions</span>
          </h1>

          <p>
            Find answers to common questions about
            orthopaedic conditions, treatments and consultations.
          </p>
        </div>

        <div className="faqs-hero__curve" />
      </section>

      <div className="faqs-container">

        {/* BREADCRUMB */}
        <div className="faqs-breadcrumb">
          <div className="faqs-breadcrumb__left">
            <Home size={17} />
            <a href="/">Home</a>
            <span>›</span>
            <span>FAQs</span>
          </div>

          <span className="faqs-breadcrumb__badge">
            <CircleHelp size={15} />
            Common Questions
          </span>
        </div>

        {/* FAQ SECTION */}
        <section className="faqs-layout">

          {/* SIDEBAR */}
          <aside className="faqs-sidebar">
            <div className="faqs-help-card">
              <div className="faqs-help-card__top">
                <Headset size={35} />
                <h3>Still have a question?</h3>
              </div>

              <p>
                Our team is here to help you with your
                orthopaedic consultation and appointment queries.
              </p>

              <a
                href="/contact"
                className="faqs-contact-button"
              >
                <Phone size={16} />
                Contact the Clinic
              </a>

              <a
                href="/appointment"
                className="faqs-book-link"
              >
                <CalendarDays size={17} />
                Book an Appointment
                <ArrowRight size={16} />
              </a>
            </div>
          </aside>

          {/* FAQ CONTENT */}
          <div className="faqs-content">

            <div className="faqs-content__heading">
              <span className="faqs-section-kicker">
                DR. NATARAJ H.M. | ORTHOPAEDIC &amp; SPORTS SURGEON
              </span>

              <h2>Frequently Asked Questions</h2>

              <p>
                Explore answers to common questions about
                orthopaedic problems, treatment options,
                sports injuries and consultations.
              </p>
            </div>

            {/* SEARCH */}
            <div className="faqs-search">
              <Search size={18} />

              <input
                type="search"
                value={search}
                onChange={(event) => {
                  setSearch(event.target.value);
                  setOpenIndex(0);
                }}
                placeholder="Search your question..."
                aria-label="Search FAQs"
              />

              {search && (
                <button
                  type="button"
                  onClick={() => {
                    setSearch("");
                    setOpenIndex(0);
                  }}
                  aria-label="Clear search"
                >
                  ×
                </button>
              )}
            </div>

            {/* FAQ ACCORDION */}
            <div className="faqs-accordion">
              {filteredFAQs.length > 0 ? (
                filteredFAQs.map((faq, index) => {
                  const isOpen = openIndex === index;

                  return (
                    <article
                      className={`faq-item ${isOpen ? "open" : ""}`}
                      key={faq.question}
                    >
                      <button
                        type="button"
                        className="faq-question"
                        onClick={() =>
                          setOpenIndex(isOpen ? -1 : index)
                        }
                        aria-expanded={isOpen}
                      >
                        <span className="faq-toggle">
                          {isOpen ? (
                            <Minus size={19} />
                          ) : (
                            <Plus size={19} />
                          )}
                        </span>

                        <span className="faq-question-text">
                          {faq.question}
                        </span>

                        <ChevronDown
                          className="faq-chevron"
                          size={18}
                        />
                      </button>

                      {isOpen && (
                        <div className="faq-answer">
                          <p>
                            {faq.answer}
                            {faq.afterKeyword !== undefined ? (
                              <>
                                <strong>{faq.keyword}</strong>
                                {faq.afterKeyword}
                              </>
                            ) : (
                              <>
                                {" "}
                                <strong>{faq.keyword}</strong>
                              </>
                            )}
                          </p>
                        </div>
                      )}
                    </article>
                  );
                })
              ) : (
                <div className="faqs-empty">
                  <CircleHelp size={32} />

                  <h3>No questions found</h3>

                  <p>
                    Try searching with another keyword.
                  </p>

                  <button
                    type="button"
                    onClick={() => {
                      setSearch("");
                      setOpenIndex(0);
                    }}
                  >
                    Clear Search
                  </button>
                </div>
              )}
            </div>

          </div>
        </section>

        {/* APPOINTMENT CTA */}
        <section className="faqs-cta">
          <div className="faqs-cta__icon">
            <CalendarDays size={35} />
          </div>

          <div className="faqs-cta__content">
            <h2>
              Need expert advice for your joint problem?
            </h2>

            <p>
              Book a consultation with Dr. Nataraj H.M.
              to discuss your orthopaedic concerns.
            </p>
          </div>

          <a href="/appointment">
            Book an Appointment
            <ArrowRight size={19} />
          </a>
        </section>

        {/* DISCLAIMER */}
        <p className="faqs-disclaimer">
          <CircleHelp size={15} />
          Information on this page is for general awareness
          and does not replace professional medical advice.
        </p>

      </div>
    </main>
  );
}
