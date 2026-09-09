import type { Metadata } from "next";
import { Container } from "@/components/SectionLabel";

export const metadata: Metadata = { title: "Terms and Conditions" };

export default function TermsPage() {
  return (
    <div className="pb-[100px] md:pb-[160px]">
      <Container className="pt-10 md:pt-[60px]">
        <div className="prose-bc prose-legal mx-auto max-w-[700px]">
          <h1 className="t-h2 !mt-0 text-ink">Terms &amp; Conditions</h1>

          <h4>1. Acceptance of Terms</h4>
          <p>By using our website or hiring us, you agree to be bound by these terms. If you don’t agree, please do not use the site or our services.</p>

          <h4>2. Services</h4>
          <p>
            We offer branding, design, development, and other creative services as outlined on our website or in your proposal. Specific project terms
            (timeline, scope, deliverables) will be agreed upon separately via contract or email.
          </p>

          <h4>3. Payments</h4>
          <p>
            Project pricing and payment terms will be clearly outlined before we begin. Payment is typically split into milestones. Late payments may result in
            project delays or additional fees.
          </p>

          <h4>4. Intellectual Property</h4>
          <p>Unless otherwise agreed:</p>
          <ul>
            <li>You own the final deliverables we create for you.</li>
            <li>We reserve the right to showcase work in our portfolio and marketing.</li>
          </ul>

          <h4>5. Client Responsibilities</h4>
          <p>To ensure smooth project delivery, you agree to:</p>
          <ul>
            <li>Provide necessary assets, access, and approvals on time</li>
            <li>Respond to communication within a reasonable timeframe</li>
          </ul>

          <h4>6. Cancellations &amp; Refunds</h4>
          <p>
            Either party can cancel a project with written notice. If cancelled mid-project, you may be responsible for payment proportional to the work
            completed.
          </p>

          <h4>7. Website Use</h4>
          <p>You agree not to use this site to distribute malware, spam, or infringe on any laws or rights.</p>

          <h4>8. Limitation of Liability</h4>
          <p>We are not liable for any damages resulting from the use of our website or services beyond the scope of the project agreement.</p>

          <h4>9. Governing Law</h4>
          <p>These terms are governed by the laws of CA, USA. Any disputes will be handled in the courts of that jurisdiction.</p>
        </div>
      </Container>
    </div>
  );
}
