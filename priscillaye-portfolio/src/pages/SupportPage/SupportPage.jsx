import React from "react";
import { Link } from "react-router-dom";
import "./SupportPage.scss";

const SupportPage = () => {
  return (
    <div className="support-page">
      <div className="support-content">
        <Link to="/" className="support-back">
          &larr; Back to Home
        </Link>

        <h1>Support</h1>
        <p className="support-subtitle">Those Who 24</p>

        <h2>Frequently Asked Questions</h2>

        <div className="faq-item">
          <p className="faq-question">How do I get started?</p>
          <p className="faq-answer">
            Simply download Those Who 24 from the App Store and launch it. The
            game will guide you through the basics as you play.
          </p>
        </div>

        <div className="faq-item">
          <p className="faq-question">
            How do I connect to Game Center?
          </p>
          <p className="faq-answer">
            Make sure you are signed in to Game Center in your device's Settings.
            The app will automatically connect and sync your leaderboard progress
            and achievements.
          </p>
        </div>

        <div className="faq-item">
          <p className="faq-question">
            The app is crashing or not loading. What should I do?
          </p>
          <p className="faq-answer">
            Try closing the app completely and reopening it. If the issue
            persists, make sure your device is running the latest version of iOS
            and that the app is up to date. Restarting your device can also help.
          </p>
        </div>

        <div className="faq-item">
          <p className="faq-question">Is my data collected?</p>
          <p className="faq-answer">
            No. Those Who 24 does not collect any personal data. You can read our
            full{" "}
            <Link to="/thosewho24privacypolicy">Privacy Policy</Link> for more
            details.
          </p>
        </div>

        <h2>Contact Us</h2>
        <p>
          If your question isn't answered above, or you're experiencing an issue
          not listed here, feel free to reach out. We're happy to help.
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

export default SupportPage;
