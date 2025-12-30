import { Toaster } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/NotFound";
import { Route, Switch } from "wouter";
import ErrorBoundary from "./components/ErrorBoundary";
import { ThemeProvider } from "./contexts/ThemeContext";
import Dashboard from "./pages/Dashboard";
import Sidebar from "./components/Sidebar";



import Inventory from "@/pages/Inventory";
import Alerts from "@/pages/Alerts";
import Warehouse from "@/pages/Warehouse";
import Settings from "@/pages/Settings";
import { useLocation } from "wouter";

function Router() {
  const [location, setLocation] = useLocation();

  // Derive active module from current location
  const activeModule = location === '/' || location === ''
    ? 'dashboard'
    : location.split('/')[1] || 'dashboard';

  const handleModuleChange = (module: string) => {
    const path = module === 'dashboard' ? '/' : `/${module}`;
    setLocation(path);
  };

  return (
    <div className="flex h-screen bg-background">
      <Sidebar activeModule={activeModule} onModuleChange={handleModuleChange} />

      <main className="flex-1 overflow-auto lg:ml-64">
        <div className="p-4 md:p-8">
          <Switch>
            <Route path="/" component={Dashboard} />
            <Route path="/inventory" component={Inventory} />
            <Route path="/alerts" component={Alerts} />
            <Route path="/warehouse" component={Warehouse} />
            <Route path="/settings" component={Settings} />
            <Route path="/404" component={NotFound} />
            {/* Final fallback route */}
            <Route component={NotFound} />
          </Switch>
        </div>
      </main>
    </div>
  );
}

function App() {
  return (
    <ErrorBoundary>
      <ThemeProvider
        defaultTheme="light"
      >
        <TooltipProvider>
          <Toaster />
          <Router />
        </TooltipProvider>
      </ThemeProvider>
    </ErrorBoundary>
  );
}

export default App;
