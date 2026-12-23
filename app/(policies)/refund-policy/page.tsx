import Link from "next/link";
import { PolicyPage, policyMetadata } from "../PolicyPage";

const path = "/refund-policy";
const heading = "Cancellation and refund policy";
const summary = "These examples describe the current test checkout. A simulated refund changes the booking record. It does not send money to a card or bank account.";
export const metadata = policyMetadata(path, heading, summary);

export default function RefundPage() {
  return (
    <PolicyPage {...{ path, heading, summary }}>
      <h2>How to cancel a confirmed booking</h2>
      <p>
        Open <strong>Bookings</strong>, choose the booking and open <strong>Details</strong>.
        Select <strong>Preview cancellation</strong> to see the fee and refund.
        Review both amounts before confirming. Opening the preview alone leaves the booking in place.
        If the fee changes, review a fresh preview.
      </p>
      <h2>What the test system calculates</h2>
      <p>
        For an eligible confirmed booking, the buyer’s cancellation fee depends on the time
        remaining until the scheduled start. The system rounds the fee to the nearest cent
        and subtracts it from the simulated booking total.
      </p>
      <table>
        <caption>Buyer cancellation examples for a BSD 100 booking</caption>
        <thead>
          <tr><th scope="col">Time before start</th><th scope="col">Fee</th><th scope="col">Refund</th></tr>
        </thead>
        <tbody>
          <tr><th scope="row">24 hours or more</th><td>0%</td><td>BSD 100</td></tr>
          <tr><th scope="row">6 hours to under 24 hours</th><td>10%</td><td>BSD 90</td></tr>
          <tr><th scope="row">Under 6 hours</th><td>25%</td><td>BSD 75</td></tr>
        </tbody>
      </table>
      <p>
        If the provider or an authorised administrator cancels an eligible confirmed booking,
        the test system applies no cancellation fee and records a full refund.
        These percentages are test settings. Live payment and refund terms have yet to be approved.
      </p>
      <h2>Missed visits and service disputes</h2>
      <p>
        If a provider does not arrive, the work differs from the agreement or the visit has
        already started, open the booking and choose <strong>Open dispute</strong> if available.
        Describe what happened, when it happened and the outcome you are requesting.
        If the option is missing, open a support case.
      </p>
      <p>
        A dispute starts a review. It does not automatically issue a refund.
        Outcomes in the test system include a full or partial refund, release of the
        recorded amount or no adjustment.
      </p>
      <h2>Posting plans and messaging</h2>
      <p>
        The visit cancellation table does not cover separate posting or conversation access
        purchases. For a duplicate entry or missing access, include the feature, date and receipt
        reference in a support case. See <Link href="/payment-policy">how test payments work</Link>.
      </p>
    </PolicyPage>
  );
}
