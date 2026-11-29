import { Link } from "react-router-dom";
import "../style/legalPage.css";

function PrivacyPolicy() {
  return (
    <main className="legal-page">
      <article className="legal-card">
        <Link to="/" className="legal-back-link">
          ← Back to Home
        </Link>

        <header className="legal-header">
          <h1>Privacy Policy</h1>
          <p>Last updated: November 28, 2026</p>
        </header>

        <section>
          <h2>1. Introduction</h2>
          <p>
            Job Application Tracker is an educational software project developed
            to help users organize job and internship applications, manage
            reminders, and detect application confirmation emails. This Privacy
            Policy explains how we access, use, store, and protect your
            information.
          </p>
        </section>

        <section>
          <h2>2. Information We Collect</h2>
          <p>Depending on the features you use, we collect:</p>

          <ul>
            <li>
              Google account information, including your account identifier,
              email address, display name, and profile picture.
            </li>
            <li>
              Job application information, including company names, job titles,
              application dates, and application statuses.
            </li>
            <li>
              Reminder details, scheduling preferences, and delivery settings.
            </li>
            <li>Trusted and blocked sender preferences.</li>
            <li>
              Google Calendar event identifiers and synchronization details.
            </li>
            <li>
              Gmail message identifiers associated with imported applications.
            </li>
            <li>Authentication session information and OAuth credentials.</li>
          </ul>
        </section>

        <section>
          <h2>3. Google Account Authentication</h2>
          <p>
            We use Google Sign-In to authenticate users and maintain their
            individual accounts. Google account information is used for
            authentication, profile display, account identification, and
            requested email reminders.
          </p>
          <p>We do not collect or store your Google account password.</p>
        </section>

        <section>
          <h2>4. Gmail Integration</h2>
          <p>
            Gmail integration is optional and requires your explicit
            authorization. We request the Gmail read-only permission
            (gmail.readonly) to identify potential job and internship
            application confirmation emails.
          </p>
          <p>
            When you initiate an email scan, our backend retrieves candidate
            messages and processes their subjects, sender information,
            timestamps, snippets, and message contents. This information is used
            to generate application suggestions.
          </p>
          <p>
            Email detection uses rule-based processing. Email contents are not
            sent to external artificial intelligence services.
          </p>
          <p>
            Full email bodies and snippets are not stored as application
            records. When you confirm an import, we store the reviewed
            application information and its source Gmail message identifier to
            prevent duplicate imports.
          </p>
          <p>
            We do not use Gmail access to send, modify, or delete your emails.
            You can review, edit, or dismiss suggestions before deciding whether
            to import them.
          </p>
        </section>

        <section>
          <h2>5. Google Calendar Integration</h2>
          <p>
            Google Calendar integration is optional and requires separate
            authorization. We use Calendar permissions to create, update, and
            delete calendar events associated with reminders you configure in
            the application.
          </p>
          <p>
            We store associated event identifiers, event links, and
            synchronization information to maintain your reminders. Calendar
            access is not used for unrelated calendar activities.
          </p>
        </section>

        <section>
          <h2>6. How We Use Your Information</h2>
          <p>We use your information to:</p>

          <ul>
            <li>Authenticate and identify your account.</li>
            <li>Maintain your user profile and application records.</li>
            <li>Generate job application suggestions.</li>
            <li>Prevent duplicate application imports.</li>
            <li>Manage reminders and Google Calendar events.</li>
            <li>Deliver requested email notifications.</li>
            <li>Maintain application functionality and security.</li>
          </ul>

          <p>
            We do not sell personal information or use Google user data for
            advertising or training artificial intelligence models.
          </p>
        </section>

        <section>
          <h2>7. Data Sharing and Service Providers</h2>
          <p>
            We use the following third-party services to operate Job Application
            Tracker:
          </p>

          <ul>
            <li>
              Google: authentication, Gmail access, and Calendar integration.
            </li>
            <li>
              MongoDB Atlas: application data and server-side session storage.
            </li>
            <li>Render: backend application hosting and data processing.</li>
            <li>Vercel: frontend application hosting.</li>
            <li>
              Resend: delivery of requested email reminders, including recipient
              email addresses and relevant reminder details.
            </li>
          </ul>

          <p>
            Information is shared with service providers only as necessary to
            provide the requested application functionality, maintain security,
            or comply with applicable legal requirements.
          </p>
        </section>

        <section>
          <h2>8. Google API Limited Use Disclosure</h2>
          <p>
            Job Application Tracker's use and transfer of information received
            from Google APIs will adhere to the{" "}
            <a
              href="https://developers.google.com/terms/api-services-user-data-policy"
              target="_blank"
              rel="noopener noreferrer"
            >
              Google API Services User Data Policy
            </a>
            , including the Limited Use requirements.
          </p>
        </section>

        <section>
          <h2>9. Data Storage and Security</h2>
          <p>
            Application records, user profiles, reminders, and sender
            preferences are stored in MongoDB Atlas.
          </p>
          <p>
            Gmail and Google Calendar OAuth credentials are maintained in
            server-side sessions. The production application uses HTTPS,
            authenticated API requests, account-specific access controls, and
            secure session cookies.
          </p>
          <p>
            Although we use security measures to protect your information, no
            internet-based service can guarantee absolute security.
          </p>
        </section>

        <section>
          <h2>10. Data Retention and Deletion</h2>
          <p>
            Saved account information, applications, reminders, and preferences
            are retained to provide continued access to your account and its
            features.
          </p>
          <p>
            You can delete saved applications and reminders and remove sender
            preferences using the application interface.
          </p>
          <p>
            Disconnecting Gmail or Google Calendar removes the associated
            credentials from the current application session. Previously
            imported applications and existing calendar events are not
            automatically deleted.
          </p>
          <p>
            You can also revoke the application's Google permissions through
            your{" "}
            <a
              href="https://myaccount.google.com/connections"
              target="_blank"
              rel="noopener noreferrer"
            >
              Google Account settings
            </a>
            .
          </p>
          <p>
            To request deletion of your account or remaining stored personal
            data, please contact us using the email address provided below.
          </p>
        </section>

        <section>
          <h2>11. Cookies</h2>
          <p>
            We use an authentication session cookie to maintain your signed-in
            session and support authenticated requests. The session cookie is
            not used for advertising.
          </p>
        </section>

        <section>
          <h2>12. Changes to This Privacy Policy</h2>
          <p>
            We may update this Privacy Policy when application functionality or
            data-handling practices change. The updated policy will be available
            on this page, with a revised last-updated date. Where required, we
            will request renewed consent before changing how previously
            authorized Google user data is used.
          </p>
        </section>

        <section>
          <h2>13. Contact Us</h2>
          <p>
            For privacy questions, concerns, or data deletion requests, please
            contact:
          </p>
          <p>
            <a href="mailto:hi.imben.nguyen@gmail.com">
              hi.imben.nguyen@gmail.com
            </a>
          </p>
        </section>

        <footer className="legal-footer">
          <Link to="/">Home</Link>
          <Link to="/terms">Terms of Service</Link>
        </footer>
      </article>
    </main>
  );
}

export default PrivacyPolicy;
