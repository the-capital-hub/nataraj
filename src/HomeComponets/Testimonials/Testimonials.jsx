
import { motion } from "framer-motion";
import {
  MessageCircle,
  Quote,
  ChevronLeft,
  ChevronRight,
  UserRound
} from "lucide-react";

import { useState } from "react";
import "./Testimonials.css";


const testimonials = [
  {
    id: 1,
    name: "Kameshwar Sinha",
    treatment: "Knee Replacement",
    title: "I Am Happy With Doctor Friendliness",
    review:
      "Dr. Nataraj, you are awesome human being. I have met so many doctors in as of now, you are among the one who cares for their patients more than everything. Somebody has well said for you, your hand is miracle for knee replacement surgery. I have a great example of my mom while her Knee replacement done by you. Thanks for everything ! Regards, Kunal",
    image: null,
    rating: null
  },
  {
    id: 2,
    name: "Bhagyalakshmi S",
    treatment: "Knee Pain Treatment",
    title: "I Am Happy With Doctor Friendliness",
    review:
      "As my mom, Bhagyalakshmi S aged about 54 years was suffering from knee pain from the past 3 years. We have taken treatment in different local hospitals as well as different city hospitals but no fruitful treatment was given. One of my friends suggested Dr Nataraj, a knee specialist in Bangalore. We have consulted him and as per his guidance.",
    image: null,
    rating: null
  },
  {
    id: 3,
    name: "Mr. David Wilson",
    treatment: "Sports Injury",
    title: "I Am Happy With Doctor Friendliness",
    review:
      "I injured my knee while playing basketball. I met a famous doctor in a big hospital who took an MRI scan and said I have torn my MCL ligament of knee and it requires surgery immediately. Since I wanted a second opinion regarding the surgery, I met Dr Nataraj who is an orthopaedic doctor as well as sports medicine specialist.",
    image: null,
    rating: null
  },
  {
    id: 4,
    name: "Shoeb Khan",
    treatment: "Arthroscopic Meniscus Surgery",
    title: "I Am Happy With Doctor Friendliness",
    review:
      "I visited Dr. Nataraj for knee pain and he suggested me for Arthroscopic Meniscus Surgery and I undergone for the same and had a flawless experience. He is truly amazing and cares for his patients. You can blindly trust him and he never suggest unnecessary medicine's, test and other things. Would definitely recommend him to my friend's and relative's in future if required.",
    image: null,
    rating: null
  }
];


const cardVariants = {
  hidden: {
    opacity: 0,
    y: 30
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      ease: "easeOut"
    }
  }
};

export default function Testimonials() {
  const [activeIndex, setActiveIndex] = useState(0);

  const visibleTestimonials = [
    testimonials[activeIndex % testimonials.length],
    testimonials[(activeIndex + 1) % testimonials.length],
    testimonials[(activeIndex + 2) % testimonials.length]
  ];

  const previousSlide = () => {
    setActiveIndex((current) =>
      (current - 1 + testimonials.length) % testimonials.length
    );
  };

  const nextSlide = () => {
    setActiveIndex((current) =>
      (current + 1) % testimonials.length
    );
  };

  return (
    <section className="testimonials-section" id="testimonials">

      <div className="testimonials-decoration testimonials-top-decoration" />
      <div className="testimonials-decoration testimonials-bottom-decoration" />

      <div className="testimonials-container">

        {/* SECTION HEADING */}

        <motion.div
          className="testimonials-heading"
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <div className="testimonials-label">
            <span className="testimonials-label-icon">
              <MessageCircle size={22} />
            </span>
            <span>PATIENT TESTIMONIALS</span>
          </div>

          <h2>
            Patient <span>Stories</span>
          </h2>

          <div className="testimonials-heading-line" />

          <p>
            Real experiences from patients who trusted us for
            their orthopaedic care.
          </p>
        </motion.div>

        {/* TESTIMONIAL CARDS */}

        <motion.div
          className="testimonials-grid"
          initial="hidden"
          whileInView="visible"
          variants={{
            hidden: {},
            visible: {
              transition: {
                staggerChildren: 0.13
              }
            }
          }}
          viewport={{ once: true, amount: 0.15 }}
        >
          {visibleTestimonials.map((item) => (
            <motion.article
              className="testimonial-card"
              key={item.id}
              variants={cardVariants}
            >
              <div className="testimonial-card-top">
                <div className="testimonial-quote-icon">
                  <Quote size={36} fill="currentColor" />
                </div>

                {item.rating && (
                  <div
                    className="testimonial-rating"
                    aria-label={`${item.rating} out of 5 stars`}
                  >
                    {"★".repeat(item.rating)}
                  </div>
                )}
              </div>

              <p className="testimonial-review">
                {item.review}
              </p>

              <div className="testimonial-person">
                <div className="testimonial-avatar">
                  {item.image ? (
                    <img src={item.image} alt={item.name} />
                  ) : (
                    <UserRound size={35} />
                  )}
                </div>

                <div className="testimonial-person-info">
                  <h3>{item.name}</h3>
                  <span>{item.treatment}</span>
                </div>
              </div>

            </motion.article>
          ))}
        </motion.div>

        {/* SLIDER CONTROLS */}

        <div className="testimonials-controls">

          <button
            type="button"
            className="testimonial-nav-button"
            onClick={previousSlide}
            aria-label="Previous testimonials"
          >
            <ChevronLeft size={23} />
          </button>

          <div className="testimonial-dots">
            {testimonials.map((item, index) => (
              <button
                key={item.id}
                type="button"
                className={`testimonial-dot ${
                  activeIndex === index ? "active" : ""
                }`}
                onClick={() => setActiveIndex(index)}
                aria-label={`Show testimonial group ${index + 1}`}
                aria-current={activeIndex === index ? "true" : undefined}
              />
            ))}
          </div>

          <button
            type="button"
            className="testimonial-nav-button"
            onClick={nextSlide}
            aria-label="Next testimonials"
          >
            <ChevronRight size={23} />
          </button>

        </div>

      </div>
    </section>
  );
}
