import Link from "next/link";
import { PolicyPage, policyMetadata } from "../PolicyPage";

const path = "/privacy-policy";
const heading = "Privacy policy";
const summary = "This notice explains how Nanas uses information when you look for care, offer services, manage a booking or ask for help.";
export const metadata = policyMetadata(path, heading, summary);

export default function PrivacyPage() {
  return (
    <PolicyPage {...{ path, heading, summary }}>
      <h2>Information you provide</h2>
      <ul>
        <li><strong>Account details.</strong> Your name, email or phone number, sign-in information,
          account role and notification preferences help you access and manage your account.</li>
        <li><strong>Care requests.</strong> We use the type of help, recipient details, preferences,
          schedule, area, budget and service address to match requests and coordinate visits.</li>
        <li><strong>Provider records.</strong> These can include a photo, biography, services, rates,
          availability, coverage, identification documents, credentials and review status.</li>
        <li><strong>Activity.</strong> We record quotes, bookings, messages, visit updates, reviews,
          support cases, disputes and transaction records. Current
          {" "}<Link href="/payment-policy">test payment records</Link> do not represent real charges.</li>
      </ul>
      <h2>Children, household members and emergency contacts</h2>
      <p>
        Only enter information you have permission to share. A request may include a child’s
        birth month and year, an adult’s age range or a household member’s support needs.
        Use a private label where available. Keep identifying information, diagnoses,
        documents and access codes out of public text and reviews.
      </p>
      <p>
        Obtain the person’s consent before adding them as an emergency contact.
        If you select that contact for a booking, the assigned provider can access the
        contact details when the booking permits. You can revoke consent for future access.
      </p>
      <h2>Who can see what?</h2>
      <p>
        Public provider profiles can show a display name, photo, biography, services,
        rates, general coverage, verification indicators and published reviews.
        Eligible providers can see request summaries, including the general area and schedule.
        The exact visit address is for booking coordination with the confirmed provider.
      </p>
      <p>
        Conversation participants can read messages according to their access.
        Authorised staff can review verification documents, reports and relevant communications
        to handle support, safety, moderation and disputes. Access to case-related messages
        is logged. We use operational records to monitor activity and investigate problems.
      </p>
      <h2>Technology and storage</h2>
      <p>
        Nanas uses Supabase for accounts, database records and file storage. The upload
        tools also use Cloudinary for images. Profile pictures can be public. Verification
        images use restricted delivery and credential PDFs use private storage.
        Service providers supporting hosting and notifications may process information
        needed to operate those features.
      </p>
      <p>
        The website uses browser storage to keep you signed in and carry a care request
        draft through sign-in. Some upload retry details are saved for the browser session.
        Sign out on a shared device. Clearing browser storage can remove an unfinished draft
        or sign you out, but does not delete records already submitted to Nanas.
      </p>
      <h2>Your choices and requests</h2>
      <p>
        Open <strong>Account</strong> to manage available notification preferences,
        request a data export or request account deletion. You may be asked to sign in
        again. To correct information you cannot edit, open a support case.
      </p>
      <p>
        A deletion request goes through review. It does not immediately erase every record.
        Booking, dispute, safety and transaction records may need separate review.
        Retention periods and the handling of backup copies still need confirmation
        before this notice takes effect.
      </p>
    </PolicyPage>
  );
}
