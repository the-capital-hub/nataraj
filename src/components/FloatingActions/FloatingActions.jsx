
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUp } from "lucide-react";
import { FaWhatsapp } from "react-icons/fa6";

import "./FloatingActions.css";

const WHATSAPP_NUMBER = "91XXXXXXXXXX";

const FloatingActions = () => {
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setShowTop(window.scrollY > 350);
    };

    handleScroll();

    window.addEventListener("scroll", handleScroll, {
      passive: true
    });

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  const handleBackToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });
  };

  const whatsappMessage = encodeURIComponent(
    "Hello Dr. Nataraj H.M. I would like to enquire about an appointment."
  );

  const whatsappURL = `https://wa.me/${WHATSAPP_NUMBER}?text=${whatsappMessage}`;

  return (
    <div className="floating-actions">

      {/* WhatsApp Button */}

      <motion.a
        href={whatsappURL}
        target="_blank"
        rel="noopener noreferrer"
        className="floating-whatsapp"
        aria-label="Chat on WhatsApp"
        initial={{ opacity: 0, scale: 0.7 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{
          duration: 0.5,
          ease: "easeOut"
        }}
      >
        <span className="whatsapp-tooltip">
          <strong>Chat on WhatsApp</strong>
          <small>Appointment Enquiry</small>
        </span>

        <span className="whatsapp-icon">
          <FaWhatsapp />
        </span>
      </motion.a>

      {/* Back To Top Button */}

      <AnimatePresence>
        {showTop && (
          <motion.button
            type="button"
            className="floating-back-top"
            onClick={handleBackToTop}
            aria-label="Back to top"
            initial={{ opacity: 0, y: 20, scale: 0.8 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.8 }}
            transition={{
              duration: 0.35,
              ease: "easeOut"
            }}
          >
            <ArrowUp size={25} strokeWidth={2.5} />
            <span className="back-top-tooltip">
              Back to Top
            </span>
          </motion.button>
        )}
      </AnimatePresence>

    </div>
  );
};

export default FloatingActions;
