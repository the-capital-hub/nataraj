
import React from "react";
import { Link } from "react-router-dom";
import {
  ShieldCheck,
  FileText,
  Users,
  Settings,
  CalendarDays,
  MessageCircle,
  ChartNoAxesCombined,
  LockKeyhole,
  UserRoundCheck,
  ExternalLink,
  RefreshCw,
  Home,
  Phone,
  Mail,
} from "lucide-react";

import "./PrivacyPolicy.css";

// Existing project Navbar and Footer imports


const policySections = [
  {
    title: "Introduction",
    icon: FileText,
    color: "blue",
    content:
      "This website is for informational and appointment purposes for Dr. Nataraj H.M., Orthopaedic and Sports Surgeon. We are committed to safeguarding your personal information and respecting your privacy.",
  },
  {
    title: "Information We Collect",
    icon: Users,
    color: "green",
    content:
      "We may collect information that you provide voluntarily, such as your name, phone number, email address, appointment details and message or health concern when you use our forms.",
  },
  {
    title: "How We Use Your Information",
    icon: Settings,
    color: "blue",
    content:
      "The information we collect is used to respond to your queries, manage appointment requests, provide relevant information about our services and improve your overall website experience.",
  },
  {
    title: "Appointment and Contact Forms",
    icon: CalendarDays,
    color: "green",
    content:
      "When you submit an appointment or contact form, we collect the details you provide to get in touch with you, confirm availability and assist with your consultation.",
  },
  {
    title: "WhatsApp Communication",
    icon: MessageCircle,
    color: "blue",
    content:
      "If you choose to continue the conversation on WhatsApp, information such as your name, mobile number and appointment details may be shared through WhatsApp to facilitate communication.",
  },
  {
    title: "Cookies and Website Analytics",
    icon: ChartNoAxesCombined,
    color: "green",
    content:
      "Our website may use cookies and analytics tools to understand how visitors use the site, improve performance and enhance your browsing experience. You can manage or disable cookies in your browser settings.",
  },
  {
    title: "Data Sharing and Security",
    icon: ShieldCheck,
    color: "blue",
    content:
      "We do not sell or rent your personal information. Your data may be shared with trusted service providers, such as website hosting or form tools, when necessary to operate the website.",
  },
  {
    title: "Your Privacy Rights",
    icon: UserRoundCheck,
    color: "green",
    content:
      "You may request access to, correction of or deletion of your personal information, subject to applicable legal requirements. You can contact us for privacy related concerns.",
  },
  {
    title: "Third Party Links",
    icon: ExternalLink,
    color: "blue",
    content:
      "Our website may contain links to third party websites, such as Google Maps or external resources. We are not responsible for the privacy practices or content of those websites.",
  },
  {
    title: "Policy Updates",
    icon: RefreshCw,
    color: "green",
    content:
      "We may update this Privacy Policy from time to time to reflect changes in our practices or legal requirements. The latest version will be available on this page.",
  },
];

const PrivacyPolicy = () => {
  return (
    <>
      

      <main className="privacy-page">
        {/* Hero Section */}
        <section className="privacy-hero">
          <div className="privacy-hero-overlay" />

          <div className="privacy-container privacy-hero-content">
            <div className="privacy-label">
              <ShieldCheck size={17} />
              <span>LEGAL INFORMATION</span>
            </div>

            <h1>
              Privacy <span>Policy</span>
            </h1>

            <div className="privacy-title-line" />

            <p>
              We value your trust and are committed to protecting
              your personal information.
            </p>
          </div>

          <div className="privacy-hero-shield">
            <ShieldCheck size={112} strokeWidth={1.2} />
          </div>
        </section>

        {/* Breadcrumb */}
        <div className="privacy-container">
          <div className="privacy-breadcrumb">
            <Link to="/">
              <Home size={17} />
              <span>Home</span>
            </Link>

            <span className="breadcrumb-arrow">›</span>
            <span className="breadcrumb-current">Privacy Policy</span>
          </div>
        </div>

        {/* Policy Content */}
        <section className="privacy-container privacy-content-section">
          <div className="privacy-content-layout">

            {/* Side Visual */}
            <aside className="privacy-side-visual">
              <div className="privacy-side-icon">
                <LockKeyhole size={76} strokeWidth={1.3} />
              </div>

              <div className="privacy-side-bottom">
                <ShieldCheck size={90} strokeWidth={1.3} />
                <h3>Your Privacy Matters</h3>
                <p>
                  Your information deserves care, respect and protection.
                </p>
              </div>
            </aside>

            {/* Main Content */}
            <div className="privacy-main-content">
              <div className="privacy-intro">
                <span className="privacy-small-label">
                  YOUR TRUST IS IMPORTANT
                </span>

                <h2>Privacy Policy</h2>
                <div className="privacy-green-line" />

                <p>
                  This Privacy Policy explains how we collect, use,
                  protect and handle your information when you visit
                  our website.
                </p>
              </div>

              <div className="privacy-sections">
                {policySections.map((section, index) => {
                  const Icon = section.icon;

                  return (
                    <article className="privacy-card" key={section.title}>
                      <div
                        className={`privacy-card-icon ${section.color}`}
                      >
                        <Icon size={34} strokeWidth={1.9} />
                      </div>

                      <div className="privacy-card-content">
                        <h3>
                          {index + 1}. {section.title}
                        </h3>

                        <p>{section.content}</p>
                      </div>
                    </article>
                  );
                })}
              </div>
            </div>
          </div>
        </section>

        {/* Contact CTA */}
        <section className="privacy-container privacy-contact-section">
          <div className="privacy-contact-card">
            <div className="privacy-contact-icon">
              <MessageCircle size={42} />
            </div>

            <div className="privacy-contact-text">
              <h2>
                Have a Privacy <span>Question?</span>
              </h2>

              <p>
                If you have any questions about this Privacy Policy
                or how your information is handled, please contact us.
              </p>
            </div>

            <div className="privacy-contact-details">
              <a href="tel:9380443139">
                <Phone size={21} />
                <span>9380443139</span>
              </a>
            </div>
          </div>
        </section>
      </main>

    
    </>
  );
};

export default PrivacyPolicy;
