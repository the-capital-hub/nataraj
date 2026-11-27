
import { motion } from "framer-motion";
import { Play, Video, ArrowRight,  } from "lucide-react";

import "./Videos.css";
import { FaYoutube } from "react-icons/fa6";

const videos = [
  {
    id: "4txuwPm5Rwo",
    number: "01",
    title: "Watch Video One",
    description: "Watch the original video from Dr. Nataraj.",
    url: "https://www.youtube.com/watch?v=4txuwPm5Rwo"
  },
  {
    id: "nPoaF5ghZnQ",
    number: "02",
    title: "Watch Video Two",
    description: "Explore more videos from the original channel.",
    url: "https://www.youtube.com/watch?v=nPoaF5ghZnQ"
  },
  {
    id: "0i4OpmJ4B80",
    number: "03",
    title: "Watch Video Three",
    description: "Learn more through the original video collection.",
    url: "https://www.youtube.com/watch?v=0i4OpmJ4B80"
  }
];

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

export default function Videos() {
  return (
    <section className="videos-section" id="videos">

      <div className="videos-background-shape videos-shape-top" />
      <div className="videos-background-shape videos-shape-bottom" />

      <div className="videos-container">

        {/* SECTION HEADING */}

        <motion.div
          className="videos-heading"
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7 }}
        >
          <div className="videos-label">
            <span className="videos-label-icon">
              <Play size={17} fill="currentColor" />
            </span>

            <span>WATCH AND LEARN</span>
          </div>

          <h2>
            Videos by <span>Dr. Nataraj</span>
          </h2>

          <p>
            Explore videos and learn more about orthopaedic care,
            treatments and patient guidance.
          </p>
        </motion.div>

        {/* VIDEO CARDS */}

        <motion.div
          className="videos-grid"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
          variants={{
            hidden: {},
            visible: {
              transition: {
                staggerChildren: 0.14
              }
            }
          }}
        >
          {videos.map((video) => (
            <motion.a
              key={video.id}
              href={video.url}
              target="_blank"
              rel="noopener noreferrer"
              className="video-card"
              variants={cardVariants}
              whileHover={{ y: -7 }}
              aria-label={`Open original YouTube video ${video.number}`}
            >
              {/* THUMBNAIL */}

              <div className="video-thumbnail">

                <img
                  src={`https://img.youtube.com/vi/${video.id}/hqdefault.jpg`}
                  alt={`YouTube video ${video.number}`}
                  loading="lazy"
                />

                <div className="video-thumbnail-overlay" />

                <span className="video-card-number">
                  {video.number}
                </span>

                <span className="video-play-button">
                  <Play size={29} fill="currentColor" />
                </span>

              </div>

              {/* CARD CONTENT */}

              <div className="video-card-content">

                <span className="video-card-category">
                  <Video size={17} />
                  VIDEO
                </span>

                <h3>{video.title}</h3>

                <p>{video.description}</p>

                <span className="video-watch-link">
                  Watch on YouTube
                  <ArrowRight size={19} />
                </span>

              </div>

            </motion.a>
          ))}
        </motion.div>

        {/* CHANNEL BUTTON */}

        <motion.div
          className="videos-footer"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <a
            href="https://www.youtube.com/channel/UChKPq49uHAvL5nkmAXSSqDA"
            target="_blank"
            rel="noopener noreferrer"
            className="videos-channel-button"
          >
            <FaYoutube size={25} />

            <span>Explore YouTube Channel</span>

            <ArrowRight size={22} />
          </a>
        </motion.div>

      </div>
    </section>
  );
}
