import { useState } from "react";
import SitePage from "@/components/SitePage";
import { SITE_BASE } from "@/lib/site";

// Paste your Web3Forms access key here (sent to enquirie.ng@gmail.com). The form stays off until it's pasted.
const WEB3FORMS_KEY = "8f69288a-1b0a-4257-9907-8755694af113";

const CHECKLISTS: Record<string, string[]> = {
  "Visiting Nigeria": ["Passport valid for the planned stay, with blank pages (keep the original)", "Details of your planned stay, such as an invitation letter or hotel booking", "Proof of funds for the trip (keep the original, or a copy for your own records)", "Itinerary and return or onward travel details", "Photographs to the size required by the official application"],
  "Work and business": ["Passport valid for the planned stay", "Letter from the employer or business describing the role and purpose", "Qualifications and professional records relevant to the work", "Evidence of the business or employer in Nigeria, as the official guidance requires"],
  "Study": ["Passport valid for the planned stay", "Admission letter from the school or institution", "Evidence of payment or sponsorship for fees and living costs", "Academic records and certificates"],
  "Moving to join family": ["Passport valid for the planned stay", "Evidence of the family relationship (for example, birth or marriage certificates)", "Details of the family member in Nigeria", "Evidence of the purpose and the home where you will stay"],
  "Residence and CERPAC": ["Passport valid for the planned stay", "Evidence of the purpose of residence and its duration", "Records needed for the residence class you are considering (check the official NIS guidance for that class)", "Details of any sponsor or employer in Nigeria, as the official guidance requires"],
  "Travel documents": ["Current passport or the travel document you hold", "Previous passports, if you have them", "Records of any name change, such as a marriage certificate", "Photographs to the size required by the official application"],
  "Other": ["Tell us your situation in your message, and we will point you to the right official source"],
};

export default function Apply() {
  const [service, setService] = useState("");
  const [status, setStatus] = useState("");
  const [busy, setBusy] = useState(false);
  const [ready, setReady] = useState<Record<number, boolean>>({});
  const items = service ? CHECKLISTS[service] : undefined;
  const doneCount = items ? items.filter((_, i) => ready[i]).length : 0;
  const pickService = (value: string) => { setService(value); setReady({}); };

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form).entries());
    if (data.botcheck) return;
    if (WEB3FORMS_KEY.startsWith("PASTE")) {
      setStatus("Our enquiry form is almost ready. In the meantime, email us at enquirie.ng@gmail.com and we'll reply.");
      return;
    }
    setBusy(true);
    setStatus("Sending…");
    try {
      const r = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({ ...data, access_key: WEB3FORMS_KEY, subject: "New enquiry from Immigration Traveler" }),
      });
      const j = await r.json();
      if (j.success) { form.reset(); setService(""); setStatus("Thank you. Your enquiry has been sent. We will reply by email."); }
      else setStatus("Your enquiry could not be sent. Please try again, or email enquirie.ng@gmail.com.");
    } catch {
      setStatus("Network problem. Please try again, or email enquirie.ng@gmail.com.");
    } finally { setBusy(false); }
  }

  return (
    <SitePage current="apply" title="Tell us what you need" intro="Pick the service you have in mind. We'll show you the documents people usually prepare for it, so you can start planning with confidence. Then send us your question, and we'll reply by email.">
      <div className="sp-note"><b>Keep your documents private.</b> This form takes your question only, not files. Please leave passport and ID numbers out of your message.</div>
      <form className="sp-card sp-form" onSubmit={submit}>
        <input type="hidden" name="access_key" value={WEB3FORMS_KEY} />
        <input type="checkbox" name="botcheck" style={{ display: "none" }} tabIndex={-1} autoComplete="off" />

        <label htmlFor="name">Full name *<input id="name" name="name" autoComplete="name" required /></label>
        <label htmlFor="email">Email address *<input id="email" name="email" type="email" autoComplete="email" required /></label>
        <label htmlFor="phone">Phone number (optional)<input id="phone" name="phone" type="tel" autoComplete="tel" /></label>

        <label htmlFor="service">Service you are asking about *
          <select id="service" name="service" required value={service} onChange={(e) => pickService(e.target.value)}>
            <option value="">Choose one</option>
            {Object.keys(CHECKLISTS).map((s) => <option key={s} value={s}>{s}</option>)}
          </select>
        </label>

        {items && (
          <div className="sp-card" style={{ marginTop: 16 }}>
            <h2 style={{ marginTop: 0, fontSize: 18 }}>Documents you may need to prepare</h2>
            <p className="sp-muted">For {service.toLowerCase()}, tick what you already have:</p>
            <ul className="sp-tick">
              {items.map((item, i) => (
                <li key={item}>
                  <label className="sp-check"><input type="checkbox" checked={!!ready[i]} onChange={(e) => setReady((r) => ({ ...r, [i]: e.target.checked }))} /> {item}</label>
                </li>
              ))}
            </ul>
            <div className="sp-progress" aria-live="polite">
              <div className="sp-progress-bar" style={{ width: `${Math.round((doneCount / items.length) * 100)}%` }} />
            </div>
            <p className="sp-muted">You have {doneCount} of {items.length} ready{doneCount === items.length ? " — great work!" : "."}</p>
            <p className="sp-muted">Your exact list depends on your nationality and reason for travel. Check the latest official guidance for your case, and keep your originals safe.</p>
          </div>
        )}

        <label htmlFor="message">Your question *
          <textarea id="message" name="message" required placeholder="Tell us briefly what you want to know. Do not include passport or ID numbers." />
        </label>

        <label className="sp-check"><input type="checkbox" name="checklist_acknowledged" value="yes" required /> I have read the checklist and I understand what to prepare.</label>
        <label className="sp-check"><input type="checkbox" name="privacy_consent" value="yes" required /> I agree to the <a href={`${SITE_BASE}privacy`}>Privacy notice</a>, and I confirm I am 18 or older.</label>

        <button className="sp-btn" type="submit" disabled={busy} style={{ marginTop: 18, border: 0 }}>Send enquiry</button>
        <p className="sp-status" role="status">{status}</p>
        <p className="sp-muted" style={{ marginTop: 14 }}>Prefer chatting? Message us on Telegram at <a href="https://t.me/Travelerng" target="_blank" rel="noreferrer">@Travelerng</a> for a quick answer.</p>
      </form>
    </SitePage>
  );
}
