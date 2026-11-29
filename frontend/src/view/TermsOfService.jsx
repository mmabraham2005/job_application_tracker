import { Link } from "react-router-dom";
import "../style/legalPage.css";

function TermsOfService() {
  return (
    <main className="legal-page">
      <article className="legal-card">
        <Link to="/" className="legal-back-link">
          ← Back to Home
        </Link>

        <header className="legal-header">
          <h1>Terms of Service</h1>
          <p>Last updated: November 28, 2026</p>
        </header>

        <section>
          <h2>1. Acceptance of Terms</h2>
          <p>
            By accessing or using Job Application Tracker, you agree to these
            Terms of Service and acknowledge our{" "}
            <Link to="/privacy">Privacy Policy</Link>. If you do not agree to
            these terms, please discontinue use of the application.
          </p>
        </section>

        <section>
          <h2>2. Description of Service</h2>
          <p>
            Job Application Tracker is an educational software project designed
            to help users organize job and internship applications, track
            application statuses, manage reminders, and detect application
            confirmation emails.
          </p>
          <p>
            The application does not submit job applications on your behalf or
            guarantee employment opportunities.
          </p>
        </section>

        <section>
          <h2>3. User Accounts</h2>
          <p>
            You may access supported features through Google Sign-In or guest
            access. Certain features require a Google account and additional
            authorization.
          </p>
          <p>
            You are responsible for maintaining the security of your account and
            the accuracy of the information you provide. Guest access may be
            lost when your session expires or browser cookies are cleared.
          </p>
        </section>

        <section>
          <h2>4. Acceptable Use</h2>
          <p>You agree not to:</p>

          <ul>
            <li>
              Access or attempt to access another user's account or personal
              information without authorization.
            </li>
            <li>
              Interfere with the application's security, availability, or normal
              operation.
            </li>
            <li>
              Use the application to distribute spam, malicious content, or
              unlawful material.
            </li>
            <li>Misuse Google integrations or other connected services.</li>
            <li>Use the application in violation of applicable laws.</li>
          </ul>
        </section>

        <section>
          <h2>5. Google Integrations</h2>
          <p>
            Gmail and Google Calendar integrations are optional and require
            separate authorization through Google.
          </p>
          <p>
            By connecting these services, you authorize Job Application Tracker
            to access the information necessary to provide the selected
            features, as described in our Privacy Policy.
          </p>
          <p>
            You may disconnect these integrations through the application or
            revoke their permissions through your Google Account settings.
          </p>
        </section>

        <section>
          <h2>6. Email Detection and Application Suggestions</h2>
          <p>
            Email detection uses rule-based processing to identify potential job
            application confirmation emails and extract relevant information.
          </p>
          <p>
            Detected information may be incomplete, inaccurate, or incorrectly
            classified. Application dates may be estimated from email receipt
            timestamps.
          </p>
          <p>
            You are responsible for reviewing and correcting suggestions before
            importing them. Applications are not automatically saved without
            your confirmation.
          </p>
        </section>

        <section>
          <h2>7. Reminders and Notifications</h2>
          <p>
            The application provides reminders through supported notification
            channels, including email and Google Calendar.
          </p>
          <p>
            Reminder delivery may be affected by service availability,
            authorization status, network conditions, or third-party service
            limitations.
          </p>
          <p>
            You should not rely exclusively on this application for important
            application deadlines or interviews.
          </p>
        </section>

        <section>
          <h2>8. Third-Party Services</h2>
          <p>
            Certain features depend on third-party services, including Google,
            MongoDB Atlas, Render, Vercel, and Resend.
          </p>
          <p>
            These services may be subject to their own terms, privacy policies,
            availability, and usage restrictions. Changes to third-party
            services may affect application functionality.
          </p>
        </section>

        <section>
          <h2>9. Service Availability</h2>
          <p>
            Job Application Tracker is provided as an educational project on an
            as-is and as-available basis.
          </p>
          <p>
            We do not guarantee uninterrupted availability, complete accuracy,
            or permanent data storage. Features may be modified, suspended, or
            discontinued as the project evolves.
          </p>
        </section>

        <section>
          <h2>10. Limitation of Liability</h2>
          <p>
            To the extent permitted by applicable law, the project developers
            are not responsible for losses arising from inaccurate application
            information, missed deadlines, unavailable integrations, service
            interruptions, or reliance on automated suggestions.
          </p>
        </section>

        <section>
          <h2>11. Privacy and Data Management</h2>
          <p>
            Our collection, use, storage, and handling of personal information
            are described in our <Link to="/privacy">Privacy Policy</Link>.
          </p>
          <p>
            You may manage or delete supported records through the application
            and contact us regarding additional data deletion requests.
          </p>
        </section>

        <section>
          <h2>12. Changes to These Terms</h2>
          <p>
            We may update these Terms of Service when application functionality
            or project requirements change. Updated terms will be published on
            this page with a revised last-updated date.
          </p>
        </section>

        <section>
          <h2>13. Contact Us</h2>
          <p>
            For questions or concerns regarding these terms, please contact:
          </p>
          <p>
            <a href="mailto:hi.imben.nguyen@gmail.com">
              hi.imben.nguyen@gmail.com
            </a>
          </p>
        </section>

        <footer className="legal-footer">
          <Link to="/">Home</Link>
          <Link to="/privacy">Privacy Policy</Link>
        </footer>
      </article>
    </main>
  );
}

export default TermsOfService;
