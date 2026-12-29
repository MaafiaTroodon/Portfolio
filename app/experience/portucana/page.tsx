import { pageMeta } from "@/lib/meta";
import { PortucanaCase } from "@/components/case/PortucanaCase";

const description = "How a Computer Science co-op student designed and built a leave-management system with Power Apps, Power Automate and SharePoint for a Halifax construction company.";
export const metadata = pageMeta({
  title: "Portucana time-off portal, case study",
  social: "Time off, handled: the Portucana portal",
  description,
  path: "/experience/portucana",
  type: "article",
});
export default function Page() {
  return <PortucanaCase />;
}
