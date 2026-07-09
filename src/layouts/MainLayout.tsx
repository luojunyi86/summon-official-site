import { useState } from "react";
import { AnimatePresence } from "framer-motion";
import { Outlet, useLocation } from "react-router-dom";
import { SidebarNav } from "../components/layout/SidebarNav";
import { MobileNav } from "../components/layout/MobileNav";
import { WeChatModal } from "../components/interactive/WeChatModal";
import { ScrollToTop } from "../components/routing/ScrollToTop";
import { PageTransition } from "../components/routing/PageTransition";

export type BookingOutletContext = {
  openWechat: () => void;
};

export function MainLayout() {
  const [wechatOpen, setWechatOpen] = useState(false);
  const location = useLocation();
  const openWechat = () => setWechatOpen(true);

  return (
    <>
      <ScrollToTop />
      <SidebarNav />
      <MobileNav />
      <main className="site-main">
        <AnimatePresence mode="wait">
          <PageTransition key={location.pathname}>
            <Outlet context={{ openWechat } satisfies BookingOutletContext} />
          </PageTransition>
        </AnimatePresence>
      </main>
      <WeChatModal open={wechatOpen} onClose={() => setWechatOpen(false)} />
    </>
  );
}
