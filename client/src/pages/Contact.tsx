import SitePage from "@/components/SitePage";

export default function Contact() {
  return (
    <SitePage current="contact" title="Contact us" intro="Questions about the guide, or about how to send an enquiry? Write to us, and we reply on working days.">
      <div className="sp-card">
        <h2>Email</h2>
        <p><a href="mailto:enquirie.ng@gmail.com">enquirie.ng@gmail.com</a></p>
        <p className="sp-muted">Please do not send passports, identity cards or other identity documents by email. We will not accept them.</p>
      </div>
      <div className="sp-card">
        <h2>Telegram</h2>
        <p>Message us on Telegram for general questions. Do not send identity documents there either.</p>
        <a className="sp-btn tg" href="https://t.me/Travelerng" target="_blank" rel="noreferrer">Message @Travelerng on Telegram</a>
      </div>
      <div className="sp-card">
        <h2>Send a detailed enquiry</h2>
        <p>For a detailed question, use the enquiry form. It shows the documents you may need to prepare for your service.</p>
        <a className="sp-btn" href={`${import.meta.env.BASE_URL}apply`}>Open the enquiry form</a>
      </div>
    </SitePage>
  );
}
