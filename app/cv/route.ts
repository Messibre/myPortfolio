import { redirect } from "next/navigation";
import { hasText, portfolio } from "@/lib/portfolio";

const CV_FILE = "/cv/Meseret_Birhanu_Nigus_Resume.pdf";

export function GET() {
  const target = hasText(portfolio.site.cv) && portfolio.site.cv.endsWith(".pdf") ? portfolio.site.cv : CV_FILE;
  redirect(target);
}
