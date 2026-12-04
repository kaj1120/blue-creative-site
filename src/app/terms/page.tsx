import type { Metadata } from "next";
import { Container } from "@/components/SectionLabel";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Terms and Conditions",
  description: "The terms and conditions for using bluecreativeus.com and for engaging Blue Creative on design, development and marketing projects.",
  path: "/terms",
});

export default function TermsPage() {
  return (
    <div className="pb-[100px] md:pb-[160px]">
      <Container className="pt-10 md:pt-[60px]">
        <div className="prose-bc prose-legal mx-auto max-w-[700px]">
          <h1 className="t-h2 !mt-0 text-ink">Terms &amp; Conditions</h1>

          <h2>1. Acceptance of Terms</h2>
          <p>By using our website or hiring us, you agree to be bound by these terms. If you don’t agree, please do not use the site or our services.</p>

          <h2>2. Services</h2>
          <p>
            We offer branding, design, development, and other creative services as outlined on our website or in your proposal. Specific project terms
            (timeline, scope, deliverables) will be agreed upon separately via contract or email.
          </p>

          <h2>3. Payments</h2>
          <p>
            Project pricing and payment terms will be clearly outlined before we begin. Payment is typically split into milestones. Late payments may result in
            project delays or additional fees.
          </p>

          <h2>4. Intellectual Property</h2>
          <p>Unless otherwise agreed:</p>
          <ul>
            <li>You own the final deliverables we create for you.</li>
            <li>We reserve the right to showcase work in our portfolio and marketing.</li>
          </ul>

          <h2>5. Client Responsibilities</h2>
          <p>To ensure smooth project delivery, you agree to:</p>
          <ul>
            <li>Provide necessary assets, access, and approvals on time</li>
            <li>Respond to communication within a reasonable timeframe</li>
          </ul>

          <h2>6. Cancellations &amp; Refunds</h2>
          <p>
            Either party can cancel a project with written notice. If cancelled mid-project, you may be responsible for payment proportional to the work
            completed.
          </p>

          <h2>7. Website Use</h2>
          <p>You agree not to use this site to distribute malware, spam, or infringe on any laws or rights.</p>

          <h2>8. Limitation of Liability</h2>
          <p>We are not liable for any damages resulting from the use of our website or services beyond the scope of the project agreement.</p>

          <h2>9. Governing Law</h2>
          <p>These terms are governed by the laws of CA, USA. Any disputes will be handled in the courts of that jurisdiction.</p>
        </div>
      </Container>
    </div>
  );
}
