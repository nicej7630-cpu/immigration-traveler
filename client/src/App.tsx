import { Toaster } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/NotFound";
import { Route, Switch } from "wouter";
import ErrorBoundary from "./components/ErrorBoundary";
import { ThemeProvider } from "./contexts/ThemeContext";
import Home from "./pages/Home";
import { SITE_BASE, STATIC_SITE } from "@/lib/site";
import { Router as WouterRouter } from "wouter";
import NisDirectory from "./pages/NisDirectory";
import Login from "./pages/Login";
import AccountDashboard from "./pages/AccountDashboard";

// NOTE: About pages
// - When the app has many pages, lazy-load them instead of importing each one above:
//   `const Foo = lazy(() => import("./pages/Foo"))`, and wrap `<Switch>` in `<Suspense>`
// - A page imported above is fetched on every load, and Preview requests each source file
//   separately, so the number of requests grows with the number of pages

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
  // make sure to consider if you need authentication for certain routes
  return (
    <Switch>
      <Route path={"/"} component={Home} />
      <Route path={"/nis"} component={NisDirectory} />
      {STATIC_SITE ? <Route path={"/login"} component={Paused} /> : <Route path={"/login"} component={Login} />}
      {STATIC_SITE ? <Route path={"/dashboard"} component={Paused} /> : <Route path={"/dashboard"} component={AccountDashboard} />}
      <Route path={"/404"} component={NotFound} />
      {/* Final fallback route */}
      <Route component={NotFound} />
    </Switch>
  );
}

// NOTE: About Theme
// - First choose a default theme according to your design style (dark or light bg), than change color palette in index.css
//   to keep consistent foreground/background color across components
// - If you want to make theme switchable, pass `switchable` ThemeProvider and use `useTheme` hook

function App() {
  return (
    <ErrorBoundary>
      <ThemeProvider
        defaultTheme="dark"
        // switchable
      >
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
