import type { Metadata } from "next";
import { LegalPageLayout, type LegalSection } from "@/components/LegalPageLayout";
import { siteConfig } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: `How ${siteConfig.name} collects, uses and protects your personal data under Indian law.`,
  alternates: { canonical: "/privacy-policy" },
};

const email = siteConfig.contact.email;

const sections: LegalSection[] = [
  {
    id: "information-we-collect",
    title: "Information we collect",
    body: (
      <>
        <p>We collect only the information needed to guide you towards the right course:</p>
        <ul>
          <li>
            Details you submit in our enquiry, counselling and callback forms: name, mobile
            number, email address, city, course of interest, learning goal, preferred mode and
            best time to call, and any message you write.
          </li>
          <li>
            Messages you send to us on WhatsApp, phone or email when you contact the academy.
          </li>
          <li>
            Basic technical data such as browser type, device and pages visited, collected
            through standard server logs and cookies to keep the site secure and working.
          </li>
        </ul>
        <p>We do not collect payment card or bank details through this website.</p>
      </>
    ),
  },
  {
    id: "how-we-use",
    title: "How we use your information",
    body: (
      <ul>
        <li>To call, message or email you about courses, syllabus, fees, batches and admissions.</li>
        <li>To schedule counselling sessions and demo classes you ask for.</li>
        <li>To improve our courses, website and student support.</li>
        <li>To prevent spam, fraud and misuse of our forms and systems.</li>
        <li>To comply with legal obligations under applicable Indian law.</li>
      </ul>
    ),
  },
  {
    id: "consent",
    title: "Consent and legal basis",
    body: (
      <p>
        We process your personal data on the basis of the consent you give when you submit a form
        or contact us, in line with the Digital Personal Data Protection Act, 2023 and the
        Information Technology Act, 2000 with the rules made under it, including the Information
        Technology (Reasonable Security Practices and Procedures and Sensitive Personal Data or
        Information) Rules, 2011. You can withdraw your consent at any time by writing to us.
        Withdrawal does not affect processing already done before it.
      </p>
    ),
  },
  {
    id: "sharing",
    title: "Sharing of information",
    body: (
      <>
        <p>We do not sell or rent your personal data. We may share it only with:</p>
        <ul>
          <li>Academy staff and trainers who need it to respond to your enquiry.</li>
          <li>
            Service providers that help us run the website and communication (for example
            hosting, email and messaging services), under confidentiality obligations.
          </li>
          <li>
            Government or law enforcement authorities when required by law, court order or to
            protect rights and safety.
          </li>
        </ul>
      </>
    ),
  },
  {
    id: "cookies",
    title: "Cookies",
    body: (
      <p>
        We use essential cookies to keep the website and staff login working. You can block or
        delete cookies in your browser settings, but some parts of the site may then not work
        properly.
      </p>
    ),
  },
  {
    id: "retention-security",
    title: "Data retention and security",
    body: (
      <p>
        We keep enquiry data only as long as needed for the purposes above or as required by law.
        Access is limited to authorised staff through authenticated controls, and we use
        reasonable technical and organisational safeguards. No online system is completely
        secure, so we cannot guarantee absolute security.
      </p>
    ),
  },
  {
    id: "your-rights",
    title: "Your rights",
    body: (
      <>
        <p>You may, at any time:</p>
        <ul>
          <li>Ask for access to the personal data we hold about you.</li>
          <li>Ask us to correct, complete or update it.</li>
          <li>Ask us to delete it, or withdraw your consent.</li>
          <li>Raise a grievance about how your data is handled.</li>
        </ul>
        <p>
          Write to <a href={`mailto:${email}`}>{email}</a> and we will respond within a
          reasonable time, and in any case within the period required by law.
        </p>
      </>
    ),
  },
  {
    id: "children",
    title: "Children",
    body: (
      <p>
        Our courses are meant for learners aged 18 and above. If you are under 18, please submit
        an enquiry only with the consent and involvement of a parent or legal guardian. We do not
        knowingly collect data of children without verifiable parental consent.
      </p>
    ),
  },
  {
    id: "third-party-links",
    title: "Third-party links",
    body: (
      <p>
        Our website links to other sites such as WhatsApp and our parent brand Viralstan. We are
        not responsible for their privacy practices, so please read their policies separately.
      </p>
    ),
  },
  {
    id: "changes-grievance",
    title: "Changes and grievance officer",
    body: (
      <>
        <p>
          We may update this policy from time to time. The effective date at the top shows the
          latest version. Continued use of the website means you accept the updated policy.
        </p>
        <p>
          For privacy complaints, write to our Grievance Officer at{" "}
          <a href={`mailto:${email}`}>{email}</a>. We aim to acknowledge complaints within 48 hours
          and resolve them within 15 days.
        </p>
      </>
    ),
  },
];

export default function PrivacyPolicyPage() {
  return (
    <LegalPageLayout
      eyebrow="Legal Information"
      title="Privacy Policy"
      intro={`${siteConfig.name} respects your privacy. This policy explains what personal data we collect through ${siteConfig.domain}, why we collect it and the choices you have.`}
      currentHref="/privacy-policy"
      sections={sections}
    />
  );
}
