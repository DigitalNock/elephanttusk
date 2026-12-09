'use client';

import SiteProvider from './SiteProvider';
import Navbar from './Navbar';
import Footer from './Footer';
import FloatingButtons from './FloatingButtons';

/** Header, footer, floating buttons and enquiry popup from the home page, for inner pages. */
export default function SiteShell({ children }) {
  return (
    <SiteProvider>
      <Navbar />
      <main className="ip">{children}</main>
      <Footer />
      <FloatingButtons />
    </SiteProvider>
  );
}
