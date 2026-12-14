import SitePage from "@/components/SitePage";

export default function Terms() {
  return (
    <SitePage current="terms" title="Terms of use">
      <div className="sp-note"><b>Draft for review.</b> These terms must be checked by a qualified lawyer in each country where the service is offered before they are relied on.</div>
      <h2>1. About this service</h2>
      <p>Immigration Traveler is an independent travel guide about visiting and living in Nigeria. It is not the Nigeria Immigration Service or any other government body, and it does not give legal advice.</p>
      <h2>2. Information, not decisions</h2>
      <p>Information on this site is general. Visa and residence requirements depend on nationality, purpose, duration and personal circumstances, and they change. Confirm current requirements with the official authority before you act.</p>
      <h2>3. Enquiries and checklists</h2>
      <ul>
        <li>An enquiry form sends your message and contact details to us by email. Sending it does not create an application.</li>
        <li>A document checklist shows what you may need to prepare. It is not a list of documents we accept, and it is not a submitted application.</li>
        <li>We do not accept passports, identity cards, bank statements or other identity documents through this site or by email.</li>
        <li>We do not guarantee any outcome, approval or eligibility.</li>
      </ul>
      <h2>4. Fees</h2>
      <p>Government fees are paid only to the official authority. We do not charge government fees. If any service is ever offered for a fee, the price and provider will be shown before you pay.</p>
      <h2>5. Acceptable use</h2>
      <p>Do not use the site to send false information, impersonate anyone, request or offer money or bank details, or harass others.</p>
      <h2>6. Liability</h2>
      <p>To the extent the law allows, we are not liable for decisions you make based on information on this site. Nothing here limits any right you have that cannot lawfully be limited.</p>
      <h2>7. Changes and contact</h2>
      <p>We may update these terms. Contact us at <a href="mailto:enquirie.ng@gmail.com">enquirie.ng@gmail.com</a>.</p>
      <p className="sp-muted">Last updated: 14 December 2026</p>
    </SitePage>
  );
}
