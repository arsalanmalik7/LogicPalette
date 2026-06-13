import React, { useEffect } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import Header from './Header';
import Footer from './Footer';

const Layout = () => {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (!hash) {
      window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
    }
  }, [pathname, hash]);

  return (
    <div className="relative min-h-screen flex flex-col bg-ink text-slate-200 font-sans antialiased selection:bg-cyan-soft/25">
      {/* Global blueprint backdrop */}
      <div className="pointer-events-none fixed inset-0 -z-10 bg-ink">
        <div className="absolute inset-0 bg-blueprint-fine opacity-60" />
        <div className="absolute left-1/2 top-0 h-[480px] w-[820px] -translate-x-1/2 rounded-full bg-electric/10 blur-[120px]" />
        <div className="absolute bottom-0 right-0 h-[420px] w-[520px] rounded-full bg-cyan-soft/5 blur-[120px]" />
      </div>

      <Header />
      <main className="flex-grow">
        <Outlet />
      </main>
      <Footer />
    </div>
  );
};

export default Layout;
