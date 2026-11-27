import { BrowserRouter, Routes, Route } from "react-router-dom";
import { HelmetProvider } from "react-helmet-async";
import Index from "./pages/Index";
import Blog from "./pages/Blog";
import BlogPost from "./pages/BlogPost";
import NotFound from "./pages/NotFound";
import ServicePage from "./pages/ServicePage";
import { services } from "./content/services";
import ScrollToTop from "./components/ScrollToTop";

export const AppRoutes = () => (
  <Routes>
    <Route path="/" element={<Index />} />
    <Route path="/blog" element={<Blog />} />
    <Route path="/blog/:slug" element={<BlogPost />} />
    {services.map((s) => (
      <Route key={s.slug} path={`/${s.slug}`} element={<ServicePage slug={s.slug} />} />
    ))}
    {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
    <Route path="*" element={<NotFound />} />
  </Routes>
);

// Toasts, tooltips and react-query were wired by the template but never used; dropped to cut JS.
export const AppShell = ({ children }: { children: React.ReactNode }) => <>{children}</>;

const App = () => (
  <HelmetProvider>
    <AppShell>
      <BrowserRouter>
        <ScrollToTop />
        <AppRoutes />
      </BrowserRouter>
    </AppShell>
  </HelmetProvider>
);

export default App;
