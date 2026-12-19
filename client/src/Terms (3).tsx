import SitePage from "@/components/SitePage";

export default function Terms() {
  return (
    <SitePage current="terms" title="Terms of use" intro="A few simple guidelines so everyone gets the most from Immigration Traveler.">
      <h2>What this site is for</h2>
      <p>Immigration Traveler is a friendly guide to visiting and living in Nigeria. Use it to plan your questions, understand the steps, and find official sources to confirm each one.</p>

      <h2>Using the information</h2>
      <p>Requirements depend on your nationality, purpose and circumstances, and they change over time. Always confirm the latest details with the official authority before you act.</p>

      <h2>Enquiries and checklists</h2>
      <ul>
        <li>Your enquiry is sent to us by email, so we can reply and help you plan.</li>
        <li>The checklist helps you prepare. It is a guide, not a list of documents we collect.</li>
        <li>Your original documents stay with you. Share them only with the official office that asks for them.</li>
      </ul>

      <h2>Fees</h2>
      <p>Government fees are paid directly to the official authority. If we ever offer a paid service, you will see the price and the provider before you pay.</p>

      <h2>Being respectful</h2>
      <p>Please keep your messages honest and respectful. Never send or request money or bank details through this site.</p>

      <h2>Our commitment</h2>
      <p>We do our best to keep the information clear and up to date. We can't guarantee any visa, residence or other outcome, but we'll always point you to where you can check.</p>

      <h2>Changes and contact</h2>
      <p>We may update these terms from time to time. Questions? Email <a href="mailto:enquirie.ng@gmail.com">enquirie.ng@gmail.com</a>, and we'll reply.</p>

      <p className="sp-muted">Last updated: 14 December 2026. These terms are being reviewed before final publication.</p>
    </SitePage>
  );
}
