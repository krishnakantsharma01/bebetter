import { Toaster } from "@/components/ui/toaster.jsx";
import { Toaster as Sonner } from "@/components/ui/sonner.jsx";
import { TooltipProvider } from "@/components/ui/tooltip.jsx";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import DashboardLayout from "./components/layout/DashboardLayout.jsx";
import Login from "./pages/Login.jsx";
import Dashboard from "./pages/Dashboard.jsx";
import Wallet from "./pages/Wallet.jsx";
import MedicalRecords from "./pages/MedicalRecords.jsx";
import UniversalID from "./pages/UniversalID.jsx";
import Catalog from "./pages/Catalog.jsx";
import GiftCards from "./pages/GiftCards.jsx";
import Backoffice from "./pages/Backoffice.jsx";
import Telehealth from "./pages/Telehealth.jsx";
import NotFound from "./pages/NotFound.jsx";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Routes>
          <Route path="/login" element={<Login />} />
          <Route element={<DashboardLayout />}>
            <Route path="/" element={<Dashboard />} />
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/wallet" element={<Wallet />} />
            <Route path="/medical-records" element={<MedicalRecords />} />
            <Route path="/universal-id" element={<UniversalID />} />
            <Route path="/catalog" element={<Catalog />} />
            <Route path="/gift-cards" element={<GiftCards />} />
            <Route path="/backoffice" element={<Backoffice />} />
            <Route path="/telehealth" element={<Telehealth />} />
          </Route>
          {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;