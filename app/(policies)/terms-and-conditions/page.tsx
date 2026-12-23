import Link from "next/link";
import { PolicyPage, policyMetadata } from "../PolicyPage";

const path = "/terms-and-conditions";
const heading = "Terms and conditions";
const summary = "Nanas connects people looking for care in The Bahamas with individual providers who offer those services.";
export const metadata = policyMetadata(path, heading, summary);

export default function TermsPage() {
  return (
    <PolicyPage {...{ path, heading, summary }}>
      <h2>Who provides the service?</h2>
      <p>
        The business behind Nanas trades as Comprehensive Home Care. Buyers use Nanas to request
        help for themselves, their families, pets or households. Providers describe their services,
        send quotes and carry out agreed visits. The marketplace covers child care, senior care,
        home healthcare, pet care, housekeeping and tutoring.
      </p>
      <h2>Using an account</h2>
      <p>
        Give accurate information and keep your sign-in details private. If you arrange care for
        someone else, make sure you have permission to share their information and arrange the visit.
        Keep names of children, exact addresses, contact details and medical records out of public
        descriptions. Read the <Link href="/privacy-policy">privacy policy</Link> before entering personal details.
      </p>
      <h2>Before agreeing to care</h2>
      <p>
        A profile or request does not reserve a provider. Discuss the tasks, timing, access needs,
        qualifications and total price. Providers should offer only work they are qualified and
        available to perform. Check which <Link href="/safety">verification steps</Link> appear on a profile.
        A badge or review cannot guarantee safety or a particular outcome.
      </p>
      <p>
        Some examples on the site are illustrative. Live payments are disabled. A test booking
        demonstrates the workflow and should never be relied on to arrange real care.
      </p>
      <h2>Requests, quotes and visits</h2>
      <p>
        Review the provider’s quote and the <Link href="/payment-policy">payment details</Link> before
        accepting. Check the booking record for confirmation. Use the visit code only with the
        expected provider at check-in. Confirm completion only after checking that the agreed work
        was done. See <Link href="/shipping-policy">how visits work</Link> and
        {" "}<Link href="/refund-policy">how to cancel or raise a dispute</Link>.
      </p>
      <h2>Conduct and reviews</h2>
      <p>
        Do not impersonate someone, submit misleading credentials, harass others or share private
        booking information publicly. Base reviews on your own eligible booking. Report unsafe
        behaviour, misleading profiles or inappropriate messages through the relevant report tool.
        Administrators can review reports and restrict accounts or content.
      </p>
      <h2 id="accessibility">Accessibility</h2>
      <p>
        If a screen is difficult to use, include the page name, device and what prevented you
        from completing the task in a support case. Avoid sharing sensitive screenshots.
      </p>
    </PolicyPage>
  );
}
