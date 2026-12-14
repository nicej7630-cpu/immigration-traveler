import SitePage from "@/components/SitePage";

export default function Contact() {
  return (
    <SitePage current="contact" title="Let's talk" intro="Got a question about your trip or your plans? We'd love to help. Choose whichever way is easiest for you.">
      <div className="sp-card">
        <h2>Email</h2>
        <p><a href="mailto:enquirie.ng@gmail.com">enquirie.ng@gmail.com</a></p>
        <p className="sp-muted">Keep passports and ID documents to yourself for now. A short email with your question is all we need.</p>
      </div>
      <div className="sp-card">
        <h2>Telegram</h2>
        <p>Prefer chatting? Send us a quick message on Telegram and we'll get back to you.</p>
        <a className="sp-btn tg" href="https://t.me/Travelerng" target="_blank" rel="noreferrer">Message @Travelerng on Telegram</a>
      </div>
      <div className="sp-card">
        <h2>Send a detailed enquiry</h2>
        <p>Tell us what you're planning. We'll show you what to prepare, and send your question straight to our inbox.</p>
        <a className="sp-btn" href={`${import.meta.env.BASE_URL}apply`}>Open the enquiry form</a>
      </div>
    </SitePage>
  );
}
