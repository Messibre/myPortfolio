import { MethodBook } from "@/components/book/method-book";
import { portfolio } from "@/lib/portfolio";
import { bookTitle, buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: bookTitle(portfolio.method.title),
  description: `How ${portfolio.site.name} plans, builds, tests and ships software, in ${portfolio.method.steps.length} steps.`,
  path: "/method",
});

export default function MethodPage() {
  return <MethodBook />;
}
