import { Link } from "react-router-dom";
import "./GlowlyPrivacyPolicyPage.scss";

const GlowlyPrivacyPolicyPage = () => {
  return (
    <div className="glowly-privacy-policy-page">
      <div className="glowly-privacy-policy-content">
        <Link to="/" className="glowly-privacy-policy-back">
          &larr; Back to Home
        </Link>

        <h1>Privacy Policy</h1>
        <p className="glowly-privacy-policy-subtitle">
          Glowly &mdash; Last updated: November 28, 2026
        </p>

        <h2>Overview</h2>
        <p>
          Glowly is a skincare ingredient scanner made by Priscilla Ye. This
          Privacy Policy explains what information we store and how we use it.
          Glowly has no ads and does not track you across other apps or websites.
          We do not sell personal information.
        </p>

        <h2>Account and Skin Profile</h2>
        <p>
          You can create an account with an email address and password or Sign in
          with Apple. We store your email address (or the email Apple shares),
          first name, and skin profile. Your skin profile includes your age range,
          skin type, sensitivity, and any optional skin concerns you provide.
        </p>

        <h2>Scanning and Product Submissions</h2>
        <p>
          Camera frames and chosen photos are processed on your iPhone to read
          ingredient text. They are not uploaded to our servers.
        </p>
        <p>
          If you submit a product that is not in the catalog, we store the text
          you submit: the brand name, product name, and ingredient list. We do not
          upload the photo used to create that list.
        </p>

        <h2>Favorites and Recently Viewed Products</h2>
        <p>
          Favorites and recently viewed products are saved on your device, not in
          your Glowly cloud account.
        </p>

        <h2>Third-Party Services</h2>
        <p>
          Account data, skin profiles, and product submission text are stored
          with Supabase.
        </p>
        <p>
          When a submission needs automated review or a new ingredient needs a
          write-up, that submitted text may be processed by Anthropic on our
          servers. Anthropic is not used to process your camera roll and is not
          used for ads.
        </p>

        <h2>Children&apos;s Privacy</h2>
        <p>
          Glowly is not intended for children under 13. You must confirm that you
          are at least 13 to create an account.
        </p>

        <h2>Signing Out and Deleting Your Account</h2>
        <p>
          You can sign out or delete your account from the Account section in the
          Glowly Profile tab. Deleting your account permanently removes the
          account and personal data stored with it, including your skin profile
          and product submissions tied to the account.
        </p>
        <p>
          Device-only favorites can be removed by signing out, deleting your
          account, or deleting the app. Visit <Link to="/glowly/support">Glowly Support</Link>{" "}
          for help.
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

export default GlowlyPrivacyPolicyPage;
