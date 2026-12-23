import Link from "next/link";
import { PolicyPage, policyMetadata } from "../PolicyPage";

const path = "/shipping-policy";
const heading = "Shipping and service delivery";
const summary = "Nanas arranges services in The Bahamas. We do not sell or ship physical products. Parcel shipping, tracking and physical returns do not apply.";
export const metadata = policyMetadata(path, heading, summary);

export default function ShippingPage() {
  return (
    <PolicyPage {...{ path, heading, summary }}>
      <h2>Where and when care takes place</h2>
      <p>
        Choose the service area, date and time when creating a request. Times in the request
        form use local time in The Bahamas. Availability depends on the provider’s coverage,
        schedule and the work requested. Check the location, visit times and any recurring
        schedule in the booking details.
      </p>
      <p>
        The service address tells a provider where the visit takes place. A travel charge
        in a quote relates to the provider’s journey. There is no parcel delivery charge.
        Keep the exact address and access instructions out of public descriptions.
      </p>
      <h2>How to check a visit</h2>
      <p>
        A request or quote alone does not confirm a visit. Check the booking status and
        use the visit code for check-in with the expected provider. The provider checks
        out after the work and the buyer can review completion. A simulated booking
        is for testing only. Do not expect a provider to attend a test booking.
      </p>
      <h2>Online features</h2>
      <p>
        Posting a request or unlocking a conversation changes what is available in your
        account. No package is sent. If access is missing, check the account and receipt
        you used and open a support case.
      </p>
      <h2>Changes or missed visits</h2>
      <p>
        For a delay, missed visit or cancellation, use the booking details and follow
        the <Link href="/refund-policy">cancellation and dispute steps</Link>.
      </p>
    </PolicyPage>
  );
}
