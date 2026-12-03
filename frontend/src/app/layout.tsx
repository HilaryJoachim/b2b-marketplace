import type { Metadata } from "next";
import Script from "next/script";
import "./globals.css";
import Navbar from "@/components/navbar";
import Footer from "@/components/Footer";
import Providers from "@/components/Providers";

export const metadata: Metadata = {
  title: "B2B Marketplace | Smart. Fast. Affordable.",
  description: "Connecting African businesses to global sellers with trust and speed.",
};

const EXTENSION_CLEANUP_SCRIPT = `
(function () {
  var attr = "bis_skin_checked";
  var seen = typeof WeakSet !== "undefined" ? new WeakSet() : null;
  function cleanNode(node) {
    if (!node || node.nodeType !== 1) return;
    if (node.hasAttribute(attr) && (!seen || !seen.has(node))) {
      if (seen) seen.add(node);
      node.removeAttribute(attr);
    }
    if (node.querySelectorAll) {
      var list = node.querySelectorAll("[" + attr + "]");
      for (var i = 0; i < list.length; i++) {
        var el = list[i];
        if (!seen || !seen.has(el)) {
          if (seen) seen.add(el);
          el.removeAttribute(attr);
        }
      }
    }
  }
  cleanNode(document.documentElement);
  if (typeof MutationObserver !== "undefined") {
    var mo = new MutationObserver(function (mutations) {
      for (var i = 0; i < mutations.length; i++) {
        var m = mutations[i];
        if (m.type === "attributes" && m.attributeName === attr) {
          cleanNode(m.target);
        } else if (m.addedNodes) {
          for (var j = 0; j < m.addedNodes.length; j++) {
            cleanNode(m.addedNodes[j]);
          }
        }
      }
    });
    mo.observe(document.documentElement, {
      attributes: true,
      attributeFilter: [attr],
      childList: true,
      subtree: true,
    });
    document.addEventListener("DOMContentLoaded", function () {
      cleanNode(document.documentElement);
    }, { once: true });
    window.addEventListener("load", function () {
      cleanNode(document.documentElement);
      setTimeout(function () { mo.disconnect(); }, 1500);
    }, { once: true });
  }
})();
`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth" suppressHydrationWarning>
      <body suppressHydrationWarning className="antialiased min-h-screen flex flex-col">
        <Script
          id="strip-extension-hydration-attrs"
          strategy="beforeInteractive"
          dangerouslySetInnerHTML={{ __html: EXTENSION_CLEANUP_SCRIPT }}
        />
        <Providers>
          <Navbar />
          <main className="flex-grow">
            {children}
          </main>
          <Footer />
        </Providers>
      </body>
    </html>
  );
}
