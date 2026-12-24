import type { ReactNode } from "react";
import Sidebar from "./sidebar";
import Footer from "./footer";

// Shared page shell: fills at least the full screen height so the footer
// always sits at the bottom, even on pages with little content.
const Layout = ({ children }: { children: ReactNode }) => {
  return (
    <div className="relative isolate flex min-h-screen min-h-dvh flex-col bg-blue-300 overflow-x-hidden">
      <Sidebar />
      <main className="flex-1">{children}</main>
      <Footer />
    </div>
  );
};

export default Layout;
