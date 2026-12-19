import { Toaster } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/NotFound";
import { Route, Switch, Router as WouterRouter } from "wouter";
import ErrorBoundary from "./components/ErrorBoundary";
import { ThemeProvider } from "./contexts/ThemeContext";
import Home from "./pages/Home";
import { SITE_BASE, STATIC_SITE } from "@/lib/site";
import NisDirectory from "./pages/NisDirectory";
import Login from "./pages/Login";
import AccountDashboard from "./pages/AccountDashboard";
import Apply from "./pages/Apply";
import Contact from "./pages/Contact";
import Terms from "./pages/Terms";
import Privacy from "./pages/Privacy";

function Paused() {
  return (
    <main style={{ minHeight: "100vh", display: "grid", placeItems: "center", padding: 24, textAlign: "center" }}>
      <div>
        <h1>Accounts are paused</h1>
        <p>Sign-in and account pages are not available on this public version of Immigration Traveler. The travel guide and the NIS directory remain available.</p>
        <p><a href={SITE_BASE}>Back to Immigration Traveler</a></p>
      </div>
    </main>
  );
}

function Router() {
  return (
    <Switch>
      <Route path={"/"} component={Home} />
      <Route path={"/nis"} component={NisDirectory} />
      <Route path={"/apply"} component={Apply} />
      <Route path={"/contact"} component={Contact} />
      <Route path={"/terms"} component={Terms} />
      <Route path={"/privacy"} component={Privacy} />
      {STATIC_SITE ? <Route path={"/login"} component={Paused} /> : <Route path={"/login"} component={Login} />}
      {STATIC_SITE ? <Route path={"/dashboard"} component={Paused} /> : <Route path={"/dashboard"} component={AccountDashboard} />}
      <Route path={"/404"} component={NotFound} />
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <ErrorBoundary>
      <ThemeProvider defaultTheme="dark">
        <TooltipProvider>
          <Toaster />
          <WouterRouter base={SITE_BASE.replace(/\/$/, "")}>
            <Router />
          </WouterRouter>
        </TooltipProvider>
      </ThemeProvider>
    </ErrorBoundary>
  );
}

export default App;
