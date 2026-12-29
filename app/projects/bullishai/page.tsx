import { pageMeta } from "@/lib/meta";
import { BullishCase } from "@/components/case/BullishCase";

const description = "Inside BullishAI, a solo-built market research platform: multi-provider data, AI research grounded in live context, a paper portfolio and background jobs.";
export const metadata = pageMeta({
  title: "BullishAI, case study",
  social: "BullishAI: many imperfect sources, one product",
  description,
  path: "/projects/bullishai",
  type: "article",
});
export default function Page() {
  return <BullishCase />;
}
