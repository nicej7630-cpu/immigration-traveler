import { useEffect } from "react";
import { ArrowLeft, ArrowRight, Compass, LogOut, ShieldCheck, UserRound } from "lucide-react";
import { Link, useLocation } from "wouter";
import { useAuth } from "@/_core/hooks/useAuth";
import "./AccountPages.css";

export default function AccountDashboard() {
  const { loading, user, logout } = useAuth();
  const [, navigate] = useLocation();

  useEffect(() => {
    if (!loading && !user) navigate("/login", { replace: true });
  }, [loading, user, navigate]);

  const signOut = async () => {
    await logout();
    navigate("/", { replace: true });
  };

  if (loading || !user) {
    return (
      <main className="account-page">
        <div className="account-loading" role="status">Checking your account…</div>
      </main>
    );
  }

  const memberSince = user.createdAt
    ? new Intl.DateTimeFormat(undefined, { year: "numeric", month: "long" }).format(new Date(user.createdAt))
    : "—";

  return (
    <main className="account-page">
      <div className="account-topbar">
        <Link href="/" className="account-brand" aria-label="Immigration Traveler home">
          <span className="account-brand-mark"><Compass size={20} /></span>
          <span><strong>immigration</strong><small>traveler</small></span>
        </Link>
        <button className="account-signout" type="button" onClick={signOut}><LogOut size={15} /> Sign out</button>
      </div>

      <section className="account-dashboard" aria-labelledby="dashboard-title">
        <div className="dashboard-heading">
          <p className="account-eyebrow">IMMIGRATION TRAVELER · MY ACCOUNT</p>
          <h1 id="dashboard-title">Good to have you here{user.name ? `, ${user.name.split(" ")[0]}` : ""}.</h1>
          <p className="account-intro">This is your sign-in profile. Your travel and NIS guidance is available whether or not you sign in.</p>
        </div>

        <article className="profile-card">
          <div className="profile-card-heading">
            <span className="profile-icon"><UserRound size={19} /></span>
            <div><strong>Account details</strong><small>Information provided by your Manus sign-in</small></div>
          </div>
          <dl className="profile-fields">
            <div><dt>Name</dt><dd>{user.name || "Not provided"}</dd></div>
            <div><dt>Email</dt><dd>{user.email || "Not provided"}</dd></div>
            <div><dt>Member since</dt><dd>{memberSince}</dd></div>
            <div><dt>Sign-in</dt><dd>Manus</dd></div>
          </dl>
          <div className="profile-privacy"><ShieldCheck size={16} /><span>This dashboard shows only the basic account information linked to your own Manus sign-in. It is not an application tracker or a document vault.</span></div>
        </article>

        <div className="account-shortcuts">
          <Link href="/" className="account-shortcut"><span><strong>Nigeria travel guide</strong><small>Visa, residence and travel-planning information</small></span><ArrowRight size={17} /></Link>
          <Link href="/nis" className="account-shortcut"><span><strong>NIS public-source directory</strong><small>Browse the five selected public-information topics</small></span><ArrowRight size={17} /></Link>
        </div>
        <Link href="/" className="account-return-link"><ArrowLeft size={14} /> Return to Immigration Traveler</Link>
      </section>

      <footer className="account-footer">Your account does not submit applications or store immigration documents.</footer>
    </main>
  );
}
