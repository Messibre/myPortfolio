import { AuthorBook } from "@/components/book/author-book";
import { portfolio } from "@/lib/portfolio";
import { buildMetadata } from "@/lib/seo";

const { site, author, seo } = portfolio;
const fullName = seo.alternateNames?.find((n) => n.split(" ").length >= 3) ?? site.name;

export const metadata = buildMetadata({
  title: `The Author | ${site.name} (MessiBre)`,
  description: `${fullName}, also known as MessiBre. ${author.headline}.`,
  path: "/author",
});

export default function AuthorPage() {
  return <AuthorBook />;
}
