
import React, { useEffect, useState } from "react";
import {
  Play,
  X,
  Home,
  ChevronRight,
  CalendarDays,
  ArrowRight,
  
  Video as VideoIcon,
  CirclePlay,
} from "lucide-react";

import "./Videos.css";
import { FaInstagram, FaYoutube } from "react-icons/fa6";

const videoData = [
  {
    id: "instagram-reel",
    type: "instagram",
    label: "Instagram Reel",
    url: "https://www.instagram.com/reel/DXrknmqDBBy/embed/",
  },
  {
    id: "ep601n5DXeg",
    type: "youtube",
  },
  {
    id: "GFgcUSwVnYY",
    type: "youtube",
  },
  {
    id: "DcOKF7iu21U",
    type: "youtube",
  },
  {
    id: "T-ZM57uRACM",
    type: "youtube",
  },
  {
    id: "98xMX_bf66A",
    type: "youtube",
  },
  {
    id: "LQZy-GKZ8GY",
    type: "youtube",
  },
  {
    id: "m0Ac4B-4GdE",
    type: "youtube",
  },
  {
    id: "Ie5ryo3VdB8",
    type: "youtube",
  },
  {
    id: "nataraj-mp4",
    type: "mp4",
    label: "Clinic Video",
    url: "https://www.kneeandshoulder.net/videos/nataraj.mp4",
  },
  {
    id: "Ns8BVM1T98E",
    type: "youtube",
  },
  {
    id: "nPoaF5ghZnQ",
    type: "youtube",
  },
  {
    id: "yjXpx1MuP94",
    type: "youtube",
  },
  {
    id: "4ahcVQ2Py-I",
    type: "youtube",
  },
  {
    id: "Dg5J70FcJls",
    type: "youtube",
  },
  {
    id: "0i4OpmJ4B80",
    type: "youtube",
  },
  {
    id: "hDY9sgMz9qU",
    type: "youtube",
  },
  {
    id: "4txuwPm5Rwo",
    type: "youtube",
  },
  {
    id: "8k0KMjMUqAs",
    type: "youtube",
  },
  {
    id: "OPK5bJsRcMk",
    type: "youtube",
  },
  {
    id: "4h1qw5BN82M",
    type: "youtube",
  },
  {
    id: "VOS4S63anRE",
    type: "youtube",
  },
];

function getThumbnail(video) {
  if (video.type === "youtube") {
    return `https://img.youtube.com/vi/${video.id}/hqdefault.jpg`;
  }

  return null;
}

function getVideoNumber(index) {
  return String(index + 1).padStart(2, "0");
}

function VideoPlayer({ video, onClose }) {
  useEffect(() => {
    const handleEscape = (event) => {
      if (event.key === "Escape") {
        onClose();
      }
    };

    document.addEventListener("keydown", handleEscape);
    document.body.style.overflow = "hidden";

    return () => {
      document.removeEventListener("keydown", handleEscape);
      document.body.style.overflow = "";
    };
  }, [onClose]);

  if (!video) return null;

  return (
    <div
      className="video-modal"
      onClick={onClose}
      role="presentation"
    >
      <div
        className="video-modal__content"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="video-modal__header">
          <div>
            <CirclePlay size={20} />
            <span>Video Gallery</span>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close video"
          >
            <X size={24} />
          </button>
        </div>

        <div className="video-modal__player">
          {video.type === "youtube" && (
            <iframe
              src={`https://www.youtube.com/embed/${video.id}?autoplay=1&rel=0`}
              title="Orthopaedic video"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              allowFullScreen
            />
          )}

          {video.type === "instagram" && (
            <iframe
              src={`${video.url}?autoplay=1`}
              title="Instagram Reel"
              allow="autoplay; encrypted-media; picture-in-picture"
              allowFullScreen
            />
          )}

          {video.type === "mp4" && (
            <video
              src={video.url}
              controls
              autoPlay
              playsInline
            >
              Your browser does not support video playback.
            </video>
          )}
        </div>
      </div>
    </div>
  );
}

export default function Videos() {
  const [selectedVideo, setSelectedVideo] = useState(null);

  return (
    <main className="videos-page">

      {/* HERO SECTION */}
      <section className="videos-hero">
        <div className="videos-hero__visual">
          <img
            src="/images/faqs/video-hero.png"
            alt="Orthopaedic video recording setup"
          />
        </div>

        <div className="videos-hero__overlay" />

        <div className="videos-hero__inner">
          <span className="videos-eyebrow">
            <Play size={15} fill="currentColor" />
            Video Library
          </span>

          <h1>
            Video
            <span>Library</span>
          </h1>

          <p>
            Watch educational videos on knee, shoulder,
            sports injuries, treatments and recovery,
            by Dr. Nataraj H M.
          </p>
        </div>

        <div className="videos-hero__curve" />
      </section>

      <div className="videos-container">

        {/* BREADCRUMB */}
        <div className="videos-breadcrumb">
          <div className="videos-breadcrumb__left">
            <Home size={17} />

            <a href="/">Home</a>

            <ChevronRight size={15} />

            <span>Videos</span>
          </div>

          <span className="videos-breadcrumb__badge">
            <CirclePlay size={16} />
            Educational Videos
          </span>
        </div>

        {/* VIDEO GALLERY */}
        <section className="videos-gallery">

          <div className="videos-section-heading">
            <span />
            <h2>Video Gallery</h2>
            <span />
          </div>

          <div className="videos-gallery__info">
            <p>
              Explore our video collection.
            </p>

            <span>
              {videoData.length} Videos
            </span>
          </div>

          <div className="videos-grid">
            {videoData.map((video, index) => (
              <button
                type="button"
                className={`video-card ${
                  video.type === "instagram"
                    ? "video-card--instagram"
                    : ""
                } ${
                  video.type === "mp4"
                    ? "video-card--mp4"
                    : ""
                }`}
                key={video.id}
                onClick={() => setSelectedVideo(video)}
                aria-label={`Play video ${getVideoNumber(index)}`}
              >
                <div className="video-card__thumbnail">

                  {video.type === "youtube" && (
                    <img
                      src={getThumbnail(video)}
                      alt={`Video ${getVideoNumber(index)}`}
                      loading="lazy"
                    />
                  )}

                  {video.type === "instagram" && (
                    <div className="video-card__placeholder video-card__placeholder--instagram">
                      <FaInstagram size={45} />
                      <span>Instagram Reel</span>
                    </div>
                  )}

                  {video.type === "mp4" && (
                    <div className="video-card__placeholder video-card__placeholder--mp4">
                      <VideoIcon size={45} />
                      <span>Clinic Video</span>
                    </div>
                  )}

                  <span className="video-card__play">
                    <Play size={23} fill="currentColor" />
                  </span>

                  <span className="video-card__number">
                    {getVideoNumber(index)}
                  </span>
                </div>

                <div className="video-card__footer">
                  {video.type === "youtube" && (
                    <>
                      <FaYoutube
                        size={19}
                        className="video-youtube-icon"
                      />
                      <span>YouTube</span>
                    </>
                  )}

                  {video.type === "instagram" && (
                    <>
                      <FaInstagram
                        size={18}
                        className="video-instagram-icon"
                      />
                      <span>Instagram Reel</span>
                    </>
                  )}

                  {video.type === "mp4" && (
                    <>
                      <VideoIcon
                        size={18}
                        className="video-mp4-icon"
                      />
                      <span>MP4 Video</span>
                    </>
                  )}

                  <span className="video-card__watch">
                    Watch
                    <ArrowRight size={14} />
                  </span>
                </div>
              </button>
            ))}
          </div>

        </section>

        {/* APPOINTMENT CTA */}
        <section className="videos-cta">

          <div className="videos-cta__icon">
            <CalendarDays size={34} />
          </div>

          <div className="videos-cta__content">
            <h2>
              Need expert advice for your knee or shoulder problem?
            </h2>

            <p>
              Book a consultation with Dr. Nataraj H M
              and discuss your treatment options.
            </p>
          </div>

          <a href="/appointment">
            Book an Appointment
            <ArrowRight size={19} />
          </a>

        </section>

      </div>

      {/* VIDEO MODAL */}
      {selectedVideo && (
        <VideoPlayer
          video={selectedVideo}
          onClose={() => setSelectedVideo(null)}
        />
      )}

    </main>
  );
}
