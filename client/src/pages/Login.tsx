import { useState } from "react";
import { ArrowLeft, ArrowRight, Compass, ShieldCheck } from "lucide-react";
import { Link } from "wouter";
import { startLogin } from "@/const";
import { useAuth } from "@/_core/hooks/useAuth";
import "./AccountPages.css";

export default function Login() {
  const { loading, user } = useAuth();
  const [loginError, setLoginError] = useState("");

  const beginSignIn = () => {
    setLoginError("");
    try {
      startLogin();
    } catch {
      setLoginError("Manus sign-in is not available right now. Please try again later.");
    }
  };

  return (
    <main className="account-page">
      <div className="account-topbar">
        <Link href="/" className="account-brand" aria-label="Immigration Traveler home">
          <span className="account-brand-mark"><Compass size={20} /></span>
          <span><strong>immigration</strong><small>traveler</small></span>
        </Link>
        <Link href="/" className="account-back-link"><ArrowLeft size={15} /> Back to travel guide</Link>
      </div>

      <section className="account-card login-card" aria-labelledby="login-title">
        <div className="account-card-mark"><Compass size={24} strokeWidth={1.6} /></div>
        <p className="account-eyebrow">YOUR IMMIGRATION TRAVELER ACCOUNT</p>
        {user ? (
          <>
            <h1 id="login-title">You’re already signed in.</h1>
            <p className="account-intro">Continue to your account dashboard to review your sign-in details.</p>
            <Link className="account-primary-button" href="/dashboard">Go to my account <ArrowRight size={17} /></Link>
          </>
        ) : (
          <>
            <h1 id="login-title">Your travel planning, together.</h1>
            <p className="account-intro">Sign in with Manus to access your Immigration Traveler account. New here? Continue with Manus and create an account there, then return to your dashboard.</p>
            <button className="account-primary-button" onClick={beginSignIn} disabled={loading} type="button">
              Continue with Manus <ArrowRight size={17} />
            </button>
            {loginError && <p className="account-error" role="alert">{loginError}</p>}
            <div className="account-security-note"><ShieldCheck size={16} /><span>We use Manus sign-in. Immigration Traveler does not ask you for a separate password.</span></div>
          </>
        )}
        <div className="account-public-note">
          <strong>Guidance remains open to everyone.</strong>
          <span>Sign-in is for your account only. You can browse the Nigeria travel guides and NIS directory without an account.</span>
        </div>
        <Link href="/nis" className="account-text-link">Explore the NIS directory <ArrowRight size={14} /></Link>
      </section>

      <footer className="account-footer">Independent information · Not a government service</footer>
    </main>
  );
}
