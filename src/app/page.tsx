import Hero from "@/components/Hero";
import About from "@/components/About";
import Experience from "@/components/Experience";
import Activities from "@/components/Activities";
import Projects from "@/components/Projects";
import Skills from "@/components/Skills";
import Contact from "@/components/Contact";
import Marquee from "@/components/Marquee";

const footerLinks = [
  { name: "GitHub", href: "https://github.com/Pallavi-Pandey" },
  { name: "LinkedIn", href: "https://www.linkedin.com/in/pallavi181/" },
  { name: "LeetCode", href: "https://leetcode.com/u/Pallavi-Pandey/" },
  { name: "Kaggle", href: "https://www.kaggle.com/pallavi023" },
  { name: "X", href: "https://x.com/pallavipp_023" },
];

export default function Home() {
  return (
    <>
      <Hero />
      <Marquee />
      <About />
      <Experience />
      <Activities />
      <Projects />
      <Skills />
      <Contact />

      <footer className="py-12 border-t border-white/5 text-center px-6">
        <div className="max-w-4xl mx-auto flex flex-col items-center gap-6">
          <p className="text-white font-bold text-2xl tracking-tighter">PP<span className="text-text-muted">.</span></p>
          <div className="flex flex-wrap justify-center gap-6">
            {footerLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs text-text-muted hover:text-white transition-colors"
              >
                {link.name}
              </a>
            ))}
          </div>
          <p className="text-text-muted text-xs">© {new Date().getFullYear()} Pallavi Pandey. Built with Next.js &amp; Tailwind CSS.</p>
        </div>
      </footer>
    </>
  );
}
