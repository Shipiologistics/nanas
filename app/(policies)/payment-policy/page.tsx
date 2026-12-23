import Link from "next/link";
import { PolicyPage, policyMetadata } from "../PolicyPage";

const path = "/payment-policy";
const heading = "Payment policy";
const summary = "Real payments are disabled. A simulated payment on Nanas creates a test record. No money moves between the buyer, provider or platform.";
export const metadata = policyMetadata(path, heading, summary);

export default function PaymentPage() {
  return (
    <PolicyPage {...{ path, heading, summary }}>
      <h2>How a quote works</h2>
      <p>
        Prices are shown in Bahamian dollars (BSD). Your budget tells providers what you intend
        to spend. A listed rate is a starting point. Review the quote for the agreed work,
        dates, duration, any travel charge, the Nanas protection fee and the total.
        Check the rate unit shown before comparing offers.
      </p>
      <h2>What happens when you accept?</h2>
      <p>
        Creating a draft or receiving a quote does not charge you. Eligible testers can accept
        a quote using the simulated payment option. If successful, the system creates a test
        booking and receipt. If payment is unavailable, a quote alone does not confirm a booking.
      </p>
      <p>
        Amounts shown as captured, held, released, refunded or available for withdrawal in the
        test flow are accounting examples. They do not represent a card charge, a bank deposit,
        an escrow balance or a provider payout.
      </p>
      <h2>Other features</h2>
      <p>
        Posting plans and conversation access may show a separate price. Review what access
        each option provides. A test purchase of either feature does not pay for a care visit.
        See the <Link href="/refund-policy">cancellation and refund policy</Link> for help
        with a booking or a separate purchase.
      </p>
      <h2>If someone requests payment</h2>
      <p>
        Do not send card numbers, banking passwords or security codes in a message. If someone
        claims to be collecting a Nanas payment, or you see an unexpected charge, check with
        your payment provider and report the issue through support.
      </p>
    </PolicyPage>
  );
}
