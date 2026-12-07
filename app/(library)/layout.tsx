import { SiteFooter } from "@/components/library/site-footer";
import { SiteHeader } from "@/components/library/site-header";
import { Shelves } from "@/components/library/shelves";

/** The shelf persists across book routes; each book page renders on top of it as `children`. */
export default function LibraryLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <div id="library" className="relative min-h-screen">
        <div
          className="pointer-events-none fixed inset-0 -z-10"
          style={{
            background:
              "radial-gradient(ellipse 80% 60% at 50% 35%, hsl(222 40% 8%) 0%, hsl(var(--background)) 70%)",
          }}
          aria-hidden="true"
        />
        <SiteHeader />
        <main id="content" tabIndex={-1} className="outline-none">
          <Shelves />
        </main>
        <SiteFooter />
      </div>
      {children}
    </>
  );
}
