import React from "react";
import styled from "styled-components";
import { Container } from "../../../styles/container";
import { useTranslation } from "react-i18next";
const PrivacyPolicy = () => {
  const { t } = useTranslation();
  return (
    <Container>
      <ImgDiv>
        <BlurDiv />
        <img src="/icons/Privacy_Policy.png" alt="Privacy_Policy" />
      </ImgDiv>
      <P1>{t("privacyPolicyTitle")}</P1>
      <PrivacyText>
        <h2>1. Privacy Policy</h2>
        <p>
          <strong>Last updated: 25.05.2026</strong>
        </p>

        <h3>1. Introduction</h3>
        <p>
          This Privacy Policy explains how Reserve ("we," "us," or "our")
          collects, uses, stores, shares, and protects personal information when
          you use the Reserve mobile application, website, and related services
          (collectively, the "Service").
        </p>
        <p>
          Reserve is operated by DevIT Group, located at Baku city, Azerbaijan.
        </p>
        <p>
          By using the Service, you acknowledge that your information will be
          handled as described in this Privacy Policy.
        </p>

        <h3>2. Information We Collect</h3>
        <p>
          Depending on how you use the Service, we may collect the following
          categories of information:
        </p>

        <h4>2.1 Information you provide directly</h4>
        <ul>
          <li>full name;</li>
          <li>email address;</li>
          <li>phone number;</li>
          <li>account type and profile details;</li>
          <li>login and authentication information;</li>
          <li>business registration details;</li>
          <li>
            business category, location, opening hours, and service listings;
          </li>
          <li>profile photos, business images, and other uploaded media;</li>
          <li>support requests, messages, and feedback;</li>
          <li>booking and reservation details you submit.</li>
        </ul>

        <h4>2.2 Information collected automatically</h4>
        <ul>
          <li>device information;</li>
          <li>operating system and app version;</li>
          <li>crash, diagnostic, and performance data;</li>
          <li>
            usage data, including feature interactions and session activity;
          </li>
          <li>IP address or similar network identifiers where applicable;</li>
          <li>push notification token, if notifications are enabled.</li>
        </ul>

        <h4>2.3 Location information</h4>
        <p>
          If you grant permission, we may collect approximate or precise
          location data to:
        </p>
        <ul>
          <li>show nearby businesses or services;</li>
          <li>help businesses register or update their service location;</li>
          <li>improve map-based and discovery features.</li>
        </ul>
        <p>
          You can disable location access in your device settings, though some
          features may become unavailable or less accurate.
        </p>

        <h4>2.4 Information from third parties</h4>
        <p>
          We may receive information from third-party service providers and
          integrations, such as:
        </p>
        <ul>
          <li>analytics and crash reporting providers;</li>
          <li>cloud storage or media hosting providers;</li>
          <li>authentication providers;</li>
          <li>map and geolocation providers;</li>
          <li>payment providers, if payment features are enabled;</li>
          <li>customer support or communication tools.</li>
        </ul>

        <h3>3. How We Use Information</h3>
        <p>We may use personal information to:</p>
        <ul>
          <li>create and manage user accounts;</li>
          <li>authenticate users and secure the Service;</li>
          <li>process and manage reservations and service requests;</li>
          <li>
            allow businesses and providers to manage their listings and
            availability;
          </li>
          <li>
            send confirmations, reminders, service notices, and support
            messages;
          </li>
          <li>
            improve product performance, reliability, and user experience;
          </li>
          <li>personalize content and service recommendations;</li>
          <li>
            detect fraud, abuse, unauthorized activity, and policy violations;
          </li>
          <li>comply with legal obligations and enforce our terms.</li>
        </ul>

        <h3>4. Legal Bases for Processing</h3>
        <p>
          If applicable under laws such as the GDPR or similar frameworks, we
          process personal information based on one or more of the following
          legal grounds:
        </p>
        <ul>
          <li>performance of a contract;</li>
          <li>compliance with legal obligations;</li>
          <li>
            legitimate interests, such as security, fraud prevention, and
            service improvement;
          </li>
          <li>your consent, where consent is required.</li>
        </ul>
        <p>
          If you rely on consent, you may withdraw it where permitted by law.
        </p>

        <h3>5. How We Share Information</h3>
        <p>
          We do not sell personal information in the ordinary meaning of the
          term. We may share information in the following circumstances:
        </p>

        <h4>5.1 With service providers</h4>
        <p>
          We may share information with vendors and service providers who help
          us operate the Service, such as hosting providers, analytics
          providers, communication tools, mapping services, or media storage
          providers.
        </p>

        <h4>5.2 With businesses and providers</h4>
        <p>
          If you make a reservation or interact with a listed provider, we may
          share the information necessary to fulfill that request, such as your
          name, contact details, booking time, and service-related notes.
        </p>

        <h4>5.3 With other users where necessary</h4>
        <p>
          Certain profile or business details may be visible to users of the
          Service so they can discover and book services.
        </p>

        <h4>5.4 For legal and safety reasons</h4>
        <p>We may disclose information where reasonably necessary to:</p>
        <ul>
          <li>
            comply with law, regulation, legal process, or government request;
          </li>
          <li>investigate fraud, abuse, or security issues;</li>
          <li>
            protect the rights, property, or safety of Reserve, users,
            providers, or others.
          </li>
        </ul>

        <h4>5.5 Business transfers</h4>
        <p>
          If Reserve is involved in a merger, acquisition, restructuring,
          financing, or sale of assets, personal information may be transferred
          as part of that transaction, subject to applicable law.
        </p>

        <h3>6. Data Retention</h3>
        <p>
          We retain personal information for as long as reasonably necessary to:
        </p>
        <ul>
          <li>provide the Service;</li>
          <li>maintain business and booking records;</li>
          <li>
            comply with legal, tax, accounting, and regulatory obligations;
          </li>
          <li>resolve disputes and enforce agreements.</li>
        </ul>
        <p>
          We may delete or anonymize information when it is no longer needed for
          these purposes.
        </p>

        <h3>7. Data Security</h3>
        <p>
          We use reasonable technical, administrative, and organizational
          measures to protect personal information against unauthorized access,
          loss, misuse, or disclosure.
        </p>
        <p>
          However, no method of transmission or storage is completely secure,
          and we cannot guarantee absolute security.
        </p>

        <h3>8. Your Rights and Choices</h3>
        <p>
          Depending on your location and applicable law, you may have rights
          such as:
        </p>
        <ul>
          <li>the right to access your personal information;</li>
          <li>the right to correct inaccurate information;</li>
          <li>the right to request deletion of your information;</li>
          <li>the right to object to or restrict certain processing;</li>
          <li>
            the right to withdraw consent where processing is based on consent;
          </li>
          <li>the right to request portability of certain information;</li>
          <li>the right to lodge a complaint with a supervisory authority.</li>
        </ul>
        <p>You may also:</p>
        <ul>
          <li>update some profile information through your account;</li>
          <li>disable location permissions through device settings;</li>
          <li>disable push notifications through device settings;</li>
          <li>
            contact us at hi@devitgroup.az to exercise applicable privacy
            rights.
          </li>
        </ul>

        <h3>9. Children's Privacy</h3>
        <p>
          The Service is not directed to children under 13, or under the minimum
          age required by applicable local law, and we do not knowingly collect
          personal information from children without appropriate legal basis or
          parental authorization where required.
        </p>
        <p>
          If you believe a child has provided personal information in violation
          of applicable law, contact us at hi@devitgroup.az.
        </p>

        <h3>10. International Data Transfers</h3>
        <p>
          Your information may be processed and stored in countries other than
          the country where you live, including where our service providers
          operate.
        </p>
        <p>
          Where required by law, we will take appropriate steps to protect
          personal information transferred across borders.
        </p>

        <h3>11. Cookies and Similar Technologies</h3>
        <p>
          If Reserve offers web-based features, we may use cookies, local
          storage, SDKs, and similar technologies to remember preferences,
          understand usage, secure sessions, and improve functionality.
        </p>
        <p>
          You may manage certain cookie preferences through your browser or
          device settings where applicable.
        </p>

        <h3>12. Third-Party Services and Links</h3>
        <p>
          The Service may integrate with or link to third-party services,
          including maps, cloud media, login tools, communication tools, and
          payment providers.
        </p>
        <p>
          We are not responsible for the privacy practices of third parties. We
          encourage users to review the privacy policies of those third-party
          services.
        </p>

        <h3>13. App Permissions</h3>
        <p>
          Depending on the features you use, the app may request permissions
          such as:
        </p>
        <ul>
          <li>location access;</li>
          <li>photo library or media access;</li>
          <li>push notifications;</li>
          <li>camera access, if later enabled;</li>
          <li>storage or file access, if later enabled.</li>
        </ul>
        <p>You can control permissions through your device settings.</p>

        <h3>14. Changes to This Privacy Policy</h3>
        <p>
          We may update this Privacy Policy from time to time. If changes are
          material, we may notify you through the app, by email, or by another
          reasonable method before the updated policy becomes effective where
          required by law.
        </p>
        <p>
          Your continued use of the Service after the effective date of the
          updated Privacy Policy means you accept the revised policy.
        </p>

        <h3>15. Contact Us</h3>
        <p>If you have questions or privacy-related requests, contact us at:</p>
        <ul>
          <li>Company: DevIT Group</li>
          <li>Privacy email: hi@devitgroup.az</li>
          <li>Support email: hi@devitgroup.az</li>
          <li>Address: Baku city,Azerbaijan</li>
          <li>Website: www.reserve.az</li>
        </ul>

        <h2>2. Terms & Conditions</h2>
        <p>
          <strong>Son yenilənmə tarixi: 25.05.2026</strong>
        </p>

        <h3>1. Introduction</h3>
        <p>
          Welcome to Reserve. These Terms of Service ("Terms") govern your
          access to and use of the Reserve mobile application, website, and
          related services (collectively, the "Service").
        </p>
        <p>
          The Service is operated by DevIT Group, located at Baku city,
          Azerbaijan ("Reserve," "we," "us," or "our").
        </p>
        <p>
          By creating an account, browsing the Service, or using any part of the
          Service, you agree to be bound by these Terms. If you do not agree, do
          not use the Service.
        </p>

        <h3>2. What Reserve Does</h3>
        <p>
          Reserve is a platform that helps users discover, compare, and reserve
          appointments or services offered by third-party businesses and
          professionals, including but not limited to beauty, wellness, personal
          care, health-related, dining, and other local service providers.
        </p>
        <p>
          Reserve is a technology platform. Unless explicitly stated otherwise,
          Reserve does not directly provide the listed services and is not the
          employer, agent, or representative of independent providers listed on
          the platform.
        </p>

        <h3>3. Eligibility</h3>
        <p>To use the Service, you must:</p>
        <ul>
          <li>
            be at least 18 years old, or the age of legal majority in your
            jurisdiction;
          </li>
          <li>have the legal capacity to enter into a binding agreement;</li>
          <li>provide accurate and complete registration information;</li>
          <li>use the Service only in compliance with applicable laws.</li>
        </ul>
        <p>
          If you are using the Service on behalf of a business or organization,
          you confirm that you have authority to bind that entity to these
          Terms.
        </p>

        <h3>4. User Accounts</h3>
        <p>
          You may be required to create an account to use some features of the
          Service.
        </p>
        <p>You agree to:</p>
        <ul>
          <li>keep your login credentials secure;</li>
          <li>be responsible for all activity under your account;</li>
          <li>
            notify us promptly at hi@devitgroup.az if you suspect unauthorized
            access;
          </li>
          <li>provide truthful, current, and complete information.</li>
        </ul>
        <p>
          We may suspend or terminate accounts that contain false information,
          violate these Terms, or create security or legal risks.
        </p>

        <h3>5. Business and Provider Accounts</h3>
        <p>
          If you register as a business, provider, or professional, you
          additionally agree that:
        </p>
        <ul>
          <li>
            all business information, service descriptions, pricing,
            availability, and location details you submit are accurate;
          </li>
          <li>
            you have the legal right to offer and promote the listed services;
          </li>
          <li>
            you will honor confirmed bookings except where cancellation is
            required for safety, legal, or operational reasons;
          </li>
          <li>
            you are solely responsible for licenses, certifications, permits,
            insurance, tax obligations, and compliance with laws applicable to
            your services.
          </li>
        </ul>
        <p>
          Reserve may review, approve, reject, suspend, or remove business
          listings at its discretion.
        </p>

        <h3>6. Reservations and Cancellations</h3>
        <p>
          Users may request or confirm bookings through the Service. A
          reservation is subject to provider availability and acceptance where
          applicable.
        </p>
        <p>By making a reservation, you agree that:</p>
        <ul>
          <li>the information you submit is accurate;</li>
          <li>
            you will arrive on time and follow the provider's reasonable
            policies;
          </li>
          <li>
            cancellation, lateness, no-show, deposit, or refund rules may be set
            by the provider and displayed in the Service.
          </li>
        </ul>
        <p>
          Reserve is not responsible for service quality, provider punctuality,
          provider conduct, provider refusals, or disputes arising between users
          and providers. However, we may help review complaints and take
          platform action where appropriate.
        </p>

        <h3>7. Pricing and Payments</h3>
        <p>
          Prices shown in the Service are determined by providers unless
          otherwise clearly stated.
        </p>
        <p>
          If payment, deposit, card storage, or third-party billing features are
          enabled:
        </p>
        <ul>
          <li>
            you authorize the applicable payment provider to process your
            transaction;
          </li>
          <li>
            you are responsible for all charges, taxes, and applicable fees;
          </li>
          <li>
            additional payment terms from integrated third-party processors may
            apply.
          </li>
        </ul>

        <h3>8. Location and Map Features</h3>
        <p>
          Some features of the Service use location data to help users find
          nearby providers and help businesses register their service locations.
        </p>
        <p>By using these features, you understand that:</p>
        <ul>
          <li>location permissions may be requested from your device;</li>
          <li>
            approximate or precise location data may be used depending on your
            settings and feature usage;
          </li>
          <li>map content may be provided by third-party mapping services.</li>
        </ul>
        <p>
          You may disable location permissions in your device settings, but some
          features may not function correctly.
        </p>

        <h3>9. Notifications and Communications</h3>
        <p>
          You agree that Reserve may send you service-related communications,
          including:
        </p>
        <ul>
          <li>account verification messages;</li>
          <li>booking confirmations, reminders, and updates;</li>
          <li>service announcements;</li>
          <li>support messages;</li>
          <li>
            promotional notifications, where allowed by law and where you have
            consented if required.
          </li>
        </ul>
        <p>
          You can manage push notification preferences through your device
          settings and, where available, through your account settings.
        </p>

        <h3>10. User Content</h3>
        <p>
          You may submit content such as profile details, business information,
          service descriptions, images, logos, reviews, messages, or support
          requests ("User Content").
        </p>
        <p>
          You retain ownership of your User Content, but you grant Reserve a
          worldwide, non-exclusive, royalty-free license to host, store,
          reproduce, modify for formatting purposes, display, and distribute
          that content as necessary to operate, improve, and promote the
          Service.
        </p>
        <p>You represent that your User Content:</p>
        <ul>
          <li>does not violate any law or third-party right;</li>
          <li>is not false, misleading, defamatory, abusive, or infringing;</li>
          <li>does not contain malicious code or harmful material.</li>
        </ul>
        <p>
          We may remove or restrict User Content that violates these Terms or
          creates legal, reputational, or operational risk.
        </p>

        <h3>11. Prohibited Conduct</h3>
        <p>You agree not to:</p>
        <ul>
          <li>
            use the Service for unlawful, fraudulent, or deceptive purposes;
          </li>
          <li>impersonate another person or entity;</li>
          <li>
            scrape, copy, or harvest data from the Service without
            authorization;
          </li>
          <li>interfere with platform security or performance;</li>
          <li>upload harmful code, spam, or abusive content;</li>
          <li>
            manipulate bookings, reviews, rankings, or provider information;
          </li>
          <li>
            use the Service in a way that harms other users, providers, or
            Reserve.
          </li>
        </ul>

        <h3>12. Third-Party Services</h3>
        <p>
          The Service may include integrations with third-party tools and
          services, such as maps, notifications, analytics, image hosting,
          authentication, or payment providers.
        </p>
        <p>
          We are not responsible for third-party services, content, terms,
          privacy practices, or system availability. Your use of third-party
          services may also be governed by their own terms and policies.
        </p>

        <h3>13. Intellectual Property</h3>
        <p>
          The Service, including its branding, software, interface, text,
          graphics, trademarks, and other content owned by Reserve, is protected
          by intellectual property laws.
        </p>
        <p>
          Except as expressly permitted, you may not copy, modify, distribute,
          reverse engineer, republish, or commercially exploit any part of the
          Service without our prior written consent.
        </p>

        <h3>14. Disclaimers</h3>
        <p>
          The Service is provided on an "as is" and "as available" basis to the
          fullest extent permitted by law.
        </p>
        <p>Reserve does not guarantee:</p>
        <ul>
          <li>uninterrupted or error-free operation;</li>
          <li>the accuracy or completeness of provider listings;</li>
          <li>
            the quality, safety, legality, suitability, or availability of any
            third-party service;
          </li>
          <li>
            that any booking will be accepted, completed, or meet your
            expectations.
          </li>
        </ul>
        <p>
          For health-related, medical, or wellness services listed on the
          platform, Reserve does not provide medical advice, diagnosis,
          treatment, or clinical supervision.
        </p>

        <h3>15. Limitation of Liability</h3>
        <p>
          To the fullest extent permitted by law, Reserve and its affiliates,
          officers, employees, and partners will not be liable for any indirect,
          incidental, special, consequential, exemplary, or punitive damages, or
          for loss of profits, data, goodwill, or business opportunities arising
          out of or related to your use of the Service.
        </p>
        <p>
          To the fullest extent permitted by law, our total liability for any
          claim relating to the Service will not exceed the greater of:
        </p>
        <ul>
          <li>
            the amount you paid to Reserve through the Service in the 12 months
            before the claim arose; or
          </li>
          <li>
            [MINIMUM LIABILITY AMOUNT REQUIRED BY LOCAL LAW OR 100 USD / LOCAL
            EQUIVALENT].
          </li>
        </ul>
        <p>
          Some jurisdictions do not allow certain limitations of liability, so
          parts of this section may not apply to you.
        </p>

        <h3>16. Indemnification</h3>
        <p>
          You agree to defend, indemnify, and hold harmless Reserve and its
          affiliates, officers, employees, and partners from and against any
          claims, liabilities, damages, losses, and expenses arising from:
        </p>
        <ul>
          <li>your use of the Service;</li>
          <li>your User Content;</li>
          <li>your violation of these Terms;</li>
          <li>your violation of any law or third-party right;</li>
          <li>disputes between you and another user, business, or provider.</li>
        </ul>

        <h3>17. Suspension and Termination</h3>
        <p>
          We may suspend, restrict, or terminate your access to the Service at
          any time, with or without notice, if we reasonably believe that:
        </p>
        <ul>
          <li>you violated these Terms;</li>
          <li>you created legal, security, or reputational risk;</li>
          <li>
            continued access is harmful to the Service, users, or providers;
          </li>
          <li>we are required to do so by law.</li>
        </ul>
        <p>
          You may stop using the Service at any time. Sections that by their
          nature should survive termination will remain in effect.
        </p>

        <h3>18. Governing Law</h3>
        <p>
          These Terms are governed by the laws of Baku/Azerbaijan, without
          regard to conflict-of-law principles.
        </p>
        <p>
          Any dispute arising out of or relating to these Terms or the Service
          will be resolved in the courts located in Baku/Azerbaijan, unless
          applicable law requires otherwise.
        </p>

        <h3>19. Changes to These Terms</h3>
        <p>
          We may update these Terms from time to time. If we make material
          changes, we may notify users through the app, by email, or by another
          reasonable method.
        </p>
        <p>
          Your continued use of the Service after the updated Terms become
          effective means you accept the revised Terms.
        </p>

        <h3>20. Contact Us</h3>
        <p>If you have questions about these Terms, contact us at:</p>
        <ul>
          <li>Company: DevIT Group</li>
          <li>Email: hi@devitgroup.az</li>
          <li>Address: Baku city,Azerbaijan</li>
          <li>Website: www.reserve.az</li>
        </ul>

        <h2>3. Cancellation & Refund Policy</h2>

        <h3>1. Reservation cancellation</h3>
        <p>The user can cancel the reservation via the application.</p>

        <h3>2. Refund conditions</h3>
        <ul>
          <li>Refund conditions depend on the partner business</li>
          <li>In some cases, a commission may be charged</li>
        </ul>

        <h3>3. No-show</h3>
        <ul>
          <li>The account may be restricted</li>
          <li>Bonuses and benefits may be lost</li>
        </ul>

        <h2>4. Partner (Business) Terms</h2>

        <h3>1. Partner obligations</h3>
        <ul>
          <li>Providing accurate information</li>
          <li>Fulfilling reservations</li>
          <li>Ensuring customer service</li>
        </ul>

        <h3>2. Commission and payments</h3>
        <p>
          A commission may be applied for reservations made through the
          platform.
        </p>

        <h3>3. Rating and review system</h3>
        <p>Users can leave reviews about businesses.</p>

        <h2>5. General provisions</h2>
        <ul>
          <li>REZERV reserves the right to modify these terms</li>
          <li>The updated version takes effect immediately</li>
        </ul>

        <PLast>{t("rezervSlogan")}</PLast>
      </PrivacyText>
    </Container>
  );
};

const ImgDiv = styled.div`
  display: flex;
  justify-content: center;
  width: 100%;
  img {
    width: 200px;
    height: 200px;
    @media (max-width: 768px) {
      width: 150px;
      height: 150px;
    }
    @media (max-width: 768px) {
      width: 100px;
      height: 100px;
    }
  }
`;

const BlurDiv = styled.p`
  background-color: #fbbf24;
  filter: blur(300px);
  width: 400px;
  height: 400px;
  position: absolute;
  z-index: -1;
  border-radius: 100%;
  @media (max-width: 768px) {
    width: 224px;
    height: 224px;
  }
`;
const P1 = styled.p`
  font-size: 50px;
  font-weight: 600;
  margin-top: 20px;
  text-align: center;
  @media (max-width: 768px) {
    font-size: 30px;
  }
`;

const PrivacyText = styled.div`
  max-width: 90%;
  padding: 20px;
  line-height: 28px;
  color: #000000;
  h2 {
    font-size: 24px;
    margin-top: 20px;
    font-family: "Semibold";
    font-weight: 600;
  }
  h3 {
    font-size: 20px;
    /* margin-top: 15px; */
    font-weight: 400;
  }
  h4 {
    font-size: 16px;
    /* margin-top: 15px; */
    font-weight: 600;
  }
  ul {
    list-style-type: disc;
    margin-left: 20px;
    /* margin-top: 10px; */
  }
`;
const PLast = styled.p`
  font-size: 18px;
  margin-top: 30px;
  color: #fbbf24;
  @media (max-width: 768px) {
    font-size: 16px;
  }
`;
export default PrivacyPolicy;
