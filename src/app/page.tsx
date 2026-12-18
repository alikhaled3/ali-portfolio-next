import ContactForm from "@/components/sections/Contact";
import ExperienceTimeline from "@/components/sections/Experience";
import GithubActivity from "@/components/sections/GithubActivity";
import Hero from "@/components/sections/Hero";
import Projects from "@/components/sections/Project";
import Process from "@/components/sections/Process";
import Scale from "@/components/sections/Scale";
import Skills from "@/components/sections/Skills";

export default function Home() {
  return (
    <main>
      <Hero />
      <Projects/>
      <Scale/>
      <Process/>
      <Skills/>
      <ExperienceTimeline/>
      <GithubActivity/>
      <ContactForm />

    </main>
  );
}
