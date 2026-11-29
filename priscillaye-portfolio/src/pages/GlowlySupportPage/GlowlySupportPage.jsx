import { Link } from "react-router-dom";
import "./GlowlySupportPage.scss";

const GlowlySupportPage = () => {
  return (
    <div className="glowly-support-page">
      <div className="glowly-support-content">
        <Link to="/" className="glowly-support-back">
          &larr; Back to Home
        </Link>

        <h1>Support</h1>
        <p className="glowly-support-subtitle">
          Glowly &mdash; Last updated: November 28, 2026
        </p>
        <p>
          Need help with Glowly? Check the answers below or contact us at{" "}
          <a href="mailto:Priscilla.ye@gmail.com">Priscilla[dot]ye[at]gmail[dot]com</a>.
        </p>

        <h2>Frequently Asked Questions</h2>

        <div className="faq-item">
          <p className="faq-question">How do I create an account or sign in?</p>
          <p className="faq-answer">
            Use your email address and password or Sign in with Apple. You must
            confirm that you are at least 13 to create an account. If you forgot
            your password, use the forgot-password option to receive a reset link
            by email.
          </p>
        </div>

        <div className="faq-item">
          <p className="faq-question">How do I sign out or delete my account?</p>
          <p className="faq-answer">
            Open the Profile tab, then Account. Choose Sign Out to sign out, or
            choose Delete Account and confirm to permanently delete your account
            and the personal data stored with it, including your skin profile and
            product submissions tied to the account. Device-only favorites can
            be removed by signing out, deleting your account, or deleting the app.
          </p>
        </div>

        <div className="faq-item">
          <p className="faq-question">How does scanning work?</p>
          <p className="faq-answer">
            Use the camera or choose a photo to read ingredient text. Camera
            frames and chosen photos are processed on your iPhone, and images
            stay on your device. If a product is missing from the catalog, you
            can submit a product request with the brand name, product name, and
            ingredient text. The request sends that text, not the photo.
          </p>
        </div>

        <div className="faq-item">
          <p className="faq-question">How does Glowly handle my privacy?</p>
          <p className="faq-answer">
            Glowly has no ads and does not track you across other apps or
            websites. Read our <Link to="/glowly/privacy">Privacy Policy</Link>{" "}
            for details about account data, skin profiles, and product submissions.
          </p>
        </div>

        <h2>Contact Us</h2>
        <p>
          If your question isn&apos;t answered above or you need more help, please
          reach out.
        </p>
        <p>
          <a href="mailto:Priscilla.ye@gmail.com">
            Priscilla[dot]ye[at]gmail[dot]com
          </a>
        </p>
      </div>
    </div>
  );
};

export default GlowlySupportPage;
