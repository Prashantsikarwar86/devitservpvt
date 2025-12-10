import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Index from "./pages/Index";
import Laptops from "./pages/Laptops";
import Desktops from "./pages/Desktops";
import Mobiles from "./pages/Mobiles";
import Bestsellers from "./pages/Bestsellers";
import NewArrivals from "./pages/NewArrivals";
import HotDeals from "./pages/HotDeals";
import Login from "./pages/Login";
import NotFound from "./pages/NotFound";
import Product from "./pages/Product";
import BrandCategoryPage from "./pages/BrandCategoryPage";
import MobileBrandPage from "./pages/MobileBrand";
import SearchPage from "./pages/Search";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Index />} />
          <Route path="/laptops" element={<Laptops />} />
          <Route path="/laptops/:brand" element={<BrandCategoryPage />} />
          <Route path="/desktops" element={<Desktops />} />
          <Route path="/mobiles" element={<Mobiles />} />
          <Route path="/mobiles/:brand" element={<MobileBrandPage />} />
          <Route path="/bestsellers" element={<Bestsellers />} />
          <Route path="/new-arrivals" element={<NewArrivals />} />
          <Route path="/hot-deals" element={<HotDeals />} />
          <Route path="/login" element={<Login />} />
          <Route path="/product/:id" element={<Product />} />
          <Route path="/search" element={<SearchPage />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
