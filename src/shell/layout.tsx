import { useState } from 'react';
import { Outlet } from 'react-router';

import { LoadingBackdrop } from './loading-backdrop';
import { Navbar } from './navbar';
import { Sidebar } from './sidebar';

export function Layout() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  return (
    <>
      <div className="wrapper">
        <Sidebar
          isOpen={isSidebarOpen}
          onNavigate={() => setIsSidebarOpen(false)}
        />
        <Navbar onToggleSidebar={() => setIsSidebarOpen(!isSidebarOpen)} />
        <main className="main-panel">
          <Outlet />
        </main>
      </div>
      <LoadingBackdrop />
    </>
  );
}
