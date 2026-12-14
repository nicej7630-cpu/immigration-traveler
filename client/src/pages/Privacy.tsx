import SitePage from "@/components/SitePage";

export default function Privacy() {
  return (
    <SitePage current="privacy" title="Privacy notice">
      <div className="sp-note"><b>Draft for review.</b> This notice must be checked for compliance with the data protection law of each country where the service is offered, before it is relied on.</div>
      <h2>1. Who we are</h2>
      <p>Immigration Traveler operates this site. Questions about your data: <a href="mailto:enquirie.ng@gmail.com">enquirie.ng@gmail.com</a>.</p>
      <h2>2. What we collect</h2>
      <ul>
        <li><b>Enquiry details:</b> your name, email address, optional phone number, the service you asked about, and your message.</li>
        <li><b>Checklist acknowledgement:</b> that you read the checklist and understood we do not accept identity documents.</li>
        <li><b>Technical details</b> needed to deliver the form and keep the site secure.</li>
      </ul>
      <p>We do not ask for, and you must not send, passports, identity cards, bank statements or other identity documents.</p>
      <h2>3. Why we use it</h2>
      <p>To reply to your enquiry, and to keep the site secure. We do not use enquiry details for advertising.</p>
      <h2>4. Who receives it</h2>
      <p>Enquiries are delivered by Web3Forms to our email inbox. We do not sell your information.</p>
      <h2>5. How long we keep it</h2>
      <p>We keep enquiry emails as long as needed to reply and keep a record, then delete them. You can ask us to delete yours at any time.</p>
      <h2>6. Your rights</h2>
      <p>You can ask to see, correct or delete the information we hold about you, and object to how it is used. You can also complain to the data protection authority in your country.</p>
      <h2>7. Security and changes</h2>
      <p>We take reasonable steps to protect enquiries. No online service is completely secure, so avoid sending details you do not need to share. We may update this notice; the date below shows the latest version.</p>
      <p className="sp-muted">Last updated: 14 December 2026</p>
    </SitePage>
  );
}
