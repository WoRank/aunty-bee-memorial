import { useState } from "react";
import { Navigate, Route, Routes } from "react-router-dom";
import { QueryClientProvider } from "@tanstack/react-query";
import { queryClient } from "./lib/queryClient";
import { getToken } from "./lib/api";
import { MenuContext } from "./lib/MenuContext";
import BottomNav from "./components/layout/BottomNav";
import SideDrawer from "./components/layout/SideDrawer";
import InstallPrompt from "./components/ui/InstallPrompt";
import OfflineBanner from "./components/ui/OfflineBanner";
import GuestGate from "./routes/GuestGate";
import Home from "./routes/Home";
import Service from "./routes/Service";
import Tributes from "./routes/Tributes";
import Biography from "./routes/Biography";
import Rsvp from "./routes/Rsvp";
import OrderOfService from "./routes/OrderOfService";
import Location from "./routes/Location";
import Gallery from "./routes/Gallery";
import Admin from "./routes/Admin";
import Announcements from "./routes/Announcements";
import Live from "./routes/Live";
import Donate from "./routes/Donate";
import Condolences from "./routes/Condolences";

function RequireAuth({ children }: { children: React.ReactNode }) {
  if (!getToken()) return <Navigate to="/guest" replace />;
  return <>{children}</>;
}

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const authed = !!getToken();

  return (
    <QueryClientProvider client={queryClient}>
      <MenuContext.Provider value={{ openMenu: () => setMenuOpen(true) }}>
        <div className="min-h-[100dvh] pb-24">
          <Routes>
            <Route path="/guest" element={<GuestGate />} />
            <Route path="/" element={<RequireAuth><Home /></RequireAuth>} />
            <Route path="/service" element={<RequireAuth><Service /></RequireAuth>} />
            <Route path="/tributes" element={<RequireAuth><Tributes /></RequireAuth>} />
            <Route path="/biography" element={<RequireAuth><Biography /></RequireAuth>} />
            <Route path="/rsvp" element={<RequireAuth><Rsvp /></RequireAuth>} />
            <Route path="/order-of-service" element={<RequireAuth><OrderOfService /></RequireAuth>} />
            <Route path="/location" element={<RequireAuth><Location /></RequireAuth>} />
            <Route path="/gallery" element={<RequireAuth><Gallery /></RequireAuth>} />
            <Route path="/admin" element={<RequireAuth><Admin /></RequireAuth>} />
            <Route path="/condolences" element={<RequireAuth><Condolences /></RequireAuth>} />
            <Route path="/announcements" element={<RequireAuth><Announcements /></RequireAuth>} />
            <Route path="/live" element={<RequireAuth><Live /></RequireAuth>} />
            <Route path="/donate" element={<RequireAuth><Donate /></RequireAuth>} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </div>

        {authed && <BottomNav />}
        <OfflineBanner />
        <InstallPrompt />
        <SideDrawer open={menuOpen} onClose={() => setMenuOpen(false)} />
      </MenuContext.Provider>
    </QueryClientProvider>
  );
}
