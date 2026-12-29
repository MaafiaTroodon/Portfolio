import { pageMeta } from "@/lib/meta";
import { AboutPage } from "@/components/home/AboutPage";

const description = "The longer story: Malhar Mahajan on studying Computer Science at Dalhousie, building systems people use, starting M², and tennis.";
export const metadata = pageMeta({
  title: "About",
  social: "About Malhar Mahajan",
  description,
  path: "/about",
  type: "profile",
});
export default function Page() {
  return <AboutPage />;
}
