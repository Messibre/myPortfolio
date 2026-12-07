import { ContactLinks } from "@/components/contact-links";
import { portfolio } from "@/lib/portfolio";

export function SiteFooter() {
  return (
    <footer className="mx-auto mt-20 flex w-full max-w-4xl flex-col items-center gap-4 px-4 pb-10">
      <p className="font-serif text-base italic text-foreground/80">Write to the author</p>
      <ContactLinks tone="night" />
      <p className="font-mono text-xs text-muted-foreground">
        {portfolio.site.location} {"\u00B7"} Built with Next.js
      </p>
    </footer>
  );
}
