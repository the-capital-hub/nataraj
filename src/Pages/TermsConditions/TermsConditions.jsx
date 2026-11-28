
import React from "react";
import { Link } from "react-router-dom";
import {
  Scale,
  FileText,
  Laptop,
  Cross,
  Users,
  CalendarDays,
  Stethoscope,
  ShieldCheck,
  Copyright,
  ExternalLink,
  AlertTriangle,
  RefreshCw,
  Mail,
  MessageCircle,
  Phone,
  Home,
} from "lucide-react";



import "./TermsConditions.css";

const termsData = [
  {
    title: "Introduction",
    icon: FileText,
    color: "blue",
    content:
      "This website is owned and managed for Dr. Nataraj H.M., Orthopaedic and Sports Surgeon. By using this website, you agree to these Terms and Conditions.",
  },
  {
    title: "Website Usage",
    icon: Laptop,
    color: "green",
    content:
      "The content on this website is provided for general information and educational purposes only. You may browse, read and share the content for personal, non commercial use.",
  },
  {
    title: "Medical Disclaimer",
    icon: Cross,
    color: "blue",
    content:
      "The information on this website is not a substitute for professional medical advice, diagnosis or treatment. Always consult Dr. Nataraj H.M. or a qualified healthcare professional for your specific condition.",
  },
  {
    title: "No Doctor Patient Relationship",
    icon: Users,
    color: "green",
    content:
      "Using this website or its content does not create a doctor patient relationship. A formal consultation is required to establish a doctor patient relationship.",
  },
  {
    title: "Appointment Requests",
    icon: CalendarDays,
    color: "blue",
    content:
      "You can request an appointment through the website forms, phone or WhatsApp. Submitting a request does not guarantee an appointment. Confirmation will be provided by our team based on availability.",
  },
  {
    title: "Consultation and Treatment",
    icon: Stethoscope,
    color: "green",
    content:
      "Any medical advice, procedure or treatment will be provided only after a proper consultation, clinical evaluation and as per professional medical judgment.",
  },
  {
    title: "User Responsibilities",
    icon: ShieldCheck,
    color: "blue",
    content:
      "You agree to provide accurate, complete and up to date information when using our forms or contacting our clinic. You are responsible for maintaining the confidentiality of your own communications.",
  },
  {
    title: "Intellectual Property",
    icon: Copyright,
    color: "green",
    content:
      "All content on this website, including text, images, logos, graphics and design, is owned by the website owner or used with permission. It may not be copied, reproduced or used without prior consent.",
  },
  {
    title: "Third Party Links",
    icon: ExternalLink,
    color: "blue",
    content:
      "This website may contain links to third party websites, such as hospitals, maps or external resources. We are not responsible for the content, policies or practices of these external websites.",
  },
  {
    title: "Limitation of Liability",
    icon: AlertTriangle,
    color: "green",
    content:
      "While we make every effort to keep the information accurate and up to date, we do not guarantee its completeness or reliability. To the extent permitted by applicable law, we are not liable for losses arising from the use of this website.",
  },
  {
    title: "Changes to Terms",
    icon: RefreshCw,
    color: "blue",
    content:
      "We may update or modify these Terms and Conditions from time to time. The latest version will always be available on this page.",
  },
  {
    title: "Contact Information",
    icon: Mail,
    color: "green",
    content:
      "If you have any questions about these Terms and Conditions, you can contact us through our phone number or appointment form on the website.",
  },
];

const TermsConditions = () => {
  return (
    <>


      <main className="terms-page">
        {/* Hero Section */}
        <section className="terms-hero">
          <div className="terms-hero-overlay" />

          <div className="terms-container terms-hero-content">
            <div className="terms-label">
              <Scale size={17} />
              <span>LEGAL INFORMATION</span>
            </div>

            <h1>
              Terms & <span>Conditions</span>
            </h1>

            <div className="terms-title-line" />

            <p>
              Please read these Terms and Conditions carefully
              before using our website.
            </p>
          </div>

          <div className="terms-hero-icon">
            <Scale size={100} strokeWidth={1.3} />
          </div>
        </section>

        {/* Breadcrumb */}
        <div className="terms-container">
          <div className="terms-breadcrumb">
            <Link to="/">
              <Home size={17} />
              <span>Home</span>
            </Link>

            <span className="terms-breadcrumb-arrow">›</span>

            <span className="terms-breadcrumb-current">
              Terms & Conditions
            </span>
          </div>
        </div>

        {/* Main Content */}
        <section className="terms-container terms-content-section">
          <div className="terms-content-layout">

            {/* Sidebar Visual */}
            <aside className="terms-side-visual">
              <div className="terms-side-top">
                <Scale size={85} strokeWidth={1.3} />
              </div>

              <div className="terms-side-bottom">
                <ShieldCheck size={90} strokeWidth={1.3} />

                <h3>Clear Terms</h3>

                <p>
                  Transparency and trust are important in every interaction.
                </p>
              </div>
            </aside>

            {/* Main Policy */}
            <div className="terms-main-content">
              <div className="terms-intro">
                <span className="terms-small-label">
                  IMPORTANT INFORMATION
                </span>

                <h2>Terms & Conditions</h2>

                <div className="terms-green-line" />

                <p>
                  These Terms and Conditions govern your use of this
                  website. By accessing or using this website, you
                  agree to be bound by these terms.
                </p>
              </div>

              <div className="terms-sections">
                {termsData.map((item, index) => {
                  const Icon = item.icon;

                  return (
                    <article className="terms-card" key={item.title}>
                      <div
                        className={`terms-card-icon ${item.color}`}
                      >
                        <Icon size={32} strokeWidth={1.9} />
                      </div>

                      <div className="terms-card-content">
                        <h3>
                          {index + 1}. {item.title}
                        </h3>

                        <p>{item.content}</p>
                      </div>
                    </article>
                  );
                })}
              </div>
            </div>
          </div>
        </section>

        {/* Contact CTA */}
        <section className="terms-container terms-contact-section">
          <div className="terms-contact-card">
            <div className="terms-contact-icon">
              <MessageCircle size={42} />
            </div>

            <div className="terms-contact-text">
              <h2>
                Have a Question about these <span>Terms?</span>
              </h2>

              <p>
                If you need any clarification regarding these Terms
                and Conditions, please feel free to contact us.
              </p>
            </div>

            <div className="terms-contact-details">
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

export default TermsConditions;
