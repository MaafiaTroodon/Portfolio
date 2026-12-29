import { About } from "@/components/home/About";
import { Contact } from "@/components/home/Contact";
import { Court } from "@/components/home/Court";
import { Experience } from "@/components/home/Experience";
import { Hero } from "@/components/home/Hero";
import { Studio } from "@/components/home/Studio";
import { Work } from "@/components/home/Work";

export default function HomePage() {
  return (
    <>
      <Hero />
      <Work />
      <Experience />
      <About />
      <Studio />
      <Court />
      <Contact />
    </>
  );
}
