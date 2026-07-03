import { Switch, Route, Router as WouterRouter } from "wouter";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "sonner";
import { GlobalStateProvider } from "@/context/GlobalStateContext";
import { Layout } from "@/components/layout/Layout";
import { ErrorBoundary } from "@/components/common/ErrorBoundary";

import Landing from "@/pages/Landing";
import Cart from "@/pages/Cart";
import Wishlist from "@/pages/Wishlist";
import PrivacyPolicy from "@/pages/PrivacyPolicy";
import TermsOfSale from "@/pages/TermsOfSale";
import ShippingReturns from "@/pages/ShippingReturns";
import NotFound from "@/pages/not-found";
import AdminDashboard from "@/pages/AdminDashboard";

const queryClient = new QueryClient();

function Router() {
  return (
    <Layout>
      <Switch>
        <Route path="/" component={Landing} />
        <Route path="/cart" component={Cart} />
        <Route path="/wishlist" component={Wishlist} />
        <Route path="/privacy-policy" component={PrivacyPolicy} />
        <Route path="/terms-of-sale" component={TermsOfSale} />
        <Route path="/shipping-returns" component={ShippingReturns} />
        <Route path="/admin" component={AdminDashboard} />
        <Route component={NotFound} />
        
      </Switch>
    </Layout>
  );
}

function App() {
  return (
    <GlobalStateProvider>
      <QueryClientProvider client={queryClient}>
        <WouterRouter>
          <ErrorBoundary>
            <Router />
          </ErrorBoundary>
        </WouterRouter>
        <Toaster position="bottom-right" richColors />
      </QueryClientProvider>
    </GlobalStateProvider>
  );
}

export default App;
