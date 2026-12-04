import type { Metadata } from "next";
import { Container } from "@/components/SectionLabel";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Privacy Policy",
  description: "How Blue Creative collects, uses and protects information submitted through bluecreativeus.com and during client projects.",
  path: "/privacy",
});

export default function PrivacyPage() {
  return (
    <div className="pb-[100px] md:pb-[160px]">
      <Container className="pt-10 md:pt-[60px]">
        <div className="prose-bc prose-legal mx-auto max-w-[700px]">
          <h1 className="t-h2 !mt-0 text-ink">Privacy Policy</h1>

          <h2>1. Information We Collect</h2>
          <p>We collect information in two ways:</p>
          <ul>
            <li>
              <strong>Information you provide directly:</strong> When you contact us, submit a form, or hire us for services.
            </li>
            <li>
              <strong>Information collected automatically:</strong> Through cookies, analytics tools, and usage tracking when you browse our website.
            </li>
          </ul>

          <h2>2. How We Use Your Information</h2>
          <p>We use the information we collect to:</p>
          <ul>
            <li>Respond to your inquiries</li>
            <li>Provide and manage our services</li>
            <li>Improve our website and user experience</li>
            <li>Send occasional updates or marketing (only if you opt in)</li>
          </ul>

          <h2>3. Sharing Your Information</h2>
          <p>
            We don’t sell or rent your personal data. We may share your information with trusted third-party services we use (e.g. analytics, payment
            processors), only when necessary and under confidentiality.
          </p>

          <h2>4. Cookies &amp; Tracking</h2>
          <p>
            We use cookies to analyze site traffic and understand user behavior. You can disable cookies in your browser settings, but it may affect how the
            site functions.
          </p>

          <h2>5. Your Rights</h2>
          <p>Depending on your location, you may have the right to:</p>
          <ul>
            <li>Access the personal data we hold about you</li>
            <li>Request correction or deletion</li>
            <li>Withdraw consent for marketing communications</li>
          </ul>

          <h2>6. Data Security</h2>
          <p>We take reasonable measures to protect your data from unauthorized access, disclosure, or destruction.</p>

          <h2>7. Changes to This Policy</h2>
          <p>We may update this policy from time to time. We’ll post any changes on this page.</p>
        </div>
      </Container>
    </div>
  );
}
