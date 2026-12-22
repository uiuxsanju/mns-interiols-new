import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  Outlet,
  Link,
  createRootRouteWithContext,
  useRouter,
  HeadContent,
  Scripts,
} from "@tanstack/react-router";
import { useEffect, useState, type ReactNode } from "react";

import appCss from "../styles.css?url";
import { reportLovableError } from "../lib/lovable-error-reporting";
import { Header } from "@/components/site/Header";
import { Footer } from "@/components/site/Footer";
import { FloatingActions } from "@/components/site/FloatingActions";
import { EstimateModal } from "@/components/site/EstimateModal";
import { EstimateProvider } from "@/components/site/estimate-context";
import { Toaster } from "@/components/ui/sonner";
import { brand, siteUrl } from "@/lib/site-data";
import { isStaleBuildError, reloadForNewBuild } from "@/lib/stale-build";

// One business record for Google (name, address and phone match the footer and
// contact page exactly — consistent "NAP" is what local search ranks on).
const localBusiness = {
  "@context": "https://schema.org",
  "@type": "HomeAndConstructionBusiness",
  "@id": `${siteUrl}/#business`,
  name: "MNS Interiors",
  alternateName: "Make Nice Space",
  description:
    "Interior designers in Visakhapatnam (Vizag) — full home interiors, modular kitchens, wardrobes, false ceilings and 3D design, with in-house manufacturing and execution.",
  url: siteUrl,
  image: [`${siteUrl}/og-image.jpg`],
  logo: `${siteUrl}/icon-512.png`,
  telephone: "+91-8074808099",
  contactPoint: [
    { "@type": "ContactPoint", telephone: "+91-8074808099", contactType: "customer service", areaServed: "IN", availableLanguage: ["English", "Telugu", "Hindi"] },
    { "@type": "ContactPoint", telephone: "+91-8309315989", contactType: "sales", areaServed: "IN", availableLanguage: ["English", "Telugu", "Hindi"] },
  ],
  email: brand.email,
  address: {
    "@type": "PostalAddress",
    streetAddress: "VUDA Colony, Madhurawada",
    addressLocality: "Visakhapatnam",
    addressRegion: "Andhra Pradesh",
    postalCode: "530048",
    addressCountry: "IN",
  },
  hasMap: "https://www.google.com/maps/search/?api=1&query=MNS+Interiors+VUDA+Colony+Madhurawada+Visakhapatnam+530048",
  founder: [
    { "@type": "Person", name: "E. Venkata Sunil", jobTitle: "Founder & Principal Designer" },
    { "@type": "Person", name: "T.M.S. Manohar", jobTitle: "Co-Founder & Managing Partner" },
  ],
  sameAs: [
    "https://www.instagram.com/mnsinteriors/",
    "https://www.facebook.com/share/1cFAJ6NSvw/",
    "https://www.linkedin.com/in/mns-interiors-09a520176",
    "https://www.youtube.com/@mnsinteriors",
    "https://www.threads.com/@mnsinteriors",
  ],
  knowsAbout: [
    "Interior design",
    "Modular kitchens",
    "Wardrobes",
    "False ceiling",
    "TV unit design",
    "3D interior visualisation",
    "Home renovation",
  ],
  areaServed: ["Visakhapatnam", "Gajuwaka", "Madhurawada", "Simhachalam", "Narsipatnam", "Ranasthalam"],
  openingHoursSpecification: {
    "@type": "OpeningHoursSpecification",
    dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
    opens: "10:00",
    closes: "19:00",
  },
};

function NotFoundComponent() {
  return (
    <div className="flex min-h-[70vh] items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-7xl">404</h1>
        <h2 className="mt-4 text-xl">Page not found</h2>
        <p className="mt-2 text-sm text-muted-foreground">
          The page you're looking for doesn't exist or has been moved.
        </p>
        <div className="mt-6">
          <Link
            to="/"
            className="inline-flex items-center justify-center rounded-full bg-primary px-6 py-2.5 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            Go home
          </Link>
        </div>
      </div>
    </div>
  );
}

function ErrorComponent({ error, reset }: { error: unknown; reset: () => void }) {
  console.error(error);
  const router = useRouter();
  // A tab opened before the latest deploy asks for files that are gone: reload
  // into the new build instead of showing this screen.
  const staleBuild = isStaleBuildError(error);
  const [reloading, setReloading] = useState(staleBuild);
  useEffect(() => {
    if (staleBuild && reloadForNewBuild()) return;
    setReloading(false);
    reportLovableError(error, { boundary: "tanstack_root_error_component" });
  }, [error, staleBuild]);

  if (reloading) return <div className="min-h-screen bg-background" aria-busy="true" />;

  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-xl">This page didn't load</h1>
        <p className="mt-2 text-sm text-muted-foreground">
          Something went wrong on our end. You can try refreshing or head back home.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-2">
          <button
            onClick={() => {
              if (staleBuild) {
                window.location.reload();
                return;
              }
              router.invalidate();
              reset();
            }}
            className="inline-flex items-center justify-center rounded-full bg-primary px-6 py-2.5 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            Try again
          </button>
          <a
            href="/"
            className="inline-flex items-center justify-center rounded-full border border-input bg-background px-6 py-2.5 text-sm font-medium text-foreground transition-colors hover:bg-accent"
          >
            Go home
          </a>
        </div>
      </div>
    </div>
  );
}

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: "MNS Interiors — Interior Designers in Visakhapatnam (Vizag)" },
      {
        name: "description",
        content:
          "MNS Interiors (Make Nice Space) designs and executes full home interiors, modular kitchens and wardrobes in Visakhapatnam — consultation, designing and execution under one roof.",
      },
      { name: "author", content: "MNS Interiors" },
      { property: "og:type", content: "website" },
      { property: "og:site_name", content: "MNS Interiors" },
      { property: "og:locale", content: "en_IN" },
      { property: "og:image", content: `${siteUrl}/og-image.jpg` },
      { property: "og:image:width", content: "1200" },
      { property: "og:image:height", content: "630" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:image", content: `${siteUrl}/og-image.jpg` },
      { name: "theme-color", content: "#F7F3EC" },
      { name: "geo.region", content: "IN-AP" },
      { name: "geo.placename", content: "Visakhapatnam" },
    ],
    scripts: [
      { type: "application/ld+json", children: JSON.stringify(localBusiness) },
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "WebSite",
          name: "MNS Interiors",
          url: siteUrl,
          publisher: { "@id": `${siteUrl}/#business` },
        }),
      },
    ],
    links: [
      { rel: "stylesheet", href: appCss },
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600&family=Montserrat:wght@300;400;500;600&family=Cormorant+Garamond:ital,wght@0,400;0,500;0,600;1,400;1,500&display=swap",
      },
      // Favicon set generated from the existing MNS Interiors logo mark.
      { rel: "icon", href: "/favicon.ico", sizes: "any" },
      { rel: "icon", href: "/favicon-32x32.png", type: "image/png", sizes: "32x32" },
      { rel: "icon", href: "/favicon-16x16.png", type: "image/png", sizes: "16x16" },
      { rel: "apple-touch-icon", href: "/apple-touch-icon.png", sizes: "180x180" },
      { rel: "manifest", href: "/site.webmanifest" },
    ],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

function RootShell({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <head>
        <HeadContent />
      </head>
      <body>
        {children}
        <Scripts />
      </body>
    </html>
  );
}

function RootComponent() {
  const { queryClient } = Route.useRouteContext();

  // Vite reports a failed code-split import here before it becomes an error;
  // reloading picks up the files of the latest deploy.
  useEffect(() => {
    const onPreloadError = (event: Event) => {
      if (reloadForNewBuild()) event.preventDefault();
    };
    window.addEventListener("vite:preloadError", onPreloadError);
    return () => window.removeEventListener("vite:preloadError", onPreloadError);
  }, []);

  return (
    <QueryClientProvider client={queryClient}>
      <EstimateProvider>
        <div className="flex min-h-screen flex-col">
          <Header />
          <main className="flex-1">
            {/* Required: nested routes render here. */}
            <Outlet />
          </main>
          <Footer />
        </div>
        <FloatingActions />
        <EstimateModal />
        <Toaster position="top-center" />
      </EstimateProvider>
    </QueryClientProvider>
  );
}
