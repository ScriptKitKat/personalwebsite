import React from "react";
import { Link } from "react-router-dom";
import "./PrivacyPolicyPage.scss";

const PrivacyPolicyPage = () => {
  return (
    <div className="privacy-policy-page">
      <div className="privacy-policy-content">
        <Link to="/" className="privacy-policy-back">
          &larr; Back to Home
        </Link>

        <h1>Privacy Policy</h1>
        <p className="privacy-policy-subtitle">
          Those Who 24 &mdash; Last updated: April 29, 2026
        </p>

        <h2>Overview</h2>
        <p>
          Those Who 24 ("the App") is developed by Priscilla Ye. Your privacy is
          important to us. This Privacy Policy explains how the App handles your
          information.
        </p>

        <h2>Data Collection</h2>
        <p>
          Those Who 24 does <strong>not</strong> collect, store, or transmit any
          personal data. The App does not require you to create an account, and
          no personal information is gathered during your use of the App.
        </p>

        <h2>Third-Party Services</h2>
        <p>
          The App uses <strong>Apple Game Center</strong> for leaderboards and
          achievements. When you use Game Center, Apple may collect and process
          data in accordance with{" "}
          <a
            href="https://www.apple.com/legal/privacy/"
            target="_blank"
            rel="noopener noreferrer"
          >
            Apple's Privacy Policy
          </a>
          . We do not have access to any personal information processed by Game
          Center.
        </p>

        <h2>Analytics &amp; Advertising</h2>
        <p>
          The App does not use any analytics SDKs, tracking tools, or advertising
          networks. No usage data is collected or shared with third parties.
        </p>

        <h2>Children's Privacy</h2>
        <p>
          Since the App does not collect any personal data, it is safe for users
          of all ages. We do not knowingly collect information from children
          under 13.
        </p>

        <h2>Changes to This Policy</h2>
        <p>
          We may update this Privacy Policy from time to time. Any changes will
          be reflected on this page with an updated revision date.
        </p>

        <h2>Contact</h2>
        <p>
          If you have any questions about this Privacy Policy, please contact us
          at{" "}
          <a href="mailto:Priscilla.ye@gmail.com">Priscilla[dot]ye[at]gmail[dot]com</a>.
        </p>
      </div>
    </div>
  );
};

export default PrivacyPolicyPage;
