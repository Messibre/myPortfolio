import { JsonLd } from "@/components/json-ld";
import { profilePageJsonLd } from "@/lib/seo";

export default function HomePage() {
  return <JsonLd data={profilePageJsonLd()} />;
}
